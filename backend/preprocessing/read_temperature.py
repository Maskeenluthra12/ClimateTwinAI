from pathlib import Path
import numpy as np

PROJECT_ROOT = Path(__file__).resolve().parents[2]

temp_file = PROJECT_ROOT / "datasets" / "raw" / "temperature" / "Mintemp_MinT_select.GRD"

print("=" * 60)
print("Reading Temperature File")
print("=" * 60)

print("File:", temp_file)

data = np.fromfile(temp_file, dtype=np.float32)

print("\nTotal values:", len(data))

print("\nFirst 20 temperature values:")
print(data[:20])

print("\nMinimum value:", np.min(data))
print("Maximum value:", np.max(data))
print("Average value:", np.mean(data))