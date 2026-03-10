const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const workerRoutes = require("./routes/workerRoutes")
const bookingRoutes = require("./routes/bookingRoutes")
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/workers", workerRoutes)
app.use("/api/auth", authRoutes);
app.use("/api/bookings",bookingRoutes)

// Routes

app.get("/", (req, res) => {
  res.send("🚀 Workify API running");
});

app.get("/api/test", (req, res) => {
  res.send("✅ Auth route working");
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err.message));

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});