import axios from "axios";

const API_URL = "http://localhost:8085/api/busoperator";

const axiosInstance = axios.create();

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const addBusOperator = (dto) => axiosInstance.post(`${API_URL}/register`, dto);
export const updateBusOperator = (dto) => axiosInstance.put(`${API_URL}/update`, dto);
export const getBusOperatorById = (operatorId) => axiosInstance.get(`${API_URL}/getbyid/${operatorId}`);
export const getAllBusOperator = () => axiosInstance.get(`${API_URL}/getall`);
export const deleteBusOperator = (operatorId) => axiosInstance.delete(`${API_URL}/deletebyid/${operatorId}`);
