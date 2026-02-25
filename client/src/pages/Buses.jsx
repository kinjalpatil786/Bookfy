import React, { useState } from "react";

export default function Cabs() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [buses, setBuses] = useState([]);
  const [searched, setSearched] = useState(false);
  const [selectedBus, setSelectedBus] = useState(null);
  const [passengerName, setPassengerName] = useState("");
  const [seats, setSeats] = useState(1);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const allBuses = [
    { id: 1, name: "Raj Express", type: "AC Sleeper", from: "Mumbai", to: "Delhi", time: "10:00 PM - 4:00 AM", price: 850, seats: 12 },
    { id: 2, name: "VRL Travels", type: "Non-AC Seater", from: "Bengaluru", to: "Chennai", time: "6:00 AM - 11:00 AM", price: 600, seats: 18 },
    { id: 3, name: "Orange Tours", type: "AC Sleeper", from: "Hyderabad", to: "Goa", time: "8:30 PM - 7:00 AM", price: 1200, seats: 9 },
    { id: 4, name: "SRS Travels", type: "AC Seater", from: "Delhi", to: "Jaipur", time: "7:00 AM - 12:00 PM", price: 950, seats: 15 },
    { id: 5, name: "KPN Travels", type: "Non-AC Seater", from: "Chennai", to: "Bengaluru", time: "5:00 PM - 10:00 PM", price: 700, seats: 10 },
  ];

  const handleSearch = () => {
    const results = allBuses.filter(
      (bus) =>
        bus.from.toLowerCase() === from.toLowerCase() &&
        bus.to.toLowerCase() === to.toLowerCase()
    );
    setBuses(results);
    setSearched(true);
  };

  const handleBookClick = (bus) => {
    setSelectedBus(bus);
    setPassengerName("");
    setSeats(1);
    setBookingConfirmed(false);
  };

  const handleConfirmBooking = () => {
    setBookingConfirmed(true);
    setTimeout(() => {
      setSelectedBus(null);
      alert("✅ Booking Confirmed! Have a safe journey!");
    }, 1500);
  };

  return (
    <div style={{ backgroundColor: "#ede7f6", minHeight: "100vh", paddingBottom: "2rem" }}>
      
      {/* 🚌 Promo Banner Section */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "300px",
          backgroundImage: "url('https://images.pexels.com/photos/956981/milky-way-starry-sky-night-sky-star-956981.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderBottomLeftRadius: "20px",
          borderBottomRightRadius: "20px",
          overflow: "hidden",
          marginBottom: "2rem",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0, 0, 0, 0.5)",
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: "1rem",
          }}
        >
          <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>Travel Smart, Travel Safe!</h1>
          <p style={{ fontSize: "1.2rem", maxWidth: "600px" }}>
            Book your bus tickets with comfort and confidence — verified operators and 24x7 support.
          </p>
          <div
            style={{
              marginTop: "1rem",
              background: "#ffcc00",
              color: "#000",
              padding: "0.7rem 1.5rem",
              borderRadius: "8px",
              fontWeight: "bold",
              fontSize: "1rem",
            }}
          >
            🎉 Get 20% OFF on your first booking! Use code <span style={{ color: "#4a148c" }}>TRAVEL20</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "1.5rem", color: "#4a148c" }}>
        <h2 style={{ fontSize: "2rem" }}>Book Your Bus Tickets</h2>
        <p style={{ color: "#555" }}>Find the best routes, prices, and buses across India.</p>
      </header>

      {/* Search Form */}
      <section
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          background: "#fff",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: "2rem",
        }}
      >
        <h3 style={{ color: "#4a148c", marginBottom: "1rem", textAlign: "center" }}>
          Enter Your Journey Details
        </h3>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "center",
            marginBottom: "1rem",
          }}
        >
          <input
            type="text"
            placeholder="From City"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            style={{
              padding: "0.7rem",
              borderRadius: "8px",
              border: "1px solid #ccc",
              width: "200px",
            }}
          />
          <input
            type="text"
            placeholder="To City"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            style={{
              padding: "0.7rem",
              borderRadius: "8px",
              border: "1px solid #ccc",
              width: "200px",
            }}
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{
              padding: "0.7rem",
              borderRadius: "8px",
              border: "1px solid #ccc",
              width: "200px",
            }}
          />
          <button
            onClick={handleSearch}
            style={{
              background: "#4a148c",
              color: "#fff",
              padding: "0.7rem 1.5rem",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Search Buses
          </button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section style={{ maxWidth: "1000px", margin: "2rem auto", textAlign: "center" }}>
        <h2 style={{ color: "#4a148c", marginBottom: "1rem" }}>Why Choose Us</h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1rem",
          }}
        >
          {[
            {
              title: "Verified Bus Operators",
              info: "We partner only with trusted operators for safe and comfortable journeys.",
            },
            {
              title: "Live Bus Tracking",
              info: "Track your bus location in real time and never miss your stop.",
            },
            {
              title: "Easy Cancellation",
              info: "Cancel your trip easily and get instant refunds as per policy.",
            },
            {
              title: "24/7 Customer Support",
              info: "Need help? Our travel experts are available round the clock.",
            },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                background: "#fff",
                borderRadius: "12px",
                padding: "1.2rem",
                width: "230px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h3 style={{ color: "#4a148c", marginBottom: "0.5rem" }}>{item.title}</h3>
              <p style={{ color: "#555", fontSize: "0.9rem" }}>{item.info}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bus List (same as before) */}
      {searched && (
        <section
          style={{
            maxWidth: "900px",
            margin: "2rem auto",
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            padding: "2rem",
          }}
        >
          <h2 style={{ color: "#4a148c", textAlign: "center", marginBottom: "1rem" }}>
            {buses.length > 0
              ? `Available Buses from ${from} to ${to}`
              : "No Buses Found for This Route"}
          </h2>

          {buses.map((bus) => (
            <div
              key={bus.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #eee",
                padding: "1rem 0",
              }}
            >
              <div>
                <h3 style={{ margin: 0, color: "#4a148c" }}>{bus.name}</h3>
                <p style={{ margin: "0.3rem 0", color: "#555" }}>{bus.type}</p>
                <p style={{ margin: 0, color: "#777" }}>{bus.time}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontWeight: "bold", margin: 0 }}>₹{bus.price}</p>
                <p style={{ margin: "0.3rem 0", color: "#555" }}>
                  Seats Left: {bus.seats}
                </p>
                <button
                  onClick={() => handleBookClick(bus)}
                  style={{
                    background: "#4a148c",
                    color: "#fff",
                    padding: "0.5rem 1rem",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
