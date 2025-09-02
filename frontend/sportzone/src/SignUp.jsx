import React, { useState } from "react";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [msgColor, setMsgColor] = useState("#d23f57");

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
      .then(res => res.json())
      .then(data => {
        setMsg(data.success ? "Inscription réussie !" : data.error);
        setMsgColor(data.success ? "#388e3c" : "#d23f57");
      });
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)"
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          padding: "32px 28px",
          borderRadius: 16,
          boxShadow: "0 4px 24px #d23f5733",
          minWidth: 320,
          display: "flex",
          flexDirection: "column",
          gap: 18
        }}
      >
        <h2 style={{ textAlign: "center", color: "#d23f57", marginBottom: 8 }}>Create an account</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{
            padding: "12px",
            borderRadius: 8,
            border: "1px solid #eee",
            fontSize: "1rem"
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{
            padding: "12px",
            borderRadius: 8,
            border: "1px solid #eee",
            fontSize: "1rem"
          }}
        />
        <button
          type="submit"
          style={{
            background: "linear-gradient(90deg, #D23F57 60%, #FFD600 100%)",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "12px",
            fontWeight: "bold",
            fontSize: "1.1rem",
            cursor: "pointer",
            marginTop: 8
          }}
        >
          Sign Up
        </button>
        <div style={{ textAlign: "center", color: msgColor }}>{msg}</div>
      </form>
    </div>
  );
}