from pathlib import Path
import numpy as np

# Project root
PROJECT_ROOT = Path(__file__).resolve().parents[2]

# Example: rainfall file
grd_file = PROJECT_ROOT / "datasets" / "raw" / "rainfall" / "Rainfall_indselect_rfp25.grd"

print("=" * 60)
print("Reading GRD File")
print("=" * 60)

print("File:", grd_file)

# Read the binary file
data = np.fromfile(grd_file, dtype=np.float32)

print("\nTotal float values:", len(data))

print("\nFirst 20 values:")
print(data[:20])