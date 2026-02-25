// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('events').EventEmitter.defaultMaxListeners = 20; // Fix MaxListeners warning

const app = express();

// ------------------
// Middleware
// ------------------
app.use(cors());
app.use(express.json());

// ------------------
// MongoDB Connection
// ------------------
const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));  


// ------------------
// Define Mongoose Models
// ------------------

// User Model
const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true },
});
const User = mongoose.models.User || mongoose.model('User', userSchema);

// Train Model
const trainSchema = new mongoose.Schema({
  name: { type: String, required: true },
  seats: { type: Number, required: true },
  departure: { type: String },
  arrival: { type: String },
  classes: { type: Object },
});
const Train = mongoose.models.Train || mongoose.model('Train', trainSchema);

// Flight Model
const flightSchema = new mongoose.Schema({
  name: { type: String, required: true },
  seats: { type: Number, required: true },
  departure: { type: String },
  arrival: { type: String },
  classes: { type: Object },
});
const Flight = mongoose.models.Flight || mongoose.model('Flight', flightSchema);

// Cab Model
const cabSchema = new mongoose.Schema({
  type: { type: String, required: true },
  price: { type: Number, required: true },
  seats: { type: Number },
});
const Cab = mongoose.models.Cab || mongoose.model('Cab', cabSchema);

// Bus Model
const busSchema = new mongoose.Schema({
  name: { type: String, required: true },
  seats: { type: Number, required: true },
  departure: { type: String },
  arrival: { type: String },
});
const Bus = mongoose.models.Bus || mongoose.model('Bus', busSchema);

// Hotel Model
const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rooms: { type: Number, required: true },
  location: { type: String },
  pricePerNight: { type: Number },
});
const Hotel = mongoose.models.Hotel || mongoose.model('Hotel', hotelSchema);

// Movie Model
const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  cinema: { type: String },
  seatsAvailable: { type: Number },
  showtime: { type: String },
});
const Movie = mongoose.models.Movie || mongoose.model('Movie', movieSchema);

// Booking Model
const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true }, // train, flight, cab, bus, hotel, movie
  itemId: { type: mongoose.Schema.Types.ObjectId, required: true },
  classOrRoom: { type: String }, // class for train/flight, room type for hotel
  seats: { type: Number },
  date: { type: String },
});
const Booking = mongoose.models.Booking || mongoose.model('Booking', bookingSchema);

// ------------------
// Routes
// ------------------

// Test route
app.get('/', (req, res) => {
  res.send('BookFy Backend is running!');
});

// Generic GET all for any model
function getAll(model) {
  return async (req, res) => {
    try {
      const items = await model.find();
      res.status(200).json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
}

// Generic POST create for any model
function createOne(model) {
  return async (req, res) => {
    try {
      const newItem = new model(req.body);
      await newItem.save();
      res.status(201).json({ message: 'Created successfully', data: newItem });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  };
}

// ------------------
// User Routes
// ------------------
app.get('/api/users', getAll(User));
app.post('/api/users', createOne(User));

// ------------------
// Train Routes
// ------------------
app.get('/api/trains', getAll(Train));
app.post('/api/trains', createOne(Train));

// ------------------
// Flight Routes
// ------------------
app.get('/api/flights', getAll(Flight));
app.post('/api/flights', createOne(Flight));

// ------------------
// Cab Routes
// ------------------
app.get('/api/cabs', getAll(Cab));
app.post('/api/cabs', createOne(Cab));

// ------------------
// Bus Routes
// ------------------
app.get('/api/buses', getAll(Bus));
app.post('/api/buses', createOne(Bus));

// ------------------
// Hotel Routes
// ------------------
app.get('/api/hotels', getAll(Hotel));
app.post('/api/hotels', createOne(Hotel));

// ------------------
// Movie Routes
// ------------------
app.get('/api/movies', getAll(Movie));
app.post('/api/movies', createOne(Movie));

// ------------------
// Booking Routes
// ------------------
// ------------------
// Booking Routes
// ------------------
app.get('/api/bookings', getAll(Booking));

app.post('/api/bookings', async (req, res) => {
  const { userId, type, itemId, classOrRoom, seats, date } = req.body;

  try {
    let item;

    // Check service type and fetch the item
    switch (type) {
      case 'train':
        item = await Train.findById(itemId);
        if (!item) return res.status(404).json({ error: 'Train not found' });
        if (!item.classes[classOrRoom] || item.classes[classOrRoom].seats < seats) {
          return res.status(400).json({ error: 'Not enough seats available' });
        }
        item.classes[classOrRoom].seats -= seats;
        await item.save();
        break;

      case 'flight':
        item = await Flight.findById(itemId);
        if (!item) return res.status(404).json({ error: 'Flight not found' });
        if (!item.classes[classOrRoom] || item.classes[classOrRoom].seats < seats) {
          return res.status(400).json({ error: 'Not enough seats available' });
        }
        item.classes[classOrRoom].seats -= seats;
        await item.save();
        break;

      case 'bus':
        item = await Bus.findById(itemId);
        if (!item) return res.status(404).json({ error: 'Bus not found' });
        if (item.seats < seats) return res.status(400).json({ error: 'Not enough seats available' });
        item.seats -= seats;
        await item.save();
        break;

      case 'cab':
        item = await Cab.findById(itemId);
        if (!item) return res.status(404).json({ error: 'Cab not found' });
        if (item.seats < seats) return res.status(400).json({ error: 'Not enough seats available' });
        item.seats -= seats;
        await item.save();
        break;

      case 'hotel':
        item = await Hotel.findById(itemId);
        if (!item) return res.status(404).json({ error: 'Hotel not found' });
        if (item.rooms < seats) return res.status(400).json({ error: 'Not enough rooms available' });
        item.rooms -= seats;
        await item.save();
        break;

      case 'movie':
        item = await Movie.findById(itemId);
        if (!item) return res.status(404).json({ error: 'Movie not found' });
        if (item.seatsAvailable < seats) return res.status(400).json({ error: 'Not enough seats available' });
        item.seatsAvailable -= seats;
        await item.save();
        break;

      default:
        return res.status(400).json({ error: 'Invalid booking type' });
    }

    // Create booking
    const booking = await Booking.create({
      userId,
      type,
      itemId,
      classOrRoom,
      seats,
      date,
    });

    res.status(201).json({ message: 'Booking confirmed!', booking });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------
// Availability Routes
// ------------------

// Check Train Seats
app.get('/api/trains/:id/availability', async (req, res) => {
  try {
    const train = await Train.findById(req.params.id);
    if (!train) return res.status(404).json({ error: 'Train not found' });
    res.json(train.classes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check Flight Seats
app.get('/api/flights/:id/availability', async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (!flight) return res.status(404).json({ error: 'Flight not found' });
    res.json(flight.classes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check Bus Seats
app.get('/api/buses/:id/availability', async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);
    if (!bus) return res.status(404).json({ error: 'Bus not found' });
    res.json({ seatsAvailable: bus.seats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check Cab Seats
app.get('/api/cabs/:id/availability', async (req, res) => {
  try {
    const cab = await Cab.findById(req.params.id);
    if (!cab) return res.status(404).json({ error: 'Cab not found' });
    res.json({ seatsAvailable: cab.seats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check Hotel Rooms
app.get('/api/hotels/:id/availability', async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ error: 'Hotel not found' });
    res.json({ roomsAvailable: hotel.rooms });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check Movie Seats
app.get('/api/movies/:id/availability', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ error: 'Movie not found' });
    res.json({ seatsAvailable: movie.seatsAvailable });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------
// Start Server
// ------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
