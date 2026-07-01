import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// Climate data
export const getClimateData = async () => {
  const response = await API.get("/climate-data");
  return response.data;
};

// Analytics
export const getAnalytics = async () => {
  const response = await API.get("/analytics");
  return response.data;
};

// Rainfall prediction
export const predictRainfall = async (payload) => {
  const response = await API.post("/predict", payload);
  return response.data;
};

export default API;