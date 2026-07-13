const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  loginAdmin,
  getDashboard,
  getUsers,
  getDrivers,
  getBookings,
  deleteUser,
  deleteDriver,
  deleteBooking,
} = require("../controllers/adminController");

// Login
router.post("/login", loginAdmin);

// Dashboard
router.get("/dashboard", verifyToken, getDashboard);

// Lists
router.get("/users", verifyToken, getUsers);
router.get("/drivers", verifyToken, getDrivers);
router.get("/bookings", verifyToken, getBookings);

// Delete Operations
router.delete("/users/:id", verifyToken, deleteUser);
router.delete("/drivers/:id", verifyToken, deleteDriver);
router.delete("/bookings/:id", verifyToken, deleteBooking);

module.exports = router;