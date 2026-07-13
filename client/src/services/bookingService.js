import axios from "axios";
import { getToken } from "./authService";

const API = axios.create({
  baseURL: "http://localhost:5000/api/bookings",
});

API.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const createBooking = (bookingData) => {
  return API.post("/", bookingData);
};

export const getMyBookings = () => {
    return API.get("/my-bookings");
  };