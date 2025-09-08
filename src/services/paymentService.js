// services/paymentService.js
import axios from "axios";

const API_URL = "http://localhost:8085/api/payment";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return { headers: { Authorization: `Bearer ${token}` } };
};

export const makePayment = (dto) =>
  axios.post(`${API_URL}/make`, dto, getAuthHeader());

export const getPaymentById = (paymentId) =>
  axios.get(`${API_URL}/getbyid/${paymentId}`, getAuthHeader());

export const getPaymentByBooking = (bookingId) =>
  axios.get(`${API_URL}/getbybooking/${bookingId}`, getAuthHeader()); // ✅ FIXED: added auth header

export const getAllPayment = () =>
  axios.get(`${API_URL}/getall`, getAuthHeader());

export const refundPayment = (paymentId) =>
  axios.put(`${API_URL}/refund/${paymentId}`, {}, getAuthHeader()); // ✅ FIXED: added auth header

export const requestRefund = (paymentId) =>
  axios.put(`${API_URL}/request-refund/${paymentId}`, {}, getAuthHeader());
