const mongoose = require("mongoose");

const flightSchema = new mongoose.Schema({
  name: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  time: { type: String, required: true },
  classes: {
    type: Map,
    of: new mongoose.Schema({
      price: Number,
      seats: Number,
    }),
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Flight", flightSchema);
