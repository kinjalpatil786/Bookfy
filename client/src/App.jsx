import { useState, useEffect, useRef } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { MdLocalTaxi, MdTrain, MdFlight, MdDirectionsBus, MdMovie, MdHotelClass, MdCalculate } from "react-icons/md";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

import Cabs from "./pages/Cabs.jsx";
import Trains from "./pages/Trains.jsx";
import Flights from "./pages/Flights.jsx";
import Hotels from "./pages/Hotels.jsx";
import Buses from "./pages/Buses.jsx";
import Movies from "./pages/Movies.jsx";
import CurrencyExchange from "./pages/CurrencyExchange.jsx";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookings, setBookings] = useState([]);

  const addBooking = (booking) => setBookings([...bookings, booking]);

  // Live Recent Bookings (demo)
  const [liveBookings, setLiveBookings] = useState([
    "Raj booked a flight from Mumbai to Delhi",
    "Asha booked 2 bus tickets from Pune to Mumbai",
    "Amol booked 3 movie tickets for Avengers",
    "Nilu booked a hotel in Bengaluru",
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomBooking = liveBookings[Math.floor(Math.random() * liveBookings.length)];
      setLiveBookings(prev => [...prev.slice(-4), randomBooking]);
    }, 5000);
    return () => clearInterval(interval);
  }, [liveBookings]);

  return (
    <div className="app">
      {/* Header */}
      <header className="navbar sticky">
        <h2 className="logo">BookFy</h2>
        <nav className={menuOpen ? "active" : ""}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/cabs" onClick={() => setMenuOpen(false)}>Cabs</Link>
          <Link to="/trains" onClick={() => setMenuOpen(false)}>Trains</Link>
          <Link to="/flights" onClick={() => setMenuOpen(false)}>Flights</Link>
          <Link to="/buses" onClick={() => setMenuOpen(false)}>Buses</Link>
          <Link to="/hotels" onClick={() => setMenuOpen(false)}>Hotels</Link>
          <Link to="/movies" onClick={() => setMenuOpen(false)}>Movies</Link>
          <Link to="/currency" onClick={() => setMenuOpen(false)}>Currency Exchange</Link>
        </nav>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <div></div><div></div><div></div>
        </div>
      </header>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home bookings={bookings} liveBookings={liveBookings} />} />
        <Route path="/cabs" element={<Cabs addBooking={addBooking} />} />
        <Route path="/trains" element={<Trains addBooking={addBooking} />} />
        <Route path="/flights" element={<Flights addBooking={addBooking} />} />
        <Route path="/hotels" element={<Hotels addBooking={addBooking} />} />
        <Route path="/buses" element={<Buses addBooking={addBooking} />} />
        <Route path="/movies" element={<Movies addBooking={addBooking} />} />
        <Route path="/currency" element={<CurrencyExchange />} />
      </Routes>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 BookFy. All rights reserved.</p>
        <div className="social-icons">
          <a href="#" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href="#" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          <a href="#" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
        </div>
      </footer>
    </div>
  );
}

