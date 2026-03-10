const Booking = require("../models/Booking")
exports.getUserBookings = async (req, res) => {
  try {

    const bookings = await Booking.find({
      userId: req.params.userId
    }).populate("workerId");

    res.json(bookings);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const bookingId = req.params.id;

    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { status },
      { new: true }
    ).populate("workerId userId");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json(booking);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};
exports.getBookings = async (req,res)=>{

  try{

    const bookings = await Booking.find().populate("workerId")

    res.json(bookings)

  }catch(err){

    res.status(500).json({
      error:err.message
    })

  }

}

exports.createBooking = async (req,res)=>{

  try{

    const booking = new Booking(req.body)

    await booking.save()

    res.json({
      message:"Booking created successfully",
      booking
    })

  }catch(err){

    res.status(500).json({
      error:err.message
    })

  }

}