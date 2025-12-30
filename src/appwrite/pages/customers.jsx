import React, { useEffect, useState } from "react";
import { databases, ID } from "../config";

const DATABASE_ID = "69512d43003bc9ab511a";
const COLLECTION_ID = "customers";

export default function Customers() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await databases.listDocuments(
        DATABASE_ID,
        COLLECTION_ID
      );
      setCustomers(res.documents);
    } catch (err) {
      console.error("Fetch failed", err);
    }
  };

  const addCustomer = async () => {
    if (!name || !email) {
      alert("Name and Email required");
      return;
    }

    setLoading(true);

    try {
      await databases.createDocument(
        DATABASE_ID,
        COLLECTION_ID,
        ID.unique(),
        {
          Name: name,
          Email: email,
          Company: company || ""
        }
      );

      setName("");
      setEmail("");
      setCompany("");
      fetchCustomers();
    } catch (err) {
      console.error("Create failed", err);
      alert("Create failed – check permissions & CORS");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={page}>
      <h1 style={title}>Customers</h1>
      <p style={subtitle}>Admin Panel</p>

      <div style={card}>
        <h3>Add Customer</h3>

        <input
          style={input}
          placeholder="Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={input}
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={input}
          placeholder="Company (optional)"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <button style={button} onClick={addCustomer} disabled={loading}>
          {loading ? "Adding..." : "Add Customer"}
        </button>
      </div>

      <div style={list}>
        {customers.length === 0 ? (
          <p>No customers found</p>
        ) : (
          customers.map((c) => (
            <div key={c.$id} style={row}>
              <b>{c.Name}</b> — {c.Email}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* STYLES */
const page = {
  padding: 40,
  color: "#fff"
};

const title = {
  fontSize: 36
};

const subtitle = {
  opacity: 0.7,
  marginBottom: 30
};

const card = {
  background: "#fff",
  color: "#000",
  padding: 30,
  borderRadius: 20,
  width: 420,
  boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
};

const input = {
  width: "100%",
  padding: 12,
  marginTop: 12,
  borderRadius: 10,
  border: "1px solid #ddd"
};

const button = {
  width: "100%",
  padding: 14,
  marginTop: 20,
  borderRadius: 12,
  background: "#38bdf8",
  color: "#000",
  fontWeight: "bold",
  border: "none",
  cursor: "pointer"
};

const list = {
  marginTop: 40
};

const row = {
  background: "#fff",
  color: "#000",
  padding: 14,
  borderRadius: 10,
  marginBottom: 10
};
