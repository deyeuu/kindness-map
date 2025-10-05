"use client";

export default function AddMessageButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        zIndex: 9999, // biar selalu di atas map
        background: "red",
        color: "white",
        borderRadius: "50%",
        padding: "15px 20px",
        fontSize: "24px",
        border: "none",
        cursor: "pointer",
      }}
    >
      +
    </button>
  );
}
