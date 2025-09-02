import { useState } from "react";

function AssistantChat() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Bonjour ! Décris-moi tes objectifs ou contraintes sport/nutrition." }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: "user", text: input }]);
    setInput("");
   
    const res = await fetch("http://localhost:5000/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });
    const data = await res.json();
    setMessages(msgs => [...msgs, { from: "bot", text: data.reply }]);
  };

  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24, width: 340, background: "#fff",
      borderRadius: 18, boxShadow: "0 4px 24px #0002", zIndex: 9999, padding: 16
    }}>
      <div style={{ maxHeight: 260, overflowY: "auto", marginBottom: 8 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ textAlign: m.from === "bot" ? "left" : "right", margin: "8px 0" }}>
            <span style={{
              background: m.from === "bot" ? "#f7f7fa" : "#d23f57",
              color: m.from === "bot" ? "#222" : "#fff",
              borderRadius: 12, padding: "7px 14px", display: "inline-block"
            }}>{m.text}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder="Écris ici…"
          style={{ flex: 1, borderRadius: 8, border: "1px solid #ddd", padding: 8 }}
        />
        <button onClick={sendMessage} style={{
          background: "#d23f57", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px"
        }}>Envoyer</button>
      </div>
    </div>
  );
}

export default AssistantChat;