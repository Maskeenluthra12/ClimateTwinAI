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
            console.log("Climate Data:", data);

            setPoints(data);

        } catch (error) {

            console.error("Error loading climate data:", error);

        }

    }

    function getColor(rain) {

        if (rain < 5) return "#2ecc71";      // Green
        if (rain < 20) return "#f1c40f";     // Yellow
        if (rain < 50) return "#e67e22";     // Orange
        return "#e74c3c";                    // Red

    }

    function getRisk(rain) {

        if (rain < 5) return "🟢 Low";
        if (rain < 20) return "🟡 Moderate";
        if (rain < 50) return "🟠 High";
        return "🔴 Extreme";

    }

    return (

        <div
            style={{
                width: "100%",
                marginTop: "30px"
            }}
        >

            <MapContainer
                center={[22.5, 80]}
                zoom={5}
                style={{
                    height: "550px",
                    width: "100%",
                    borderRadius: "12px"
                }}
            >

                <TileLayer
                    attribution="&copy; OpenStreetMap contributors"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {points.map((point, index) => (

                    <CircleMarker
                        key={index}
                        center={[point.lat, point.lon]}
                        radius={4}
                        pathOptions={{
                            color: getColor(point.rain),
                            fillColor: getColor(point.rain),
                            fillOpacity: 0.9,
                            weight: 1
                        }}
                    >

                        <Popup>

                            <h3>🌍 Climate Information</h3>

                            <hr />

                            <p>
                                <b>📍 Latitude:</b> {point.lat}
                            </p>

                            <p>
                                <b>📍 Longitude:</b> {point.lon}
                            </p>

                            <p>
                                🌧 <b>Rainfall:</b> {Number(point.rain).toFixed(2)} mm
                            </p>

                            <p>
                                🌡 <b>Maximum Temp:</b> {Number(point.max_temp).toFixed(1)} °C
                            </p>

                            <p>
                                ❄ <b>Minimum Temp:</b> {Number(point.min_temp).toFixed(1)} °C
                            </p>

                            <hr />

                            <h4>
                                Risk Level: {getRisk(point.rain)}
                            </h4>

                        </Popup>

                    </CircleMarker>

                ))}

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
                    flexWrap: "wrap"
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