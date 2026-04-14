from dataclasses import dataclass
from pathlib import Path
import joblib
from xgboost import Booster

@dataclass
class ModelBundle:
    preprocess: object
    booster: Booster
    metadata: dict

def load_bundle(artifacts_dir: str) -> ModelBundle:
    p = Path(artifacts_dir)

    preprocess = joblib.load(p / "preprocess_xgboost.pkl")
    metadata = joblib.load(p / "metadata_xgboost.pkl")

    booster = Booster()
    booster.load_model(str(p / "xgboost_model.json"))

    return ModelBundle(
        preprocess=preprocess,
        booster=booster,
        metadata=metadata
    )
