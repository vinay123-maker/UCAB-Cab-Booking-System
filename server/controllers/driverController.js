const Driver = require("../models/Driver");
const Booking = require("../models/Booking");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ===============================
// Register Driver
// ===============================
const registerDriver = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      licenseNumber,
      vehicleNumber,
      cabType,
      password,
    } = req.body;

    const exists = await Driver.findOne({ email });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Driver already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const driver = await Driver.create({
      name,
      email,
      phone,
      licenseNumber,
      vehicleNumber,
      cabType,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: "Driver Registered Successfully",
      driver,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

// ===============================
// Driver Login
// ===============================
const loginDriver = async (req, res) => {

  try {

    const { email, password } = req.body;

    const driver = await Driver.findOne({ email });

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver not found",
      });
    }

    const match = await bcrypt.compare(password, driver.password);

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: driver._id,
        role: "driver",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      success: true,
      message: "Driver Login Successful",
      token,
      driver,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

// ===============================
// Get ALL Rides
// ===============================
const getPendingRides = async (req, res) => {

  try {

    const rides = await Booking.find()
      .populate("user", "name phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      rides,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

// ===============================
// Accept Ride
// ===============================
const acceptRide = async (req, res) => {

  try {

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Ride not found",
      });
    }

    booking.driver = req.user.id;
    booking.status = "Accepted";

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Ride Accepted Successfully",
      booking,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

// ===============================
// Complete Ride
// ===============================
const completeRide = async (req, res) => {

  try {

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Ride not found",
      });
    }

    booking.status = "Completed";

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Ride Completed Successfully",
      booking,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

module.exports = {
  registerDriver,
  loginDriver,
  getPendingRides,
  acceptRide,
  completeRide,
};