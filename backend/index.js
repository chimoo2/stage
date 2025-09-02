const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const app = express();
const fs = require('fs');
const path = require('path');
const { exec } = require("child_process");
const fetch = require("node-fetch"); 

app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Chaimanour@22",
  database: "sportzone"
});



app.get("/api/products", (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.post("/api/products", (req, res) => {
  const { name, price, category, description, imageUrl } = req.body;
  db.query(
    "INSERT INTO products (name, price, category, description, imageUrl) VALUES (?, ?, ?, ?, ?)",
    [name, price, category, description, imageUrl],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ id: result.insertId, name, price, category, description, imageUrl });
    }
  );
});

app.delete("/api/products/:id", (req, res) => {
  db.query(
    "DELETE FROM products WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true });
    }
  );
});



app.get("/api/cart/:user_id", (req, res) => {
  db.query(
    `SELECT cart.*, products.name, products.price, products.imageUrl
     FROM cart
     JOIN products ON cart.product_id = products.id
     WHERE cart.user_id = ?`,
    [req.params.user_id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});

app.post("/api/cart", (req, res) => {
  const { user_id, product_id, quantity } = req.body;
  db.query(
    "SELECT * FROM cart WHERE user_id = ? AND product_id = ?",
    [user_id, product_id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      if (results.length > 0) {
        db.query(
          "UPDATE cart SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?",
          [quantity, user_id, product_id],
          (err2) => {
            if (err2) return res.status(500).json({ error: err2 });
            res.json({ updated: true });
          }
        );
      } else {
        db.query(
          "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)",
          [user_id, product_id, quantity],
          (err3, result) => {
            if (err3) return res.status(500).json({ error: err3 });
            res.json({ id: result.insertId, user_id, product_id, quantity });
          }
        );
      }
    }
  );
});

app.put("/api/cart/:id", (req, res) => {
  const { quantity } = req.body;
  db.query(
    "UPDATE cart SET quantity = ? WHERE id = ?",
    [quantity, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true });
    }
  );
});

app.delete("/api/cart/:id", (req, res) => {
  db.query(
    "DELETE FROM cart WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true });
    }
  );
});

app.delete("/api/cart/user/:user_id", (req, res) => {
  db.query(
    "DELETE FROM cart WHERE user_id = ?",
    [req.params.user_id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true });
    }
  );
});



app.get("/api/users", (req, res) => {
  db.query("SELECT id, email, role FROM users", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.delete("/api/users/:id", (req, res) => {
  db.query(
    "DELETE FROM users WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true });
    }
  );
});



app.get("/api/orders", (req, res) => {
  db.query(
    `SELECT orders.id, orders.user_id, users.email as user_email, orders.date, orders.total, orders.status, orders.address
     FROM orders
     JOIN users ON orders.user_id = users.id`,
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});



app.post("/api/checkout", (req, res) => {
  const { user_id, address, status, items } = req.body;
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  db.query(
    "INSERT INTO orders (user_id, total, status, address) VALUES (?, ?, ?, ?)",
    [user_id, total, status || "en attente", address],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      const orderId = result.insertId;

      const orderItems = items.map(item => [orderId, item.product_id, item.quantity, item.price]);
      if (orderItems.length === 0) {
        return res.status(400).json({ error: "Aucun produit dans la commande." });
      }
      db.query(
        "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ?",
        [orderItems],
        (err2) => {
          if (err2) return res.status(500).json({ error: err2 });

          db.query(
            "DELETE FROM cart WHERE user_id = ?",
            [user_id],
            (err3) => {
              if (err3) return res.status(500).json({ error: err3 });
              res.json({ success: true, order_id: orderId });
            }
          );
        }
      );
    }
  );
});



app.get("/api/admin-stats", (req, res) => {
  const stats = {};
  db.query("SELECT COUNT(*) as users FROM users", (err, usersRes) => {
    if (err) return res.status(500).json({ error: err });
    stats.users = usersRes[0].users;
    db.query("SELECT COUNT(*) as products FROM products", (err2, prodRes) => {
      if (err2) return res.status(500).json({ error: err2 });
      stats.products = prodRes[0].products;
      db.query("SELECT COUNT(*) as orders FROM orders", (err3, orderRes) => {
        if (err3) return res.status(500).json({ error: err3 });
        stats.orders = orderRes[0].orders;
        db.query("SELECT IFNULL(SUM(total),0) as sales FROM orders", (err4, salesRes) => {
          if (err4) return res.status(500).json({ error: err4 });
          stats.sales = salesRes[0].sales;
          res.json(stats);
        });
      });
    });
  });
});



app.post("/api/signup", (req, res) => {
  const { email, password } = req.body;
  bcrypt.hash(password, 10, (err, hash) => {
    if (err) return res.status(500).json({ error: err });
    db.query(
      "INSERT INTO users (email, password) VALUES (?, ?)",
      [email, hash],
      (err2, result) => {
        if (err2) return res.status(500).json({ error: err2 });
        res.json({ success: true });
      }
    );
  });
});

app.post("/api/signin", (req, res) => {
  const { email, password } = req.body;
  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      if (results.length === 0) return res.status(401).json({ error: "Utilisateur non trouvé" });
      bcrypt.compare(password, results[0].password, (err2, isMatch) => {
        if (err2) return res.status(500).json({ error: err2 });
        if (!isMatch) return res.status(401).json({ error: "Mot de passe incorrect" });
        res.json({ success: true, user: { id: results[0].id, email: results[0].email, role: results[0].role } });
      });
    }
  );
});



app.post("/api/product-view", (req, res) => {
  const { user_id, product_id } = req.body;
  db.query(
    "INSERT INTO product_views (user_id, product_id) VALUES (?, ?)",
    [user_id, product_id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true });
    }
  );
});



app.delete("/api/cart/clear/:userId", (req, res) => {
  const userId = req.params.userId;
  db.query("DELETE FROM cart WHERE user_id = ?", [userId], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ success: true });
  });
});


app.get("/api/ai-recommendations/:user_id", (req, res) => {
  const userId = req.params.user_id;
  exec(`python ../python/reco.py ${userId}`, (error, stdout, stderr) => {
    if (error) return res.status(500).json({ error: stderr || error.message });
    try {
      const lines = stdout.trim().split('\n');
      const lastLine = lines[lines.length - 1];
      const recos = JSON.parse(lastLine);
      res.json(recos);
    } catch (e) {
      res.status(500).json({ error: "Erreur parsing reco.py: " + e.message });
    }
  });
});



app.post("/api/assistant", async (req, res) => {
  try {
    const flaskRes = await fetch("http://localhost:5001/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    const data = await flaskRes.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ reply: "Erreur assistant Python : " + e.message });
  }
});

app.listen(5000, () => console.log("Backend running on port 5000"));