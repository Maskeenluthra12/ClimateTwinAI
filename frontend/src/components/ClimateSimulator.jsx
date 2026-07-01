import { useState } from "react";
import axios from "axios";

function ClimateSimulator() {

    const [lat, setLat] = useState(28.61);
    const [lon, setLon] = useState(77.20);
    const [maxTemp, setMaxTemp] = useState(35);
    const [minTemp, setMinTemp] = useState(24);

    const [prediction, setPrediction] = useState(null);

    const predict = async () => {

        const res = await axios.post(
            "http://127.0.0.1:8000/predict",
            {
                lat,
                lon,
                max_temp: maxTemp,
                min_temp: minTemp
            }
        );

        setPrediction(res.data.predicted_rainfall);

    };

    const risk =
        prediction === null
            ? "-"
            : prediction < 10
            ? "🟢 Low"
            : prediction < 30
            ? "🟡 Moderate"
            : "🔴 High";

    return (

        <div
            style={{
                background:"#152235",
                padding:"25px",
                borderRadius:"15px",
                marginTop:"30px"
            }}
        >

            <h2>🌍 Climate Simulator</h2>

            <p>Latitude</p>
            <input
                type="range"
                min="6"
                max="38"
                step="0.1"
                value={lat}
                onChange={(e)=>setLat(Number(e.target.value))}
                style={{width:"100%"}}
            />
            <p>{lat}</p>

            <p>Longitude</p>
            <input
                type="range"
                min="66"
                max="100"
                step="0.1"
                value={lon}
                onChange={(e)=>setLon(Number(e.target.value))}
                style={{width:"100%"}}
            />
            <p>{lon}</p>

            <p>Maximum Temperature</p>
            <input
                type="range"
                min="20"
                max="50"
                value={maxTemp}
                onChange={(e)=>setMaxTemp(Number(e.target.value))}
                style={{width:"100%"}}
            />
            <p>{maxTemp} °C</p>

            <p>Minimum Temperature</p>
            <input
                type="range"
                min="5"
                max="35"
                value={minTemp}
                onChange={(e)=>setMinTemp(Number(e.target.value))}
                style={{width:"100%"}}
            />
            <p>{minTemp} °C</p>

            <button
                onClick={predict}
                style={{
                    marginTop:"20px",
                    padding:"12px 30px",
                    background:"#1976d2",
                    color:"white",
                    border:"none",
                    borderRadius:"8px",
                    cursor:"pointer"
                }}
            >
                Predict Climate
            </button>

            {prediction !== null && (

                <div style={{marginTop:"25px"}}>

                    <h3>🌧 Predicted Rainfall</h3>

                    <h1>{prediction.toFixed(2)} mm</h1>

                    <h3>Flood Risk</h3>

                    <h2>{risk}</h2>

                </div>

            )}

        </div>

    );

}

export default ClimateSimulator;