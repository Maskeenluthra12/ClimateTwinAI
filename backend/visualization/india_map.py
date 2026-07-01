import pandas as pd
from pathlib import Path
import folium

PROJECT_ROOT = Path(__file__).resolve().parents[2]

DATA = PROJECT_ROOT / "datasets" / "processed" / "climate_dataset_2020.csv"

df = pd.read_csv(DATA)

# ------------------------------------------------
# Use only first day to keep map lightweight
# ------------------------------------------------

first_day = df["time"].min()

df = df[df["time"] == first_day]

print(df.head())

# ------------------------------------------------
# Create India Map
# ------------------------------------------------

india = folium.Map(
    location=[22.5, 79],
    zoom_start=5
)

# ------------------------------------------------
# Add rainfall points
# ------------------------------------------------

for _, row in df.iterrows():

    folium.CircleMarker(

        location=[row["lat"], row["lon"]],

        radius=3,

        popup=f"""
Rain: {row['rain']} mm

Max Temp: {row['max_temp']} °C

Min Temp: {row['min_temp']} °C
""",

        color="blue",

        fill=True,

        fill_opacity=0.7

    ).add_to(india)

# ------------------------------------------------
# Save map
# ------------------------------------------------

output = PROJECT_ROOT / "india_climate_map.html"

india.save(output)

print()

print("Map saved!")

print(output)