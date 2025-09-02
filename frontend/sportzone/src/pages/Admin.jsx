import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header1 from "../components/header/Header1";
import Header3 from "../components/header/Header3";
import Header2 from "../components/header/Header2";

const cardStyle = {
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 4px 24px #d23f5733",
  padding: 32,
  marginBottom: 32,
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  background: "#fafbfc",
  borderRadius: 12,
  overflow: "hidden",
  boxShadow: "0 2px 12px #eee",
};

const thStyle = {
  background: "#ffe6ea",
  color: "#d23f57",
  fontWeight: 700,
  padding: "12px 8px",
  fontSize: "1rem",
  borderBottom: "2px solid #ffd600",
};

const tdStyle = {
  padding: "10px 8px",
  borderBottom: "1px solid #f0f0f0",
  fontSize: "0.98rem",
  textAlign: "center",
};

const btnStyle = {
  border: "none",
  borderRadius: 6,
  padding: "6px 16px",
  fontWeight: "bold",
  cursor: "pointer",
  margin: "0 2px",
  fontSize: "0.97rem",
  transition: "background 0.2s",
};

export default function Admin() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({});
  const [newproduct, setnewproduct] = useState({ name: "", price: "", category: "", description: "", imageUrl: "" });

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/signin");
    }
  }, [user, navigate]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));

    fetch("http://localhost:5000/api/users")
      .then(res => res.json())
      .then(data => setUsers(data));

    fetch("http://localhost:5000/api/orders")
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        if (data.length > 0) console.log("Commande reçue :", data[0]);
      });

    fetch("http://localhost:5000/api/admin-stats")
      .then(res => res.json())
      .then(data => setStats(data));
  }, []);

  const handleAddProduct = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newproduct),
    })
      .then(res => res.json())
      .then(prod => {
        setProducts([...products, prod]);
        setnewproduct({ name: "", price: "", category: "", description: "", imageUrl: "" });
      });
  };

  const handleDeleteProduct = (id) => {
    fetch(`http://localhost:5000/api/products/${id}`, { method: "DELETE" })
      .then(() => setProducts(products.filter(p => p.id !== id)));
  };

  const handleDeleteUser = (id) => {
    fetch(`http://localhost:5000/api/users/${id}`, { method: "DELETE" })
      .then(() => setUsers(users.filter(u => u.id !== id)));
  };

  return (
    <>
    <Header1/>
    <Header2 />
    <Header3/>
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f5f7fa 0%, #e6e9f0 100%)",
      padding: "40px 0"
    }}>
      <div style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "0 16px"
      }}>
        <div style={{ ...cardStyle, marginBottom: 36, textAlign: "center" }}>
          <h2 style={{ color: "#d23f57", fontWeight: 800, fontSize: "2.1rem", marginBottom: 8 }}>Interface d'administration</h2>
          <p style={{ color: "#888", fontSize: "1.1rem" }}>Bienvenue, administrateur !</p>
        </div>

        
        <div style={{
          ...cardStyle,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 24,
          flexWrap: "wrap"
        }}>
          <div style={{ flex: 1, minWidth: 180 }}>
            <h3 style={{ color: "#d23f57", marginBottom: 12 }}>Statistiques</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span>👤 Utilisateurs : <b>{stats.users || 0}</b></span>
              <span>📦 Produits : <b>{stats.products || 0}</b></span>
              <span>🛒 Commandes : <b>{stats.orders || 0}</b></span>
              <span>💶 Chiffre d'affaires : <b>{stats.sales || 0} €</b></span>
            </div>
          </div>
        </div>

        
        <div style={cardStyle}>
          <h3 style={{ color: "#d23f57", marginBottom: 16 }}>Liste des utilisateurs</h3>
          <div style={{ overflowX: "auto" }}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>ID</th>
                  <th style={thStyle}>Email</th>
                  <th style={thStyle}>Rôle</th>
                  <th style={thStyle}>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td style={tdStyle}>{u.id}</td>
                    <td style={tdStyle}>{u.email}</td>
                    <td style={tdStyle}>{u.role}</td>
                    <td style={tdStyle}>
                      <button
                        style={{
                          ...btnStyle,
                          background: "#d23f57",
                          color: "#fff",
                          opacity: u.role === "admin" ? 0.5 : 1
                        }}
                        onClick={() => handleDeleteUser(u.id)}
                        disabled={u.role === "admin"}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        
        <div style={cardStyle}>
          <h3 style={{ color: "#d23f57", marginBottom: 16 }}>Gestion des produits</h3>
          <form onSubmit={handleAddProduct} style={{ marginBottom: 20, display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input placeholder="Nom" value={newproduct.name} onChange={e => setnewproduct({ ...newproduct, name: e.target.value })} required style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #eee" }} />
            <input placeholder="Prix" type="number" value={newproduct.price} onChange={e => setnewproduct({ ...newproduct, price: e.target.value })} required style={{ flex: 1, minWidth: 80, padding: 8, borderRadius: 6, border: "1px solid #eee" }} />
            <input placeholder="Catégorie" value={newproduct.category} onChange={e => setnewproduct({ ...newproduct, category: e.target.value })} required style={{ flex: 1, minWidth: 100, padding: 8, borderRadius: 6, border: "1px solid #eee" }} />
            <input placeholder="Description" value={newproduct.description} onChange={e => setnewproduct({ ...newproduct, description: e.target.value })} style={{ flex: 2, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #eee" }} />
            <input placeholder="Image URL" value={newproduct.imageUrl} onChange={e => setnewproduct({ ...newproduct, imageUrl: e.target.value })} style={{ flex: 2, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #eee" }} />
            <button type="submit" style={{ ...btnStyle, background: "linear-gradient(90deg, #388e3c 60%, #ffd600 100%)", color: "#fff" }}>Ajouter</button>
          </form>
          <div style={{ overflowX: "auto" }}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>ID</th>
                  <th style={thStyle}>Nom</th>
                  <th style={thStyle}>Prix</th>
                  <th style={thStyle}>Catégorie</th>
                  <th style={thStyle}>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map(prod => (
                  <tr key={prod.id}>
                    <td style={tdStyle}>{prod.id}</td>
                    <td style={tdStyle}>{prod.name}</td>
                    <td style={tdStyle}>{prod.price} €</td>
                    <td style={tdStyle}>{prod.category}</td>
                    <td style={tdStyle}>
                      <button
                        style={{ ...btnStyle, background: "#d23f57", color: "#fff" }}
                        onClick={() => handleDeleteProduct(prod.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

       
        <div style={cardStyle}>
          <h3 style={{ color: "#d23f57", marginBottom: 16 }}>Liste des commandes</h3>
          <div style={{ overflowX: "auto" }}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>ID</th>
                  <th style={thStyle}>Utilisateur</th>
                  <th style={thStyle}>Date</th>
                  <th style={thStyle}>Montant</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id}>
                    <td style={tdStyle}>{o.id}</td>
                    <td style={tdStyle}>{o.user_email}</td>
                    <td style={tdStyle}>{o.date}</td>
                    <td style={tdStyle}>{o.total} €</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

       
        <div style={cardStyle}>
          <h3 style={{ color: "#d23f57", marginBottom: 16 }}>Commandes par utilisateur</h3>
          {users.map(user => {
            
            const userOrders = orders.filter(o => String(o.user_id) === String(user.id));
            if (userOrders.length === 0) return null;
            return (
              <div key={user.id} style={{ marginBottom: 32 }}>
                <h4 style={{ color: "#388e3c", marginBottom: 8 }}>
                  {user.email} ({userOrders.length} commande{userOrders.length > 1 ? "s" : ""})
                </h4>
                <div style={{ overflowX: "auto" }}>
                  <table style={tableStyle}>
                    <thead>
                      <tr>
                        <th style={thStyle}>Order ID</th>
                        <th style={thStyle}>Date</th>
                        <th style={thStyle}>Total</th>
                        <th style={thStyle}>Status</th>
                        <th style={thStyle}>Address</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userOrders.map(order => (
                        <tr key={order.id}>
                          <td style={tdStyle}>{order.id}</td>
                          <td style={tdStyle}>{order.date}</td>
                          <td style={tdStyle}>{order.total} €</td>
                          <td style={tdStyle}>{order.status}</td>
                          <td style={tdStyle}>{order.address}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
    </>
  );
}