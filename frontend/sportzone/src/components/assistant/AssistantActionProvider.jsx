import React from "react";

class ActionProvider {
  constructor(createChatBotMessage, setStateFunc, { products = [], handleOpenModal } = {}) {
    this.createChatBotMessage = createChatBotMessage;
    this.setState = setStateFunc;
    this.products = products;
    this.handleOpenModal = handleOpenModal;
  }

  
  handleQuickQuestion = (question) => {
    
    const clientMessage = this.createChatBotMessage(question, { withAvatar: false, isUser: true });
    this.setState(prev => ({
      ...prev,
      messages: [...prev.messages, clientMessage],
    }));
  
    this.handleUserMessage(question);
  };

  async handleUserMessage(message) {
    
    const res = await fetch("http://localhost:5000/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    const data = await res.json();

   
    let botMessage;
    if (data.products && data.products.length > 0) {
      botMessage = this.createChatBotMessage(
        <div>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>{data.intro}</div>
          <div style={{ marginTop: 8 }}>
            {data.products.map(p => (
              <div key={p.id} style={{ marginBottom: 16, border: "1px solid #eee", borderRadius: 8, padding: 8 }}>
                <strong>{p.name}</strong>
                <div>Prix : {p.price} €</div>
                <div>Catégorie : {p.category}</div>
                {p.brand && <div>Marque : {p.brand}</div>}
                {p.imageUrl && (
                  <img src={p.imageUrl} alt={p.name} style={{ width: 80, margin: "6px 0" }} />
                )}
                {p.description && <div style={{ fontSize: 13, color: "#555" }}>{p.description}</div>}
                <button
                  style={{
                    marginTop: 6,
                    background: "#ffd600",
                    color: "#d23f57",
                    border: "none",
                    borderRadius: 8,
                    padding: "6px 12px",
                    cursor: "pointer",
                    fontWeight: 700
                  }}
                  onClick={() => window.location.href = `/shop?product=${encodeURIComponent(p.imageUrl.split('/').pop())}`}
                >
                View product
                </button>
              </div>
            ))}
          </div>
        </div>
      );
    } else {
      botMessage = this.createChatBotMessage(data.intro || data.reply);
    }

    this.setState(prev => ({
      ...prev,
      messages: [...prev.messages, botMessage],
    }));
  }
}

export default ActionProvider;