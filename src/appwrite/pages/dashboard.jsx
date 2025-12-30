import React from "react";

export default function Dashboard() {
  return (
    <div style={page}>
      <div style={header}>
        <h1>Dashboard</h1>
        <span>Admin Panel</span>
      </div>

      <div style={emptyState}>
        <h2>Welcome to FlowSync</h2>
        <p>
          Use the sidebar to manage customers, tickets, and live chat.
        </p>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  padding: 40,
  color: "#e5e7eb"
};

const header = {
  marginBottom: 30
};

const emptyState = {
  marginTop: 60,
  padding: 50,
  background: "#ffffff",
  borderRadius: 20,
  color: "#475569",
  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
  maxWidth: 600
};
