import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000/api' // Importante: añadimos /api
});

export default api;