const express = require("express")
const mongoose = require("mongoose")
const router = express.Router()

const {
  createBooking,
  getBookings,
  updateBookingStatus,
  getUserBookings
} = require("../controllers/bookingController")

const Booking = require("../models/Booking")

router.post("/", createBooking)

router.get("/", getBookings)

router.get("/user/:userId", getUserBookings)

router.put("/:id", updateBookingStatus)

router.get("/worker/:workerId", async (req, res) => {
  try {
    const { workerId } = req.params;

    // Find bookings for this specific worker
    const bookings = await Booking.find({ workerId: workerId })
      .populate("workerId userId")
      .sort({ createdAt: -1 });

    res.json(bookings || []);

  } catch (error) {
    console.error("Error fetching worker bookings:", error);
    res.status(500).json({ 
      message: "Internal server error"
    });
  }
})

module.exports = router