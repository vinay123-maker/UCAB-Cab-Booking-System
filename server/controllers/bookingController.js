const Booking = require("../models/Booking");

// Create Booking
const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({
      user: req.user.id,
      pickup: req.body.pickup,
      destination: req.body.destination,
      cabType: req.body.cabType,
      fare: req.body.fare,
    });

    res.status(201).json({
      success: true,
      message: "Ride Booked Successfully",
      booking,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get Logged-in User Bookings
const getMyBookings = async (req, res) => {

  try {

    const bookings = await Booking.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

module.exports = {
  createBooking,
  getMyBookings,
};