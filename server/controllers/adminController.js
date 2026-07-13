const Admin = require("../models/Admin");
const User = require("../models/User");
const Driver = require("../models/Driver");
const Booking = require("../models/Booking");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// =======================================
// Admin Login
// =======================================
const loginAdmin = async (req, res) => {
  try {

    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    const match = await bcrypt.compare(password, admin.password);

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: admin._id,
        role: "admin",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      success: true,
      message: "Admin Login Successful",
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

// =======================================
// Dashboard Statistics
// =======================================
const getDashboard = async (req, res) => {
  try {

    const totalUsers = await User.countDocuments();

    const totalDrivers = await Driver.countDocuments();

    const totalBookings = await Booking.countDocuments();

    res.status(200).json({
      totalUsers,
      totalDrivers,
      totalBookings,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

// =======================================
// Get All Users
// =======================================
const getUsers = async (req, res) => {
  try {

    const users = await User.find().select("-password");

    res.status(200).json({
      success: true,
      users,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

// =======================================
// Get All Drivers
// =======================================
const getDrivers = async (req, res) => {
  try {

    const drivers = await Driver.find().select("-password");

    res.status(200).json({
      success: true,
      drivers,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

// =======================================
// Get All Bookings
// =======================================
const getBookings = async (req, res) => {
  try {

    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("driver", "name vehicleNumber")
      .sort({ createdAt: -1 });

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

// =======================================
// Delete User
// =======================================
const deleteUser = async (req, res) => {
  try {

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

// =======================================
// Delete Driver
// =======================================
const deleteDriver = async (req, res) => {
  try {

    const driver = await Driver.findByIdAndDelete(req.params.id);

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Driver deleted successfully",
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

// =======================================
// Delete Booking
// =======================================
const deleteBooking = async (req, res) => {
  try {

    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Booking deleted successfully",
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

// =======================================
// Export All Controllers
// =======================================
module.exports = {
  loginAdmin,
  getDashboard,
  getUsers,
  getDrivers,
  getBookings,
  deleteUser,
  deleteDriver,
  deleteBooking,
};