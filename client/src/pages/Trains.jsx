import React, { useState } from "react";

export default function Trains() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [trains, setTrains] = useState([]);
  const [searched, setSearched] = useState(false);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [selectedClass, setSelectedClass] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const allTrains = [
    {
      id: 1,
      name: "Rajdhani Express",
      from: "Delhi",
      to: "Mumbai",
      time: "06:00 AM - 10:00 PM",
      classes: {
        Sleeper: { price: 750, seats: 18 },
        "3A": { price: 1250, seats: 12 },
        "2A": { price: 1800, seats: 7 },
        "1A": { price: 2450, seats: 3 },
      },
    },
    {
      id: 2,
      name: "Tejas Express",
      from: "Mumbai",
      to: "Delhi",
      time: "05:50 AM - 2:30 PM",
      classes: {
        Sleeper: { price: 600, seats: 10 },
        "3A": { price: 950, seats: 8 },
        "2A": { price: 1350, seats: 4 },
        "1A": { price: 2000, seats: 2 },
      },
    },
    {
      id: 3,
      name: "Duronto Express",
      from: "Kolkata",
      to: "Delhi",
      time: "08:30 PM - 10:15 AM",
      classes: {
        Sleeper: { price: 850, seats: 20 },
        "3A": { price: 1300, seats: 10 },
        "2A": { price: 1900, seats: 6 },
        "1A": { price: 2500, seats: 3 },
      },
    },
    {
      id: 4,
      name: "Shatabdi Express",
      from: "Delhi",
      to: "Chandigarh",
      time: "07:15 AM - 11:10 AM",
      classes: {
        Sleeper: { price: 550, seats: 15 },
        "3A": { price: 850, seats: 8 },
        "2A": { price: 1150, seats: 6 },
        "1A": { price: 1600, seats: 2 },
      },
    },
  ];

  const handleSearch = () => {
    const results = allTrains.filter(
      (train) =>
        train.from.toLowerCase() === from.toLowerCase() &&
        train.to.toLowerCase() === to.toLowerCase()
    );
    setTrains(results);
    setSearched(true);
    setSelectedTrain(null);
  };

  const handleBookClick = (train) => {
    setSelectedTrain(train);
    setSelectedClass("");
    setBookingConfirmed(false);
  };

  const handleConfirmBooking = () => {
    if (!selectedClass) {
      alert("⚠️ Please select a class before booking!");
      return;
    }
    setBookingConfirmed(true);
    setTimeout(() => {
      alert(`✅ Booking Confirmed in ${selectedClass} Class for ${selectedTrain.name}!`);
      setSelectedTrain(null);
    }, 1200);
  };

  return (
    <div style={{ backgroundColor: "#ede7f6", minHeight: "100vh", paddingBottom: "2rem" }}>
      {/* 🚆 Banner Section */}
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
          <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>Book Trains with BookFy!</h1>
          <p style={{ fontSize: "1.2rem", maxWidth: "650px" }}>
            Real-time schedules, seat classes, and instant booking confirmation.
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
            🎉 Use code <span style={{ color: "#4a148c" }}>TRAIN20</span> for 20% OFF on first booking!
          </div>
        </div>
      </div>

      {/* Search Section */}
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
          Enter Train Details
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
            placeholder="From Station"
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
            placeholder="To Station"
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
            Search Trains
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ maxWidth: "1000px", margin: "2rem auto", textAlign: "center" }}>
        <h2 style={{ color: "#4a148c", marginBottom: "1rem" }}>Why Us?</h2>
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
              title: "Instant e-Ticket",
              info: "Receive your e-ticket instantly on booking confirmation.",
            },
            {
              title: "Flexible Rescheduling",
              info: "Modify your travel dates easily with flexible trian policies.",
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

      {/* Train Results */}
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
            {trains.length > 0
              ? `Available Trains from ${from} to ${to}`
              : "No Trains Found for This Route"}
          </h2>

          {trains.map((train) => (
            <div
              key={train.id}
              style={{
                borderBottom: "1px solid #eee",
                padding: "1rem 0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <h3 style={{ margin: 0, color: "#4a148c" }}>{train.name}</h3>
                  <p style={{ margin: "0.3rem 0", color: "#555" }}>
                    {train.from} → {train.to}
                  </p>
                  <p style={{ margin: 0, color: "#777" }}>{train.time}</p>
                </div>
                <button
                  onClick={() => handleBookClick(train)}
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

              {selectedTrain?.id === train.id && (
                <div
                  style={{
                    marginTop: "1rem",
                    background: "#f9f9f9",
                    borderRadius: "8px",
                    padding: "1rem",
                  }}
                >
                  <h4 style={{ color: "#4a148c" }}>Select Class:</h4>
                  <div
                    style={{
                      display: "flex",
                      gap: "1rem",
                      flexWrap: "wrap",
                      marginTop: "0.5rem",
                    }}
                  >
                    {Object.entries(train.classes).map(([cls, details]) => (
                      <div
                        key={cls}
                        onClick={() => setSelectedClass(cls)}
                        style={{
                          cursor: "pointer",
                          border: selectedClass === cls ? "2px solid #4a148c" : "1px solid #ccc",
                          borderRadius: "8px",
                          padding: "0.8rem",
                          width: "120px",
                          textAlign: "center",
                          background:
                            selectedClass === cls ? "#f3e5f5" : "white",
                        }}
                      >
                        <strong>{cls}</strong>
                        <p style={{ margin: 0 }}>₹{details.price}</p>
                        <small style={{ color: "#777" }}>
                          {details.seats} seats left
                        </small>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={handleConfirmBooking}
                    style={{
                      background: "#4a148c",
                      color: "white",
                      padding: "0.6rem 1.2rem",
                      border: "none",
                      borderRadius: "8px",
                      marginTop: "1rem",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    Confirm Booking
                  </button>
                </div>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