// Home Component
function Home({ bookings, liveBookings }) {
  const bookingCards = [
    { icon: <MdLocalTaxi size={50} />, title: "Book a Cab", info: "Need a ride in a hurry? Book a cab instantly and reach your destination with ease and comfort.", link: "/cabs" },
    { icon: <MdTrain size={50} />, title: "Book a Train", info: "Planning a long-distance trip? Book your train tickets instantly and travel with comfort and peace of mind.", link: "/trains" },
    { icon: <MdFlight size={50} />, title: "Book a Flight", info: "Need to catch a flight? Book your air tickets instantly and soar to your destination with ease.", link: "/flights" },
    { icon: <MdHotelClass size={50} />, title: "Book a Hotel", info: "Book comfortable hotels instantly and enjoy a seamless stay.", link: "/hotels" },
    { icon: <MdDirectionsBus size={50} />, title: "Book a Bus", info: "Need a quick bus ride? Book your bus tickets instantly and reach your destination with comfort and ease.", link: "/buses" },
    { icon: <MdMovie size={50} />, title: "Book a Movie", info: "Want to catch the latest blockbuster? Book your movie tickets instantly and enjoy the show without any wait.", link: "/movies" },
    { icon: <MdCalculate size={50} />, title: "Currency Exchange", info: "Convert your money instantly at the best rates and make every transaction hassle-free!", link: "/currency" },
  ];

  const chooseUs = [
    { title: "Fast & Reliable", info: "Instant booking for flights, trains, cabs, buses, hotels, and movies with guaranteed reliability." },
    { title: "Safe & Secure", info: "Your personal information and payments are encrypted and secure." },
    { title: "All-in-One Platform", info: "No need to jump between apps. Book everything in one place easily." },
    { title: "24/7 Support", info: "Our support team is available round the clock to assist you whenever you need." },
    { title: "Currency Exchange", info: "Convert your money instantly at the best rates and make every transaction hassle free." },
  ];

  const reviews = [
    { name: "Kinjal Patil", review: "BookFy made booking my trip so simple and fast. Highly recommend!" },
    { name: "Amol Patil", review: "Very reliable service, and I loved the easy interface." },
    { name: "Asha Patil", review: "I booked flights, trains, and hotels in one go. Amazing experience!" },
    { name: "Rahul Patil", review: "The customer support is excellent and available 24/7." },
    { name: "Nilu patil", review: "Best prices and very user-friendly platform!" },
  ];

  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = entry.target.dataset.index;
            entry.target.style.transition = `opacity 0.6s ease ${index * 0.3}s, transform 0.6s ease ${index * 0.3}s`;
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateX(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach(card => card && observer.observe(card));
  }, []);

  return (
    <>
      {/* Hero / Booking Cards */}
      <section className="hero">
        <h1>Book Anything in One Place</h1>
        <p>Flights, Trains, Cabs, Hotels, Buses, and Movies all in one platform</p>

        <div className="cards-container">
          {bookingCards.map((card, index) => (
            <div
              key={index}
              ref={el => cardRefs.current[index] = el}
              data-index={index}
              className={`card-section ${index % 2 === 0 ? "card-left" : "card-right"}`}
              style={{ opacity: 0, transform: `${index % 2 === 0 ? "translateX(-100px)" : "translateX(100px)"}` }}
            >
              <Link to={card.link} className="card">
                {card.icon}
                <span>{card.title}</span>
              </Link>
              <p className="card-info">{card.info}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Bookings / Trending Now */}
      <section style={{ background: "", color: "#000000ff", padding: "1rem", textAlign: "center", margin: "2rem 0", borderRadius: "12px" }}>
        <h2 style={{ marginBottom: "0.5rem" }}>Live Bookings</h2>
        <marquee behavior="scroll" direction="left" scrollamount="5" style={{ fontWeight: "bold" }}>
          {liveBookings.map((b, i) => (
            <span key={i} style={{ margin: "0 20px" }}>{b} •</span>
          ))}
        </marquee>
      </section>

      {/* Why Choose BookFy */}
      <section className="why-choose">
        <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>Why Choose BookFy?</h2>
        <div className="cards-container" style={{ display: "flex", gap: "20px", overflowX: "auto", padding: "0 1rem" }}>
          {chooseUs.map((item, index) => (
            <div key={index} className="card" style={{ flex: "0 0 250px", minWidth: "250px" }}>
              <span>{item.title}</span>
              <p className="card-info">{item.info}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="customer-reviews" style={{ marginTop: "3rem" }}>
        <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>What Our Customers Say</h2>
        <div className="cards-container" style={{ display: "flex", gap: "20px", overflowX: "auto", padding: "0 1rem" }}>
          {reviews.map((item, index) => (
            <div key={index} className="card" style={{ flex: "0 0 300px", minWidth: "300px" }}>
              <span style={{ fontWeight: "bold" }}>{item.name}</span>
              <p className="card-info">{item.review}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default App;
