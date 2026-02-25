const express = require("express");
const router = express.Router();
const Flight = require("../models/Flight");

// Get all flights
router.get("/", async (req, res) => {
  try {
    const flights = await Flight.find();
    res.json(flights);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get flights by route
router.get("/search", async (req, res) => {
  const { from, to } = req.query;
  try {
    const flights = await Flight.find({
      from: { $regex: from, $options: "i" },
      to: { $regex: to, $options: "i" },
    });
    res.json(flights);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new flight
router.post("/", async (req, res) => {
  try {
    const flight = new Flight(req.body);
    await flight.save();
    res.status(201).json(flight);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
