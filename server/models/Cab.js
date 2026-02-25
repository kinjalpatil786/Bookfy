const mongoose = require("mongoose");

const cabSchema = new mongoose.Schema({
  name: { type: String, required: true },
  from: String,
  to: String,
  type: String, // Sedan, SUV
  price: Number,
  seats: Number,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Cab", cabSchema);
