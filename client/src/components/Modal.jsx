export default function Modal({ show, onClose, title, children }) {
  if (!show) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2>{title}</h2>
        <div>{children}</div>
        <button style={buttonStyle} onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalStyle = {
  background: "#ede7f6",
  padding: "2rem",
  borderRadius: "12px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  minWidth: "300px",
  maxWidth: "90%",
  textAlign: "center"
};

const buttonStyle = {
  marginTop: "1rem",
  padding: "10px 20px",
  background: "#b19cd9",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "0.3s"
};
