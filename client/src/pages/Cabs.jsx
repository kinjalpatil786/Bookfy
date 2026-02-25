import React, { useState } from "react";

const cabTypes = [
  { type: "Mini", price: 180 },
  { type: "Sedan", price: 250 },
  { type: "SUV", price: 450 },
  { type: "Luxury", price: 800 },
];

export default function Cabs() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [time, setTime] = useState("");
  const [selectedCab, setSelectedCab] = useState(cabTypes[0]);

  const handleBook = () => {
    if (!from || !to || !time) {
      alert("Please fill all details!");
      return;
    }
    alert(`🚖 ${selectedCab.type} booked from ${from} to ${to} at ${time} for ₹${selectedCab.price}`);
  };

  return (
    <div style={{ backgroundColor: "#ede7f6", minHeight: "100vh", paddingBottom: "2rem" }}>
      {/* Promo Banner */}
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
            Book your cab with comfort and confidence — verified operators and 24x7 support.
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

      {/* Unique Cab Booking Card */}
      <div
        style={{
          background: "#fff",
          maxWidth: "700px",
          margin: "0 auto",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
          padding: "2rem",
          marginBottom: "2rem",
        }}
      >
        <h2 style={{ textAlign: "center", color: "#4a148c", marginBottom: "1.5rem" }}>Quick Cab Booking</h2>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "1.5rem" }}>
          <input
            type="text"
            placeholder="From"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            style={{ padding: "0.8rem", borderRadius: "8px", flex: "1", border: "1px solid #ccc" }}
          />
          <input
            type="text"
            placeholder="To"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            style={{ padding: "0.8rem", borderRadius: "8px", flex: "1", border: "1px solid #ccc" }}
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            style={{ padding: "0.8rem", borderRadius: "8px", flex: "1", border: "1px solid #ccc" }}
          />
        </div>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginBottom: "2rem", flexWrap: "wrap" }}>
          {cabTypes.map((cab) => (
            <button
              key={cab.type}
              onClick={() => setSelectedCab(cab)}
              style={{
                padding: "0.8rem 1.5rem",
                borderRadius: "8px",
                border: selectedCab.type === cab.type ? "2px solid #4a148c" : "1px solid #ccc",
                background: selectedCab.type === cab.type ? "#4a148c" : "#fff",
                color: selectedCab.type === cab.type ? "#fff" : "#000",
                cursor: "pointer",
                fontWeight: "bold",
                minWidth: "100px",
              }}
            >
              {cab.type}
            </button>
          ))}
        </div>

        <div style={{ textAlign: "center", marginBottom: "1.5rem", fontSize: "1.2rem", color: "#555" }}>
          Estimated Fare: <span style={{ fontWeight: "bold", color: "#4a148c" }}>₹{selectedCab.price}</span>
        </div>

        <div style={{ textAlign: "center" }}>
          <button
            onClick={handleBook}
            style={{
              background: "#4a148c",
              color: "#fff",
              padding: "0.8rem 2rem",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "1rem",
            }}
          >
            Book Now
          </button>
        </div>
      </div>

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
              title: "Verified Operators",
              info: "We partner only with trusted operators for safe and comfortable journeys.",
            },
            {
              title: "Live Tracking",
              info: "Track your cab location in real time and never miss your ride.",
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
    </div>
  );
}
