const express = require("express");
const router = express.Router();
const Train = require("../models/Train");

// Get all trains
router.get("/", async (req, res) => {
  try {
    const trains = await Train.find();
    res.json(trains);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Search trains by from and to
router.get("/search", async (req, res) => {
  const { from, to } = req.query;
  try {
    const trains = await Train.find({
      from: new RegExp(from, "i"),
      to: new RegExp(to, "i"),
    });
    res.json(trains);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Book train (update seats)
router.post("/book/:id", async (req, res) => {
  const { classType } = req.body;
  try {
    const train = await Train.findById(req.params.id);
    if (train.classes[classType].seats > 0) {
      train.classes[classType].seats -= 1;
      await train.save();
      res.json({ message: "Booking Confirmed!", train });
    } else {
      res.status(400).json({ message: "No seats available in this class" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
