import React from "react";
import emptyImg from "../assets/empty-tickets.png";

export default function Tickets() {
  const tickets = [];

  return (
    <div style={{ padding: 40 }}>
      <h2>Tickets</h2>

      {tickets.length === 0 && (
        <div style={empty}>
          <img src={emptyImg} style={img} />
          <h3>No tickets found</h3>
          <p>Support tickets will appear here.</p>
        </div>
      )}
    </div>
  );
}

const empty = {
  marginTop: 50,
  padding: 50,
  background: "#ffffff",
  borderRadius: 30,
  textAlign: "center",
  boxShadow: "0 30px 60px rgba(0,0,0,0.12)",
};

const img = {
  width: 220,
  marginBottom: 20,
};
