import pandas as pd
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]

processed = PROJECT_ROOT / "datasets" / "processed"

print("=" * 60)
print("ClimateTwin AI - Merging Climate Datasets")
print("=" * 60)

# Load datasets
rain = pd.read_csv(processed / "rainfall_2020_clean.csv")
tmax = pd.read_csv(processed / "tmax_2020.csv")
tmin = pd.read_csv(processed / "tmin_2020.csv")

print("\nRain:", rain.shape)
print("Tmax:", tmax.shape)
print("Tmin:", tmin.shape)

# Rename columns
tmax = tmax.rename(columns={"tmax": "max_temp"})
tmin = tmin.rename(columns={"tmin": "min_temp"})

# Merge rainfall + max temp
merged = rain.merge(
    tmax,
    on=["time", "lat", "lon"],
    how="inner"
)

# Merge with min temp
merged = merged.merge(
    tmin,
    on=["time", "lat", "lon"],
    how="inner"
)

print("\nMerged Shape:")
print(merged.shape)

print("\nColumns:")
print(merged.columns)

output = processed / "climate_dataset_2020.csv"

merged.to_csv(output, index=False)

print("\nSaved:")
print(output)