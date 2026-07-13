const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  registerDriver,
  loginDriver,
  getPendingRides,
  acceptRide,
  completeRide,
} = require("../controllers/driverController");

// Driver Authentication
router.post("/register", registerDriver);
router.post("/login", loginDriver);

// Driver Ride Management
router.get("/rides", verifyToken, getPendingRides);

router.put("/accept/:id", verifyToken, acceptRide);

router.put("/complete/:id", verifyToken, completeRide);

module.exports = router;