from pathlib import Path
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score
import joblib

print("=" * 60)
print("ClimateTwin AI - Training Rainfall Model")
print("=" * 60)

# -------------------------------------------------
# Project paths
# -------------------------------------------------

PROJECT_ROOT = Path(__file__).resolve().parents[2]

DATA_PATH = PROJECT_ROOT / "datasets" / "processed" / "climate_dataset_2020.csv"

MODEL_DIR = PROJECT_ROOT / "models"
MODEL_DIR.mkdir(exist_ok=True)

# -------------------------------------------------
# Load dataset
# -------------------------------------------------

df = pd.read_csv(DATA_PATH)

print(f"Dataset Shape: {df.shape}")

# -------------------------------------------------
# Features and Target
# -------------------------------------------------

X = df[["lat", "lon", "max_temp", "min_temp"]]

y = df["rain"]

# -------------------------------------------------
# Train/Test Split
# -------------------------------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

print(f"Training Samples: {len(X_train)}")
print(f"Testing Samples : {len(X_test)}")

# -------------------------------------------------
# Train Model
# -------------------------------------------------

model = RandomForestRegressor(
    n_estimators=100,
    random_state=42
)

print("\nTraining model...")

model.fit(X_train, y_train)

print("Training Complete!")

# -------------------------------------------------
# Evaluate
# -------------------------------------------------

predictions = model.predict(X_test)

mae = mean_absolute_error(y_test, predictions)

r2 = r2_score(y_test, predictions)

print(f"\nMAE : {mae:.2f}")
print(f"R²  : {r2:.3f}")

# -------------------------------------------------
# Save Model
# -------------------------------------------------

model_path = MODEL_DIR / "rainfall_model.pkl"

joblib.dump(model, model_path)

print("\nModel Saved!")

print(model_path)