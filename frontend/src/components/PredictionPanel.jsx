import { useState } from "react";
import API from "../services/api";

function PredictionPanel() {

    const [lat, setLat] = useState("");
    const [lon, setLon] = useState("");
    const [maxTemp, setMaxTemp] = useState("");
    const [minTemp, setMinTemp] = useState("");

    const [prediction, setPrediction] = useState(null);

    const predictRain = async () => {

        try {

            const response = await API.post("/predict", {

                lat: Number(lat),

                lon: Number(lon),

                max_temp: Number(maxTemp),

                min_temp: Number(minTemp)

            });

            setPrediction(response.data.predicted_rainfall);

        }

        catch(error){

            alert("Prediction Failed");

            console.log(error);

        }

    };

    return (

        <div
            style={{
                background:"#182c4a",
                padding:"20px",
                marginTop:"30px",
                borderRadius:"10px"
            }}
        >

            <h2>🤖 AI Rainfall Prediction</h2>

            <input
                placeholder="Latitude"
                value={lat}
                onChange={(e)=>setLat(e.target.value)}
            />

            <br/><br/>

            <input
                placeholder="Longitude"
                value={lon}
                onChange={(e)=>setLon(e.target.value)}
            />

            <br/><br/>

            <input
                placeholder="Maximum Temperature"
                value={maxTemp}
                onChange={(e)=>setMaxTemp(e.target.value)}
            />

            <br/><br/>

            <input
                placeholder="Minimum Temperature"
                value={minTemp}
                onChange={(e)=>setMinTemp(e.target.value)}
            />

            <br/><br/>

            <button onClick={predictRain}>

                Predict Rainfall

            </button>

            <br/><br/>

            {prediction!==null &&

                <h2>

                    🌧 Predicted Rainfall :

                    {prediction.toFixed(2)} mm

                </h2>

            }

        </div>

    );

}

export default PredictionPanel;