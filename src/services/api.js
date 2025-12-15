// src/services/api.js
import axios from 'axios';

// ¡IMPORTANTE!: Cambia esta IP por la IP local de tu PC donde corre el backend
// Si estás en Mac/Linux usa 'ifconfig', en Windows 'ipconfig' para verla.
const API_URL = 'http://192.168.1.XX:3000/api'; 

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 segundos de timeout
});

export default api;