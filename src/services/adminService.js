import axios from "axios";

const API_URL = "http://localhost:8085/api/admin";

export const addAdmin = (dto) => axios.post(`${API_URL}/register`, dto);
export const updateAdmin = (dto) => axios.put(`${API_URL}/update`, dto);
export const getAdminById = (adminId) => axios.get(`${API_URL}/getbyid/${adminId}`);
export const getAllAdmin = () => axios.get(`${API_URL}/getall`);
export const deleteAdminById = (adminId) => axios.delete(`${API_URL}/deletebyid/${adminId}`);