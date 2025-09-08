import axios from 'axios';
import { getToken } from '../utils/AuthUtils';

const api = axios.create({
  baseURL: 'http://localhost:8085',
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

export default api;
