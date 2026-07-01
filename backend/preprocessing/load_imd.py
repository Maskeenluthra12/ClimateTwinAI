import imdlib as imd
import pandas as pd

print("=" * 60)
print("ClimateTwin AI - Loading Rainfall Data")
print("=" * 60)

rain = imd.open_data(
    var_type="rain",
    start_yr=2020,
    end_yr=2020,
    fn_format="yearwise",
    file_dir="datasets/raw"
)

print("✅ Rainfall loaded successfully!")

# Convert to xarray
xr = rain.get_xarray()

print("\nXarray Dataset:")
print(xr)

# Convert to DataFrame
df = xr.to_dataframe().reset_index()

print("\nFirst 10 Rows:")
print(df.head(10))

print("\nShape:")
print(df.shape)

print("\nColumns:")
print(df.columns)