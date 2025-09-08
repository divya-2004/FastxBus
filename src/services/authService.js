import axios from "axios";
const API_URL = "http://localhost:8085/auth";

export const userLogin = (request) => axios.post(`${API_URL}/login/user`, request);
export const adminLogin = (request) => axios.post(`${API_URL}/login/admin`, request);
export const operatorLogin = (request) => axios.post(`${API_URL}/login/operator`, request);

export const login = async (request, role) => {
  switch (role) {
    case 'user':
      return (await userLogin(request)).data;
    case 'admin':
      return (await adminLogin(request)).data;
    case 'operator':
      return (await operatorLogin(request)).data;
    default:
      throw new Error("Invalid role");
  }
};

export const register = async (formData) => {
  return axios.post(`${API_URL}/register/${formData.role.toLowerCase()}`, formData);
};
