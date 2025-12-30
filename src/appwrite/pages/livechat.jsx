import React from "react";
import emptyImg from "../assets/empty-chat.png";

export default function LiveChat() {
  const chats = [];

  return (
    <div style={{ padding: 40 }}>
      <h2>Live Chat</h2>

      {chats.length === 0 && (
        <div style={empty}>
          <img src={emptyImg} style={img} />
          <h3>No active chats</h3>
          <p>Live conversations will show up here.</p>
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
