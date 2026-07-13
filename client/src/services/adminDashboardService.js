import axios from "axios";
import { getAdminToken } from "./adminService";

const API = axios.create({
  baseURL: "http://localhost:5000/api/admin",
});

// Attach Admin JWT Token
API.interceptors.request.use((config) => {
  const token = getAdminToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ================= Dashboard =================

export const getDashboard = () => {
  return API.get("/dashboard");
};

// ================= Users =================

export const getUsers = () => {
  return API.get("/users");
};

export const deleteUser = (id) => {
  return API.delete(`/users/${id}`);
};

// ================= Drivers =================

export const getDrivers = () => {
  return API.get("/drivers");
};

export const deleteDriver = (id) => {
  return API.delete(`/drivers/${id}`);
};

// ================= Bookings =================

export const getBookings = () => {
  return API.get("/bookings");
};

export const deleteBooking = (id) => {
  return API.delete(`/bookings/${id}`);
};