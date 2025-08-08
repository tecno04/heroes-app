import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

const apiURL = axios.create({
    baseURL: `${BASE_URL}/api/heroes`,
})


export default apiURL;