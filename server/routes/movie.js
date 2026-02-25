const express = require("express");
const router = express.Router();
const Movie = require("../models/Movie");
const Booking = require("../models/Booking");

// Get all movies
router.get("/", async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Book movie tickets
router.post("/book", async (req, res) => {
  const { movieId, userName, userEmail, seats } = req.body;

  try {
    const movie = await Movie.findById(movieId);
    if (!movie) return res.status(404).json({ error: "Movie not found" });

    if (movie.seatsAvailable < seats)
      return res.status(400).json({ error: "Not enough seats available" });

    // Deduct booked seats
    movie.seatsAvailable -= seats;
    await movie.save();

    // Create booking
    const booking = await Booking.create({
      serviceType: "Movie",
      serviceId: movieId,
      userName,
      userEmail,
      seatsBooked: seats,
    });

    res.json({ message: "Booking confirmed!", booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
