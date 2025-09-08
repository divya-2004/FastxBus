import axios from "axios";

const API_URL = "http://localhost:8085/api/schedule";

// Helper for Authorization header
const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return { headers: { Authorization: `Bearer ${token}` } };
};

export const addSchedule = (dto) => axios.post(`${API_URL}/add`, dto, getAuthHeader());
export const updateSchedule = (schedule) => axios.put(`${API_URL}/update`, schedule, getAuthHeader());
export const deleteSchedule = (scheduleId) => axios.delete(`${API_URL}/deletebyid/${scheduleId}`, getAuthHeader());
export const getScheduleById = (scheduleId) => axios.get(`${API_URL}/getbyid/${scheduleId}`, getAuthHeader());
export const getScheduleByRoute = (routeId) => axios.get(`${API_URL}/getbyroute/${routeId}`, getAuthHeader());
export const getScheduleByDate = (date) => axios.get(`${API_URL}/getbydate/${date}`, getAuthHeader());
