import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000"
});

export default API;
export const getClimateData = async () => {

    const response = await API.get("/climate-data");

    return response.data;

};