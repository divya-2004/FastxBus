import axios from "axios";

const API_URL = "http://localhost:8085/api/route";

export const addBusRoute = (dto) =>
  axios.post(`${API_URL}/add`, dto, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });

export const updateBusRoute = (dto) =>
  axios.put(`${API_URL}/update`, dto, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });

export const getAllBusRoute = () =>
  axios.get(`${API_URL}/getall`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });

export const searchBusRoute = (origin, destination) =>
  axios.get(`${API_URL}/search/${origin}/${destination}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });

export const deleteBusRoute = (routeId) =>
  axios.delete(`${API_URL}/deletebyid/${routeId}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });
export const getRoutesByOperator = (operatorId) =>
  axios.get(`${API_URL}/operator/${operatorId}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });
