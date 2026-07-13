import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/admin",
});

// Save Admin Login
export const saveAdminLogin = (data) => {
  localStorage.setItem("adminToken", data.token);
  localStorage.setItem("admin", JSON.stringify(data.admin));
};

// Get Admin Token
export const getAdminToken = () => {
  return localStorage.getItem("adminToken");
};

// Logout
export const adminLogout = () => {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("admin");
};

// Login
export const adminLogin = (data) => {
  return API.post("/login", data);
};

// Send JWT with every request
API.interceptors.request.use((config) => {
  const token = getAdminToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Dashboard
export const getDashboard = () => {
  return API.get("/dashboard");
};