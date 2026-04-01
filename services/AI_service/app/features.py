import numpy as np
import pandas as pd
from .schemas import Plot, WeatherDay

# Features “raw” alignées à ton dataset (sauf target)
RAW_FEATURES = [
    "temperature_2m",
    "relativehumidity_2m",
    "vpd_kpa",
    "precipitation",
    "evapotranspiration",
    "windspeed_10m",
    "type_agrume",
    "saison",
    "stade_phenologique",
    "kc_culture",
    "surface_ha",
    "densite_arbres_ha",
    "profondeur_racines_cm",
    "pluie_cumul_7j",
    "deficit_hydrique",
    "etp_x_kc",
    "mois",
]


def _sat_vapor_pressure_kpa(temp_c: np.ndarray) -> np.ndarray:
    """Saturation vapor pressure (kPa) using Tetens equation."""
    return 0.6108 * np.exp((17.27 * temp_c) / (temp_c + 237.3))


def compute_vpd_kpa(temp_c: np.ndarray, rh_pct: np.ndarray) -> np.ndarray:
    """VPD = es - ea, where ea = es * RH"""
    es = _sat_vapor_pressure_kpa(temp_c)
    ea = es * (rh_pct / 100.0)
    vpd = es - ea
    return np.maximum(vpd, 0.0)


def estimate_eto_fallback(temp_c: np.ndarray, wind_ms: np.ndarray, vpd_kpa: np.ndarray) -> np.ndarray:
    """
    Fallback simple pour ET0/ETo (mm/jour) si non fournie.
    ⚠️ À remplacer plus tard par ET0 réel (weather-service) ou FAO-56.
    """
    eto = 0.05 * temp_c + 0.30 * wind_ms + 0.80 * vpd_kpa
    return np.maximum(eto, 0.0)


def compute_deficit_hydrique(eto: np.ndarray, rain_mm: np.ndarray) -> np.ndarray:
    """Déficit hydrique journalier (simple) : max(0, eto - rain)"""
    return np.maximum(eto - rain_mm, 0.0)


def build_features_for_forecast(plot: Plot, hist: list[WeatherDay], fcst: list[WeatherDay]) -> pd.DataFrame:
    """
    Construit un DataFrame des 15 jours à prédire avec toutes les colonnes nécessaires au modèle.
    """
    # 1) concat (passé + futur exogène)
    df = pd.DataFrame([d.model_dump() for d in (hist + fcst)])
    df["date"] = pd.to_datetime(df["date"])
    df["mois"] = df["date"].dt.month
    df = df.sort_values("date").reset_index(drop=True)

    # ✅ IMPORTANT: si la colonne n'existe pas (selon schema) -> on la crée en NaN
    if "vpd_kpa" not in df.columns:
        df["vpd_kpa"] = np.nan
    if "evapotranspiration" not in df.columns:
        df["evapotranspiration"] = np.nan

    # 2) vpd_kpa si absent (ou NaN)
    if df["vpd_kpa"].isna().any():
        vpd = compute_vpd_kpa(df["temperature_2m"].values, df["relativehumidity_2m"].values)
        df["vpd_kpa"] = df["vpd_kpa"].fillna(pd.Series(vpd, index=df.index))

    # 3) evapotranspiration (ETo) si absent (ou NaN)
    if df["evapotranspiration"].isna().any():
        eto = estimate_eto_fallback(
            df["temperature_2m"].values,
            df["windspeed_10m"].values,
            df["vpd_kpa"].values
        )
        df["evapotranspiration"] = df["evapotranspiration"].fillna(pd.Series(eto, index=df.index))

    # 4) injecter colonnes parcelle/culture (Normalisation STRICTE selon les valeurs du dataset)
    # type_agrume: Orange_Navel, Orange_Valencia, Mandarine, Clementine, Citron
    # saison: hiver, printemps, ete, automne (minuscules)
    # stade_phenologique: repos, floraison, nouaison, grossissement, maturation (minuscules)

    def _format_type_agrume(val: str) -> str:
        v = str(val).strip()
        if "_" in v: # Gère Orange_Navel, Orange_Valencia
            parts = v.split("_")
            return "_".join([p.capitalize() for p in parts])
        return v.capitalize() # Gère Mandarine, Clementine, Citron

    df["type_agrume"] = df.apply(lambda _: _format_type_agrume(plot.type_agrume), axis=1)
    df["saison"] = str(plot.saison).strip().lower()
    df["stade_phenologique"] = str(plot.stade_phenologique).strip().lower()
    
    df["kc_culture"] = plot.kc_culture
    df["surface_ha"] = plot.surface_ha
    df["densite_arbres_ha"] = plot.densite_arbres_ha
    df["profondeur_racines_cm"] = plot.profondeur_racines_cm

    # 5) pluie_cumul_7j (Basé sur le temps et non sur les lignes pour gérer les gaps)
    df = df.set_index("date")
    df["pluie_cumul_7j"] = df["precipitation"].rolling(window="7D", min_periods=1).sum()
    df = df.reset_index()

    # 6) deficit_hydrique
    df["deficit_hydrique"] = compute_deficit_hydrique(
        df["evapotranspiration"].values,
        df["precipitation"].values
    )

    # 7) etp_x_kc
    df["etp_x_kc"] = df["evapotranspiration"] * df["kc_culture"]

    # 8) nettoyage (Remplacer les NaN restants par la moyenne ou 0)
    # On ffill d'abord pour garder la continuité temporelle
    df = df.ffill().fillna(0)

    # 9) garder seulement forecast (les 15 dernières dates uniques)
    df_pred = df.sort_values("date").tail(15).copy()

    # ✅ 10) validation stricte: toutes les RAW_FEATURES doivent exister
    missing = [c for c in RAW_FEATURES if c not in df_pred.columns]
    if missing:
        raise ValueError(f"Missing features for model: {missing}")

    # ✅ 11) retourner uniquement les colonnes nécessaires + date (utile output)
    # (le service utilisera RAW_FEATURES pour X, et date pour output)
    cols_to_return = ["date"] + RAW_FEATURES
    return df_pred[cols_to_return]
