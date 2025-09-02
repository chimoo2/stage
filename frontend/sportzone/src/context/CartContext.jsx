import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")));

 
  useEffect(() => {
    function handleStorage() {
      setUser(JSON.parse(localStorage.getItem("user")));
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  
  useEffect(() => {
    if (user && user.id) {
      setLoading(true);
      fetch(`http://localhost:5000/api/cart/${user.id}`)
        .then(res => res.json())
        .then(data => setCart(data))
        .finally(() => setLoading(false));
    } else {
      setCart([]);
    }
  }, [user && user.id]);


  function addItem(product, quantity = 1) {
    if (!user || !user.id) return;
    console.log("Cart avant ajout:", cart);
    const payload = {
      user_id: user.id,
      product_id: product.id,
      quantity
    };
    setLoading(true);
    fetch("http://localhost:5000/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
    .then(() => {
      fetch(`http://localhost:5000/api/cart/${user.id}`)
        .then(res => res.json())
        .then(data => setCart(data))
        .finally(() => setLoading(false));
    });
  }

 
  function deleteFromCart(cartId) {
    if (!user || !user.id) return;
    setLoading(true);
    fetch(`http://localhost:5000/api/cart/${cartId}`, {
      method: "DELETE",
    })
      .then(() => {
        fetch(`http://localhost:5000/api/cart/${user.id}`)
          .then(res => res.json())
          .then(data => setCart(data))
          .finally(() => setLoading(false));
      });
  }

  
  function clearCart() {
    if (!user || !user.id) return;
    setLoading(true);
    fetch(`http://localhost:5000/api/cart/clear/${user.id}`, { method: "DELETE" })
      .then(() => setCart([]))
      .finally(() => setLoading(false));
  }

 
  function updateQuantity(cartId, quantity) {
    if (!user || !user.id) return;
    setLoading(true);
    fetch(`http://localhost:5000/api/cart/${cartId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity })
    })
      .then(() => {
        fetch(`http://localhost:5000/api/cart/${user.id}`)
          .then(res => res.json())
          .then(data => setCart(data))
          .finally(() => setLoading(false));
      });
  }

 
  const totalQuantity = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);

  return (
    <CartContext.Provider value={{
      cart,
      addItem,
      deleteFromCart,
      clearCart,
      updateQuantity,
      totalQuantity,
      loading,
      user,
      setUser 
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}