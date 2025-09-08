import axios from "axios";

const API_URL = "http://localhost:8085/api/booking";

const getAuthHeader = () => {
  const token = localStorage.getItem("token"); 
  return { headers: { Authorization: `Bearer ${token}` } };
};

export const getRoutesByOperator = (operatorId) =>
  axios.get(`http://localhost:8085/api/route/operator/${operatorId}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });


export const createBooking = (dto) =>
  axios.post(`${API_URL}/create`, dto, getAuthHeader());

export const getBookingById = (bookingId) =>
  axios.get(`${API_URL}/getbyid/${bookingId}`, getAuthHeader());

export const getBookingByUser = (userId) =>
  axios.get(`${API_URL}/getbyuser/${userId}`, getAuthHeader());

export const cancelBooking = (bookingId) =>
  axios.delete(`${API_URL}/cancel/${bookingId}`, getAuthHeader());

export const getAllBooking = () =>
  axios.get(`${API_URL}/getall`, getAuthHeader());

export const getBookingsByUser = (userId) =>
  axios.get(`${API_URL}/history/${userId}`, getAuthHeader());
