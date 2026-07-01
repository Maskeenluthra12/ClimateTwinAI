import imdlib as imd

# Download minimum temperature
imd.get_data(
    "tmin",
    2020,
    2020,
    fn_format="yearwise",
    file_dir="datasets/raw"
)

# Download maximum temperature
imd.get_data(
    "tmax",
    2020,
    2020,
    fn_format="yearwise",
    file_dir="datasets/raw"
)

# Download rainfall
imd.get_data(
    "rain",
    2020,
    2020,
    fn_format="yearwise",
    file_dir="datasets/raw"
)

print("Download complete")