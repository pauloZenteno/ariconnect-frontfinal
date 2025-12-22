// src/services/api.js
import axios from 'axios';

const API_URL = 'http://10.10.101.231:3000/api'; 

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, 
});

export default api;