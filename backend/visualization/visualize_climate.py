import pandas as pd
from pathlib import Path
import plotly.express as px

PROJECT_ROOT = Path(__file__).resolve().parents[2]

DATA = PROJECT_ROOT / "datasets" / "processed" / "climate_dataset_2020.csv"

print("=" * 60)
print("ClimateTwin AI - Visualization")
print("=" * 60)

df = pd.read_csv(DATA)

print(df.head())

# ----------------------------
# Rainfall Histogram
# ----------------------------

fig = px.histogram(
    df,
    x="rain",
    nbins=50,
    title="Rainfall Distribution"
)

fig.show()

# ----------------------------
# Max Temperature Histogram
# ----------------------------

fig = px.histogram(
    df,
    x="max_temp",
    nbins=50,
    title="Maximum Temperature Distribution"
)

fig.show()

# ----------------------------
# Min Temperature Histogram
# ----------------------------

fig = px.histogram(
    df,
    x="min_temp",
    nbins=50,
    title="Minimum Temperature Distribution"
)

fig.show()