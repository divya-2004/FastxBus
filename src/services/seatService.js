import axios from "axios";

const API_URL = "http://localhost:8085/api/seats";
export const getSeats = (scheduleId) =>
  axios.get(`${API_URL}/all/${scheduleId}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

export const getAvailableSeats = (scheduleId) => 
  axios.get(`${API_URL}/available/${scheduleId}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });
