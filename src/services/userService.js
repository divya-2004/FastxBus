import axios from "axios";

const API_URL = "http://localhost:8085/api/user";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Public
export const registerUser = (dto) => axios.post(`${API_URL}/register`, dto);

// Protected
export const getUserById = (userId) =>
  axios.get(`${API_URL}/getbyid/${userId}`, { headers: getAuthHeaders() });

export const getAllUser = () =>
  axios.get(`${API_URL}/getall`, { headers: getAuthHeaders() });

export const updateUser = (dto) =>
  axios.put(`${API_URL}/update`, dto, { headers: getAuthHeaders() });

export const deleteUserById = (userId) =>
  axios.delete(`${API_URL}/delete/${userId}`, { headers: getAuthHeaders() });
