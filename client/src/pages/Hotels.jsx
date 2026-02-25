import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

const hotels = [
  // Premium hotels
  { id: 1, name: "Taj Mahal Palace", location: "Mumbai", price: 12500, rating: 4.8, image: "/images/Taj.png" },
  { id: 2, name: "ITC Grand Chola", location: "Chennai", price: 10000, rating: 4.7, image: "/images/ITC.png" },
  { id: 3, name: "The Oberoi", location: "Bengaluru", price: 11500, rating: 4.6, image: "/images/Oberio.png" },
  { id: 4, name: "The Leela Palace", location: "Udaipur", price: 9500, rating: 4.5, image: "/images/Leela.png" },
  { id: 5, name: "Radisson Blu", location: "Delhi", price: 8000, rating: 4.3, image: "/images/Radisson.png" },

  // Budget hotels from different states
  { id: 6, name: "Royal Dandoo ", location: "Jammu", price: 5000, rating: 4.0, image: "/images/Royal.png" },
  { id: 7, name: "Highland Park", location: "Himachal", price: 2200, rating: 3.8, image: "/images/Highland.png" },
  { id: 8, name: "Blue Lagoon Inn", location: "Goa", price: 3000, rating: 4.1, image: "/images/Blue.png" },
  { id: 9, name: "The Crown", location: "Odisha", price: 1800, rating: 3.7, image: "/images/Crown.png" },
  { id: 10, name: "Ginger", location: "Hyderabad", price: 2000, rating: 3.9, image: "/images/Ginger.png" },
];

function Hotels() {
  const [cityFilter, setCityFilter] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("");

  const filteredHotels = hotels.filter((hotel) => {
    return (
      (cityFilter === "All" || hotel.location === cityFilter) &&
      (maxPrice === "" || hotel.price <= maxPrice) &&
      (minRating === "" || hotel.rating >= minRating)
    );
  });

  const cities = ["All", "Mumbai", "Chennai", "Bengaluru", "Udaipur", "Delhi", "Jaipur", "Jammu", "Himachal", "Goa", "Odisha", "Hyderabad"];

  return (
    <div style={{ padding: "2rem", background: "#f3e5f5", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem", color: "#4a148c" }}>Hotels in India</h1>

      {/* Filters */}
      <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginBottom: "2rem", flexWrap: "wrap" }}>
        <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} style={{ padding: "0.5rem", borderRadius: "8px" }}>
          {cities.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          style={{ padding: "0.5rem", borderRadius: "8px", width: "120px" }}
        />

        <input
          type="number"
          placeholder="Min Rating"
          value={minRating}
          onChange={(e) => setMinRating(e.target.value)}
          step="0.1"
          min="0"
          max="5"
          style={{ padding: "0.5rem", borderRadius: "8px", width: "120px" }}
        />
      </div>

      {/* Hotel Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredHotels.map((hotel) => (
          <div
            key={hotel.id}
            style={{
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
              background: "#fff",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <img
              src={hotel.image}
              alt={hotel.name}
              style={{ width: "100%", height: "180px", objectFit: "cover" }}
            />
            <div style={{ padding: "1rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <h2 style={{ margin: "0 0 0.5rem" }}>{hotel.name}</h2>
                <p style={{ margin: "0 0 0.5rem", color: "#555" }}>{hotel.location}</p>
                <p style={{ margin: 0, fontWeight: "bold", color: "#4a148c" }}>₹{hotel.price}/night</p>
                <div style={{ marginTop: "0.5rem", color: "#ffbf00" }}>
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} color={i < Math.round(hotel.rating) ? "#ffbf00" : "#ddd"} />
                  ))}
                  <span style={{ marginLeft: "5px", color: "#555" }}>{hotel.rating}</span>
                </div>
              </div>
              <button
                style={{
                  marginTop: "1rem",
                  padding: "10px",
                  background: "#4a148c",
                  color: "#fff",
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
      </div>
    </div>
  );
}

export default Hotels;
