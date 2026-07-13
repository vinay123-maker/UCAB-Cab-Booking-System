const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  createBooking,
  getMyBookings,
} = require("../controllers/bookingController");

// Create Booking
router.post("/", verifyToken, createBooking);

// Get My Bookings
router.get("/my-bookings", verifyToken, getMyBookings);

module.exports = router;