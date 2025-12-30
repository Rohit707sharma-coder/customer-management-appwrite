import React from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./appwrite/components/sidebar";
import Dashboard from "./appwrite/pages/dashboard";
import Customers from "./appwrite/pages/customers";
import Tickets from "./appwrite/pages/tickets";
import LiveChat from "./appwrite/pages/livechat";

import bg from "./appwrite/assets/bg.png";

function App() {
  return (
    <div style={appWrapper(bg)}>
      <Sidebar />

      <main style={content}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/livechat" element={<LiveChat />} />
        </Routes>
      </main>
    </div>
  );
}

/* styles */
const appWrapper = (bg) => ({
  display: "flex",
  minHeight: "100vh",
  backgroundImage: `linear-gradient(
    rgba(2,6,23,0.92),
    rgba(2,6,23,0.92)
  ), url(${bg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed"
});

const content = {
  flex: 1,
  padding: 30
};

export default App;
