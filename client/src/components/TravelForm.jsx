import { useState } from "react";
import Modal from "./Modal.jsx";

export default function TravelForm({ type }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [travelClass, setTravelClass] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  return (
    <>
      <div style={formStyle}>
        <h2>Book Your {type}</h2>
        <form style={formInnerStyle} onSubmit={handleSubmit}>
          <input type="text" placeholder="From" value={from} onChange={(e)=>setFrom(e.target.value)} style={inputStyle} required />
          <input type="text" placeholder="To" value={to} onChange={(e)=>setTo(e.target.value)} style={inputStyle} required />
          <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} style={inputStyle} required />
          <select value={travelClass} onChange={(e)=>setTravelClass(e.target.value)} style={inputStyle} required>
            <option value="">Select Class / Type</option>
            <option value="Economy">Economy</option>
            <option value="Business">Business</option>
          </select>
          <input type="number" min="1" max="10" value={passengers} onChange={(e)=>setPassengers(e.target.value)} placeholder="Number of Passengers" style={inputStyle} required />
          <button type="submit" style={buttonStyle}>Search {type}</button>
        </form>
      </div>

      <Modal show={showModal} onClose={()=>setShowModal(false)} title="Booking Summary">
        <p><strong>Type:</strong> {type}</p>
        <p><strong>From:</strong> {from}</p>
        <p><strong>To:</strong> {to}</p>
        <p><strong>Date:</strong> {date}</p>
        <p><strong>Class/Type:</strong> {travelClass}</p>
        <p><strong>Passengers:</strong> {passengers}</p>
      </Modal>
    </>
  );
}

const formStyle = {
  maxWidth: "400px",
  margin: "50px auto",
  background: "#ede7f6",
  padding: "2rem",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
};

const formInnerStyle = { display: "flex", flexDirection: "column", gap: "1rem" };
const inputStyle = { padding: "10px", borderRadius: "8px", border: "1px solid #b19cd9", fontSize: "1rem" };
const buttonStyle = { padding: "10px", background: "#b19cd9", color: "white", border: "none", borderRadius: "8px", fontSize: "1rem", cursor: "pointer", transition: "0.3s" };
