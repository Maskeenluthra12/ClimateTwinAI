import { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { getClimateData } from "../services/api";

function ClimateMap() {
  const [points, setPoints] = useState([]);

  useEffect(() => {
    loadClimateData();
  }, []);

  async function loadClimateData() {
    try {
      const data = await getClimateData();
      setPoints(data);
    } catch (error) {
      console.error("Error loading climate data:", error);
    }
  }

  function getColor(rain) {
    if (rain < 5) return "#2ecc71";
    if (rain < 20) return "#f1c40f";
    if (rain < 50) return "#e67e22";
    return "#e74c3c";
  }

  function getRisk(rain) {
    if (rain < 5) return "🟢 Low";
    if (rain < 20) return "🟡 Moderate";
    if (rain < 50) return "🟠 High";
    return "🔴 Extreme";
  }

  return (
    <div style={{ width: "100%", marginTop: "30px" }}>
      <MapContainer
        center={[22.5, 80]}
        zoom={5}
        style={{
          height: "550px",
          width: "100%",
          borderRadius: "12px",
          background: "#020814",
          border: "1px solid #12385D",
        }}
      >
        <TileLayer
          attribution="&copy; CARTO"
          url="https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png"
        />

        <TileLayer
          attribution="&copy; CARTO"
          url="https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png"
        />

        {points.map((point, index) => {
          const lat = Number(point.lat);
          const lon = Number(point.lon);
          const rain = Number(point.rain);

          if (isNaN(lat) || isNaN(lon)) return null;

          return (
            <>
              <CircleMarker
                key={`glow-${index}`}
                center={[lat, lon]}
                radius={4}
                pathOptions={{
                  color: getColor(rain),
                  fillColor: getColor(rain),
                  fillOpacity: 0.15,
                  weight: 0,
                }}
              />

              <CircleMarker
                key={index}
                center={[lat, lon]}
                radius={2.4}
                pathOptions={{
                  color: "#ffffff",
                  fillColor: getColor(rain),
                  fillOpacity: 1,
                  weight: 0.7,
                }}
              >
                <Popup>
                  <h3>🌍 Climate Information</h3>
                  <hr />

                  <p><b>Latitude:</b> {lat}</p>
                  <p><b>Longitude:</b> {lon}</p>
                  <p><b>Rainfall:</b> {rain.toFixed(2)} mm</p>
                  <p><b>Max Temp:</b> {Number(point.max_temp).toFixed(1)} °C</p>
                  <p><b>Min Temp:</b> {Number(point.min_temp).toFixed(1)} °C</p>

                  <hr />

                  <h4>Risk: {getRisk(rain)}</h4>
                </Popup>
              </CircleMarker>
            </>
          );
        })}
      </MapContainer>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          marginTop: "15px",
          color: "white",
          fontWeight: "bold",
          fontSize: "15px",
          flexWrap: "wrap",
        }}
      >
        <span>🟢 Low (0–5 mm)</span>
        <span>🟡 Moderate (5–20 mm)</span>
        <span>🟠 High (20–50 mm)</span>
        <span>🔴 Extreme (&gt;50 mm)</span>
      </div>
    </div>
  );
}

export default ClimateMap;