const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  serviceType: { type: String, required: true }, // e.g., 'movie', 'hotel', 'train'
  serviceId: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: 'serviceType' },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  seatsBooked: { type: Number, required: true },
  bookedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Booking", bookingSchema);
