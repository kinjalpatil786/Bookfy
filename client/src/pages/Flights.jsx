import React, { useState } from "react";

export default function Flights() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [flights, setFlights] = useState([]);
  const [searched, setSearched] = useState(false);

  const allFlights = [
    { id: 1, airline: "IndiGo", from: "Mumbai", to: "Delhi", time: "08:30 AM - 10:45 AM", price: 4500 },
    { id: 2, airline: "Air India", from: "Chennai", to: "Bengaluru", time: "09:00 AM - 10:10 AM", price: 3200 },
    { id: 3, airline: "SpiceJet", from: "Kolkata", to: "Hyderabad", time: "11:30 AM - 1:45 PM", price: 5100 },
    { id: 4, airline: "Vistara", from: "Delhi", to: "Goa", time: "2:00 PM - 4:30 PM", price: 5600 },
    { id: 5, airline: "Akasa Air", from: "Bengaluru", to: "Pune", time: "7:15 PM - 9:05 PM", price: 4000 },
  ];

  const handleSearch = () => {
    const results = allFlights.filter(
      (flight) =>
        flight.from.toLowerCase() === from.toLowerCase() &&
        flight.to.toLowerCase() === to.toLowerCase()
    );
    setFlights(results);
    setSearched(true);
  };

  return (
    <div style={{ backgroundColor: "#ede7f6", minHeight: "100vh", paddingBottom: "2rem" }}>
      {/* ✈️ Promo Banner Section */}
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
          <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>Fly High with BookFy!</h1>
          <p style={{ fontSize: "1.2rem", maxWidth: "600px" }}>
            Compare fares, choose your airline, and book flights instantly across India and beyond.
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
            ✈️ Flat 15% OFF on first booking! Use code <span style={{ color: "#4a148c" }}>FLY15</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "1.5rem", color: "#4a148c" }}>
        <h2 style={{ fontSize: "2rem" }}>Book Your Flight Tickets</h2>
        <p style={{ color: "#555" }}>Find best routes, times, and fares for your perfect journey.</p>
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
          Enter Your Flight Details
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
            Search Flights
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ maxWidth: "1000px", margin: "2rem auto", textAlign: "center" }}>
        <h2 style={{ color: "#4a148c", marginBottom: "1rem" }}>Why Fly With Us?</h2>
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
              title: "Trusted Airlines",
              info: "We list only verified and top-rated airlines for your safety and comfort.",
            },
            {
              title: "Instant e-Ticket",
              info: "Receive your e-ticket instantly on booking confirmation.",
            },
            {
              title: "Flexible Rescheduling",
              info: "Modify your travel dates easily with flexible airline policies.",
            },
            {
              title: "24/7 Assistance",
              info: "Our support team is always available to help you before or during travel.",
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

      {/* Flight Results */}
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
            {flights.length > 0
              ? `Available Flights from ${from} to ${to}`
              : "No Flights Found for This Route"}
          </h2>

          {flights.map((flight) => (
            <div
              key={flight.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #eee",
                padding: "1rem 0",
              }}
            >
              <div>
                <h3 style={{ margin: 0, color: "#4a148c" }}>{flight.airline}</h3>
                <p style={{ margin: "0.3rem 0", color: "#555" }}>
                  {flight.from} → {flight.to}
                </p>
                <p style={{ margin: 0, color: "#777" }}>{flight.time}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontWeight: "bold", margin: 0 }}>₹{flight.price}</p>
                <button
                  style={{
                    background: "#4a148c",
                    color: "#fff",
                    padding: "0.5rem 1rem",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                  onClick={() => alert(`✅ Flight booked with ${flight.airline}!`)}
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
