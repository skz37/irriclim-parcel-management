from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any


class WeatherDay(BaseModel):
    # Données météo brutes (faciles à obtenir open-source)
    date: str  # "YYYY-MM-DD"
    temperature_2m: float
    relativehumidity_2m: float
    precipitation: float
    windspeed_10m: float

    # Optionnel: si météo-service fournit déjà ces valeurs
    vpd_kpa: Optional[float] = None
    evapotranspiration: Optional[float] = None


class Plot(BaseModel):
    # Données culture/parcelle (viennent de ton backend ou DB)
    type_agrume: str
    saison: str
    stade_phenologique: str

    kc_culture: float
    surface_ha: float
    densite_arbres_ha: float
    profondeur_racines_cm: float


class Constraints(BaseModel):
    irrigation_efficiency: float = 0.9
    min_liters_per_day: float = 0.0
    max_liters_per_day: float = 1e9


class Predict15dRequest(BaseModel):
    plot: Plot

    # Important: rolling 7j -> au minimum 7; rolling 30j si tu ajoutes plus tard
    # Pour être safe, impose 30 jours d’historique.
    weather_history: List[WeatherDay] = Field(min_length=30)
    weather_forecast: List[WeatherDay] = Field(min_length=15)

    constraints: Constraints = Constraints()
    debug: bool = False


class DailyFeature(BaseModel):
    date: str
    temperature_2m: float
    relativehumidity_2m: float
    vpd_kpa: float
    precipitation: float
    evapotranspiration: float
    windspeed_10m: float
    type_agrume: str
    saison: str
    stade_phenologique: str
    kc_culture: float
    surface_ha: float
    densite_arbres_ha: float
    profondeur_racines_cm: float
    pluie_cumul_7j: float
    deficit_hydrique: float
    etp_x_kc: float
    mois: int


class PredictFromFeaturesRequest(BaseModel):
    features: List[DailyFeature]
    constraints: Constraints = Constraints()
    debug: bool = False


class PredDay(BaseModel):
    date: str
    eau_necessaire_litres: float


class Predict15dResponse(BaseModel):
    model: str
    predictions_15d: List[PredDay]
    debug: Optional[Dict[str, Any]] = None
