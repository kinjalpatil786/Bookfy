export default function BookingForm({ type }) {
  return (
    <div style={{
      maxWidth: "400px",
      margin: "50px auto",
      background: "#ede7f6",
      padding: "2rem",
      borderRadius: "12px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>{`Book Your ${type}`}</h2>
      <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input type="text" placeholder="From" style={inputStyle} />
        <input type="text" placeholder="To" style={inputStyle} />
        <input type="date" placeholder="Date" style={inputStyle} />
        <select style={inputStyle}>
          <option value="">Select Class / Type</option>
          <option value="economy">Economy</option>
          <option value="business">Business</option>
        </select>
        <button type="submit" style={buttonStyle}>Search {type}</button>
      </form>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #b19cd9",
  fontSize: "1rem"
};

const buttonStyle = {
  padding: "10px",
  background: "#b19cd9",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "1rem",
  cursor: "pointer",
  transition: "0.3s"
};
