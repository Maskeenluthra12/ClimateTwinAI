import imdlib as imd
from pathlib import Path

# Project root
PROJECT_ROOT = Path(__file__).resolve().parents[2]

RAW_DIR = PROJECT_ROOT / "datasets" / "raw"
PROCESSED_DIR = PROJECT_ROOT / "datasets" / "processed"

PROCESSED_DIR.mkdir(exist_ok=True)

print("=" * 60)
print("ClimateTwin AI - Processing Rainfall Data")
print("=" * 60)

# Load rainfall
rain = imd.open_data(
    var_type="rain",
    start_yr=2020,
    end_yr=2020,
    fn_format="yearwise",
    file_dir=str(RAW_DIR)
)

# Convert to DataFrame
df = rain.get_xarray().to_dataframe().reset_index()

print("\nRows:", len(df))
print("Columns:", list(df.columns))

# Save CSV
output_file = PROCESSED_DIR / "rainfall_2020.csv"
df.to_csv(output_file, index=False)

print("\n✅ Saved to:")
print(output_file)
