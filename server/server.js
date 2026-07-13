const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const bookingRoutes=require("./routes/bookingRoutes");
const driverRoutes=require("./routes/driverRoutes");
const adminRoutes=require("./routes/adminRoutes");

require("dotenv").config();

const app = express();

app.use("/api/test", testRoutes);
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/bookings",bookingRoutes);
app.use("/api/drivers",driverRoutes);
app.use("/api/admin",adminRoutes);
const PORT = process.env.PORT || 5000;

// Home Route
app.get("/", (req, res) => {
  res.send("🚖 UCAB Backend API is Running...");
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Atlas Connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Database Connection Error:", err.message);
  });