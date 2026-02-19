import axios from 'axios';

const API_KEY = 'c8d79f84';
const BASE_URL = 'https://www.omdbapi.com/';

export const api = axios.create({
    baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
    config.params = config.params || {};
    config.params.apikey = API_KEY;
    return config;
});
