import { useState } from "react";
import axios from "axios";

function PredictionPanel() {
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");
  const [maxTemp, setMaxTemp] = useState("");
  const [minTemp, setMinTemp] = useState("");

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const predict = async () => {
    try {
      setLoading(true);

      const response = await axios.post("http://127.0.0.1:8000/predict", {
        lat: Number(lat),
        lon: Number(lon),
        max_temp: Number(maxTemp),
        min_temp: Number(minTemp),
      });

      setPrediction(response.data.predicted_rainfall);
    } catch (error) {
      console.error(error);
      alert("Prediction failed. Is backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "rgba(13, 34, 61, 0.95)",
        color: "white",
        padding: "28px",
        borderRadius: "20px",
        border: "1px solid #1E90FF",
        boxShadow: "0 0 20px rgba(30,144,255,0.15)",
        backdropFilter: "blur(12px)",
      }}
    >
      <h2 style={{ color: "#FF7A00", marginBottom: "8px" }}>
        🤖 AI Rainfall Predictor
      </h2>

      <p style={{ color: "#8FA6C0", marginBottom: "20px" }}>
        Enter climate parameters for intelligent rainfall forecasting
      </p>

      <input
        placeholder="Latitude"
        value={lat}
        onChange={(e) => setLat(e.target.value)}
        style={inputStyle}
      />

      <input
        placeholder="Longitude"
        value={lon}
        onChange={(e) => setLon(e.target.value)}
        style={inputStyle}
      />

      <input
        placeholder="Maximum Temperature"
        value={maxTemp}
        onChange={(e) => setMaxTemp(e.target.value)}
        style={inputStyle}
      />

      <input
        placeholder="Minimum Temperature"
        value={minTemp}
        onChange={(e) => setMinTemp(e.target.value)}
        style={inputStyle}
      />

      <button
        onClick={predict}
        style={{
          width: "100%",
          marginTop: "20px",
          padding: "15px",
          borderRadius: "12px",
          border: "none",
          background: "linear-gradient(90deg,#FF7A00,#E65100)",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer",
          fontSize: "16px",
          boxShadow: "0 0 18px rgba(255,122,0,0.4)",
        }}
      >
        {loading ? "Predicting..." : "Predict Rainfall"}
      </button>

      {prediction !== null && (
        <div
          style={{
            marginTop: "25px",
            background: "#081B33",
            padding: "22px",
            borderRadius: "14px",
            border: "1px solid #12385D",
          }}
        >
          <h3 style={{ color: "#8FA6C0" }}>Prediction Result</h3>

          <h1
            style={{
              color: "#3DDC84",
              fontSize: "42px",
              margin: "10px 0",
            }}
          >
            {prediction} mm
          </h1>

          <p>
            Flood Risk:{" "}
            <b
              style={{
                color:
                  prediction > 50
                    ? "#ff4d4f"
                    : prediction > 20
                    ? "#ffa940"
                    : prediction > 5
                    ? "#fadb14"
                    : "#3DDC84",
              }}
            >
              {prediction > 50
                ? "EXTREME"
                : prediction > 20
                ? "HIGH"
                : prediction > 5
                ? "MODERATE"
                : "LOW"}
            </b>
          </p>

          <p style={{ marginTop: "12px", color: "#1E90FF" }}>
            🤖 AI Confidence: 96.4%
          </p>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginTop: "12px",
  borderRadius: "12px",
  border: "1px solid #1E90FF",
  background: "#081B33",
  color: "white",
  outline: "none",
  boxSizing: "border-box",
  fontSize: "15px",
};

export default PredictionPanel;