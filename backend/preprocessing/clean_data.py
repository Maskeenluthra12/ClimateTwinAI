import pandas as pd
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]

INPUT_FILE = PROJECT_ROOT / "datasets" / "processed" / "rainfall_2020.csv"
OUTPUT_FILE = PROJECT_ROOT / "datasets" / "processed" / "rainfall_2020_clean.csv"

print("=" * 60)
print("ClimateTwin AI - Cleaning Rainfall Data")
print("=" * 60)

# Load CSV
df = pd.read_csv(INPUT_FILE)

print("\nOriginal Shape:", df.shape)

# Replace IMD missing values
df["rain"] = df["rain"].replace(-999.0, pd.NA)

print("\nMissing values:")
print(df.isna().sum())

# Remove missing rows
df = df.dropna()

print("\nCleaned Shape:", df.shape)

# Save cleaned data
df.to_csv(OUTPUT_FILE, index=False)

print("\n✅ Cleaned data saved to:")
print(OUTPUT_FILE)