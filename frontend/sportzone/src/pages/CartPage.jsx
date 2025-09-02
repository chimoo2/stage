import React from "react";
import Header1 from "../components/header/Header1";
import Footer from "../components/Footer/Fouter";
import { useCart } from "../context/CartContext";
import Header2 from "../components/header/Header2";
import Header3 from "../components/header/Header3";

const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useCart();

  const products = cart;
  const total = products.reduce((sum, p) => sum + (p.price || 0) * (p.quantity || 0), 0);

  const user = JSON.parse(localStorage.getItem("user"));

  const handleCheckout = () => {
    if (!user) {
      alert("Vous devez être connecté pour commander");
      return;
    }
    if (products.length === 0) {
      alert("Your shopping cart is empty");
      return;
    }

    
    const address = "2 rue de bizerte";
    const status = "payée";
    const items = products.map(item => ({
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.price
    }));

    fetch("http://localhost:5000/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: user.id, address, status, items })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert("Order validated!");
          window.location.reload(); 
        } else {
          alert("Error during checkout.");
        }
      })
      .catch(() => alert("Error during checkout."));
  };

  return (
    <>
      <Header1 />
      <Header2/>
      <Header3/>
      <div
        style={{
          maxWidth: 800,
          margin: "40px auto",
          background: "linear-gradient(135deg, #fff 80%, #ffe6ea 100%)",
          borderRadius: 18,
          boxShadow: "0 6px 32px #eee",
          padding: 40,
          position: "relative",
        }}
      >
        <h2 style={{
          color: "#d23f57",
          fontWeight: 700,
          fontSize: "2rem",
          letterSpacing: 1,
          marginBottom: 28,
          textAlign: "center"
        }}>My Cart</h2>
        {products.length === 0 ? (
          <div style={{ textAlign: "center", color: "#888", fontSize: "1.1rem", padding: "40px 0" }}>
            <p>Your shopping cart is empty.</p>
          </div>
        ) : (
          <>
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 32 }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #ffd600", background: "#fafafa" }}>
                  <th style={{ textAlign: "left", padding: "12px 0", fontSize: "1.1rem", color: "#d23f57" }}>Product</th>
                  <th style={{ color: "#d23f57" }}>Price</th>
                  <th style={{ color: "#d23f57" }}>Quantity</th>
                  <th style={{ color: "#d23f57" }}>Total</th>
                  <th style={{ color: "#d23f57" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod) => (
                  <tr key={prod.product_id}>
                    <td style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 0" }}>
                      <img src={prod.imageUrl} alt={prod.name} style={{ width: 60, height: 60, objectFit: "contain", borderRadius: 10, background: "#fafafa", boxShadow: "0 2px 8px #eee" }} />
                      <span style={{ fontWeight: 500 }}>{prod.name}</span>
                    </td>
                    <td style={{ textAlign: "center", fontWeight: 500 }}>{prod.price} €</td>
                    <td style={{ textAlign: "center", fontWeight: 500 }}>{prod.quantity}</td>
                    <td style={{ textAlign: "center", fontWeight: "bold", color: "#d23f57" }}>
                      {(prod.price * prod.quantity).toFixed(2)} €
                    </td>
                    <td style={{ textAlign: "center" }}>
                      <button
                        style={{
                          background: "#d23f57",
                          color: "#fff",
                          border: "none",
                          borderRadius: "6px",
                          padding: "6px 14px",
                          cursor: "pointer",
                          fontWeight: "bold"
                        }}
                        onClick={() => removeFromCart(prod.id)}
                      >
                        delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={4} style={{ textAlign: "right", fontWeight: "bold", fontSize: "1.1rem", paddingTop: 18, color: "#222" }}>Total :</td>
                  <td style={{ textAlign: "center", fontWeight: "bold", fontSize: "1.2rem", paddingTop: 18, color: "#d23f57" }}>{total.toFixed(2)} €</td>
                </tr>
              </tfoot>
            </table>
            <div style={{ textAlign: "center" }}>
              <button
                style={{
                  padding: "14px 38px",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  borderRadius: "28px",
                  background: "linear-gradient(90deg, #D23F57 60%, #FFD600 100%)",
                  color: "#fff",
                  border: "none",
                  boxShadow: "0 2px 12px rgba(210,63,87,0.10)",
                  cursor: "pointer",
                  transition: "background 0.2s, color 0.2s",
                  marginTop: 10,
                  marginBottom: 8,
                }}
                onClick={handleCheckout}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  );
};

export default CartPage;