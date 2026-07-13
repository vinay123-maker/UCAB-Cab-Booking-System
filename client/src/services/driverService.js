import axios from "axios";
import { getDriverToken } from "./driverAuthService";

const API = axios.create({
  baseURL: "http://localhost:5000/api/drivers",
});

// Attach Driver JWT Token
API.interceptors.request.use((config) => {
  const token = getDriverToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Get Pending Rides
export const getPendingRides = () => {
  return API.get("/rides");
};

// Accept Ride
export const acceptRide = (id) => {
  return API.put(`/accept/${id}`);
};

// Complete Ride
export const completeRide = (id) => {
  return API.put(`/complete/${id}`);
};