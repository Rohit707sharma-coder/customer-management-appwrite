import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div style={sidebar}>
      <h2 style={logo}>FlowSync</h2>

      <NavItem to="/" label="Dashboard" />
      <NavItem to="/customers" label="Customers" />
      <NavItem to="/tickets" label="Tickets" />
      <NavItem to="/livechat" label="Live Chat" />
    </div>
  );
}

function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        ...link,
        background: isActive ? "#38bdf8" : "transparent",
        boxShadow: isActive
          ? "0 15px 40px rgba(56,189,248,0.45)"
          : "none",
      })}
    >
      {label}
    </NavLink>
  );
}

const sidebar = {
  width: 260,
  padding: 30,
  background: "linear-gradient(180deg,#020617,#020617)",
  color: "#fff",
  minHeight: "100vh",
};

const logo = {
  marginBottom: 40,
};

const link = {
  display: "block",
  padding: "14px 20px",
  borderRadius: 14,
  marginBottom: 14,
  transition: "all 0.3s ease",
};
