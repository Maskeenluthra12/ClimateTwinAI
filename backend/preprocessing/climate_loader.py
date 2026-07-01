from pathlib import Path

# Project root folder
PROJECT_ROOT = Path(__file__).resolve().parents[2]

# Dataset folders
RAINFALL_DIR = PROJECT_ROOT / "datasets" / "raw" / "rainfall"
TEMPERATURE_DIR = PROJECT_ROOT / "datasets" / "raw" / "temperature"

print("=" * 60)
print("ClimateTwin AI - Dataset Loader")
print("=" * 60)

print("\nChecking dataset folders...")

if RAINFALL_DIR.exists():
    print("✅ Rainfall folder found")
    for file in RAINFALL_DIR.iterdir():
        print("   ", file.name)
else:
    print("❌ Rainfall folder not found")

if TEMPERATURE_DIR.exists():
    print("\n✅ Temperature folder found")
    for file in TEMPERATURE_DIR.iterdir():
        print("   ", file.name)
else:
    print("❌ Temperature folder not found")