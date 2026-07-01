import imdlib as imd
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]

RAW_DIR = PROJECT_ROOT / "datasets" / "raw"
PROCESSED_DIR = PROJECT_ROOT / "datasets" / "processed"

PROCESSED_DIR.mkdir(exist_ok=True)


def process_temperature(var_type, output_file):
    print("=" * 60)
    print(f"Processing {var_type.upper()} Data")
    print("=" * 60)

    data = imd.open_data(
        var_type=var_type,
        start_yr=2020,
        end_yr=2020,
        fn_format="yearwise",
        file_dir=str(RAW_DIR)
    )

    df = data.get_xarray().to_dataframe().reset_index()

    # Replace IMD missing values
    column_name = var_type
    df[column_name] = df[column_name].replace(-999.0, None)

    df = df.dropna()

    output = PROCESSED_DIR / output_file

    df.to_csv(output, index=False)

    print(f"Saved: {output}")
    print(f"Rows: {len(df)}")
    print()


process_temperature("tmax", "tmax_2020.csv")
process_temperature("tmin", "tmin_2020.csv")