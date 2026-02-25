const express = require("express");
const router = express.Router();
const Cab = require("../models/Cab");

// Get all cabs
router.get("/", async (req, res) => {
  try {
    const cabs = await Cab.find();
    res.json(cabs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new cab
router.post("/", async (req, res) => {
  try {
    const cab = new Cab(req.body);
    await cab.save();
    res.status(201).json(cab);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
