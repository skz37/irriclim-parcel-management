from fastapi import FastAPI, HTTPException
import numpy as np
import pandas as pd
import xgboost as xgb
import logging
from contextlib import asynccontextmanager

from .schemas import Predict15dRequest, Predict15dResponse, PredDay, PredictFromFeaturesRequest
from .model_loader import load_bundle, ModelBundle
from .features import build_features_for_forecast, RAW_FEATURES
from pathlib import Path

# Configuration du logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

BUNDLE: ModelBundle | None = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    global BUNDLE
    try:
        # Dossier racine du projet (PFA_AI_API)
        base_dir = Path(__file__).resolve().parent.parent
        artifacts_dir = base_dir / "artifacts"

        logger.info(f"Loading model from: {artifacts_dir}")
        BUNDLE = load_bundle(str(artifacts_dir))
        logger.info("Model loaded successfully")
    except Exception as e:
        logger.error(f"Model loading failed: {e}")
        BUNDLE = None
    yield

app = FastAPI(title="AI Irrigation Service", version="1.0.0", lifespan=lifespan)

@app.get("/api/ai/health")
def health():
    return {
        "status": "ok",
        "model_loaded": BUNDLE is not None
    }


@app.post("/api/ai/predict-15d", response_model=Predict15dResponse)
def predict_15d(req: Predict15dRequest):
    if BUNDLE is None:
        raise HTTPException(status_code=503, detail="Model not loaded. Check artifacts/")

    # 1) Construire features des 15 jours
    try:
        df_pred = build_features_for_forecast(req.plot, req.weather_history, req.weather_forecast)
    except Exception as e:
        logger.error(f"Feature engineering failed: {e}")
        raise HTTPException(status_code=400, detail=str(e))

    # 2) Construire X_raw (toutes features dataset sauf date)
    X_raw = df_pred[RAW_FEATURES].copy()

    # 3) Transformer + prédire
    try:
        X_t = BUNDLE.preprocess.transform(X_raw)
        
        # Log des premières lignes transformées pour debug
        if req.debug:
            logger.info(f"X_raw head:\n{X_raw.head(2).to_dict()}")
            logger.info(f"X_t shape: {X_t.shape}")
            # Vérifier si X_t contient beaucoup de zéros (OneHot mismatch)
            zero_ratio = (X_t == 0).mean() if hasattr(X_t, "mean") else 0
            logger.info(f"X_t zero ratio: {zero_ratio:.2%}")

        dmat = xgb.DMatrix(X_t)
        y_pred = BUNDLE.booster.predict(dmat)
        
        if req.debug:
            logger.info(f"Raw model predictions (y_pred): {y_pred}")

    except Exception as e:
        logger.error(f"Model predict failed: {e}")
        raise HTTPException(status_code=500, detail=f"Model predict failed: {e}")

    # 4) Contraintes
    eff = max(req.constraints.irrigation_efficiency, 1e-6)
    y_pred = y_pred / eff
    y_pred = np.clip(y_pred, req.constraints.min_liters_per_day, req.constraints.max_liters_per_day)

    # 5) Sortie
    dates = df_pred["date"].dt.strftime("%Y-%m-%d").tolist()
    preds = [PredDay(date=d, eau_necessaire_litres=float(v)) for d, v in zip(dates, y_pred)]

    debug = None
    if req.debug:
        debug = {
            "features_used": RAW_FEATURES,
            "history_days": len(req.weather_history),
            "forecast_days": len(req.weather_forecast),
            "model_type": str(BUNDLE.metadata.get("model_type", "XGBoost")),
        }

    return Predict15dResponse(
        model=str(BUNDLE.metadata.get("model_type", "XGBoost")),
        predictions_15d=preds,
        debug=debug
    )


@app.post("/api/ai/predict-from-features", response_model=Predict15dResponse)
def predict_from_features(req: PredictFromFeaturesRequest):
    if BUNDLE is None:
        raise HTTPException(status_code=503, detail="Model not loaded. Check artifacts/")

    # 1) Re-build DataFrame directly from features
    try:
        df_pred = pd.DataFrame([f.model_dump() for f in req.features])
        df_pred["date_dt"] = pd.to_datetime(df_pred["date"])
    except Exception as e:
        logger.error(f"DataFrame construction failed: {e}")
        raise HTTPException(status_code=400, detail=str(e))

    # 2) Extract numeric features for model
    try:
        X_raw = df_pred[RAW_FEATURES].copy()
        X_t = BUNDLE.preprocess.transform(X_raw)
        
        dmat = xgb.DMatrix(X_t)
        y_pred = BUNDLE.booster.predict(dmat)
    except Exception as e:
        logger.error(f"Inference failed: {e}")
        raise HTTPException(status_code=500, detail=f"Inference failed: {e}")

    # 3) Apply constraints
    eff = max(req.constraints.irrigation_efficiency, 1e-6)
    y_pred = y_pred / eff
    y_pred = np.clip(y_pred, req.constraints.min_liters_per_day, req.constraints.max_liters_per_day)

    # 4) Output
    dates = df_pred["date"].tolist()
    preds = [PredDay(date=d, eau_necessaire_litres=float(v)) for d, v in zip(dates, y_pred)]

    return Predict15dResponse(
        model=str(BUNDLE.metadata.get("model_type", "XGBoost")),
        predictions_15d=preds,
        debug={"mode": "precomputed_features"} if req.debug else None
    )
