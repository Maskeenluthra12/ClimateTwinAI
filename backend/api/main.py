from pathlib import Path
import joblib
import pandas as pd

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


# ============================================================
# FastAPI App
# ============================================================

app = FastAPI(title="ClimateTwin AI API")


# ============================================================
# CORS FIX
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5175",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5175",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# Paths
# ============================================================

PROJECT_ROOT = Path(__file__).resolve().parents[2]

MODEL_PATH = PROJECT_ROOT / "models" / "rainfall_model.pkl"
DATASET_PATH = PROJECT_ROOT / "datasets" / "processed" / "climate_dataset_2020.csv"


# ============================================================
# Load Model
# ============================================================

model = joblib.load(MODEL_PATH)


# ============================================================
# Input Schema
# ============================================================

class ClimateInput(BaseModel):
    lat: float
    lon: float
    max_temp: float
    min_temp: float


# ============================================================
# Home
# ============================================================

@app.get("/")
def home():
    return {
        "message": "🌍 ClimateTwin AI API is running!"
    }


# ============================================================
# Prediction Endpoint
# ============================================================

@app.post("/predict")
def predict(data: ClimateInput):

    input_df = pd.DataFrame([{
        "lat": data.lat,
        "lon": data.lon,
        "max_temp": data.max_temp,
        "min_temp": data.min_temp
    }])

    prediction = model.predict(input_df)

    return {
        "predicted_rainfall": round(float(prediction[0]), 2)
    }


# ============================================================
# Climate Data Endpoint
# ============================================================

@app.get("/climate-data")
def climate_data():
    df = pd.read_csv(DATASET_PATH)

    # Keep API fast
    df = df.head(3000)

    return df.to_dict(orient="records")


# ============================================================
# Analytics Endpoint
# ============================================================

@app.get("/analytics")
def analytics():
    df = pd.read_csv(DATASET_PATH)

    df["time"] = pd.to_datetime(df["time"])

    daily = (
        df.groupby(df["time"].dt.strftime("%b %d"))["rain"]
        .mean()
        .reset_index()
    )

    daily.columns = ["day", "rain"]

    return daily.to_dict(orient="records")
    