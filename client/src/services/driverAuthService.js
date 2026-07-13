import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/drivers",
});

// Register Driver
export const registerDriver = (driverData) => {
  return API.post("/register", driverData);
};

// Login Driver
export const loginDriver = (driverData) => {
  return API.post("/login", driverData);
};

// Save Driver Login
export const saveDriverLogin = (data) => {
  localStorage.setItem("driverToken", data.token);
  localStorage.setItem("driver", JSON.stringify(data.driver));
};

// Get Driver Token
export const getDriverToken = () => {
  return localStorage.getItem("driverToken");
};

// Get Driver
export const getDriver = () => {
  const driver = localStorage.getItem("driver");
  return driver ? JSON.parse(driver) : null;
};

// Logout Driver
export const logoutDriver = () => {
  localStorage.removeItem("driverToken");
  localStorage.removeItem("driver");
};