from pathlib import Path
import pandas as pd
from fastapi import APIRouter

router = APIRouter()

PROJECT_ROOT = Path(__file__).resolve().parents[2]

DATA_PATH = PROJECT_ROOT / "datasets" / "processed" / "climate_dataset_2020.csv"

df = pd.read_csv(DATA_PATH)

# We don't need all 113k rows for the browser.
# Sample every 200th row.

sample = df.iloc[::200]

@router.get("/climate-data")
def climate_data():

    return sample.to_dict(orient="records")