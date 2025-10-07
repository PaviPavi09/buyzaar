// src/context/CartContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  
  const [cartItems, setCartItems] = useState(() => {
    try {
      const raw = localStorage.getItem("cart");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    } catch {}
  }, [cartItems]);

  const addToCart = (product, qty = 1) => {
    const id = String(product.id ?? product._id);
    setCartItems((prev) => {
      const exists = prev.find((p) => String(p.id) === id);
      if (exists) {
        return prev.map((p) =>
          String(p.id) === id ? { ...p, quantity: (p.quantity || 1) + qty } : p
        );
      }
      return [...prev, { ...product, id, quantity: qty }];
    });
  };

  const removeFromCart = (id) =>
    setCartItems((prev) => prev.filter((p) => String(p.id) !== String(id)));

  const updateQuantity = (id, quantity) =>
    setCartItems((prev) =>
      prev.map((p) => (String(p.id) === String(id) ? { ...p, quantity } : p))
    );

  const clearCart = () => setCartItems([]);

  // buyNow: replace cart with single product, then navigate to checkout
  const buyNow = (product, navigate) => {
    const id = String(product.id ?? product._id);
    setCartItems([{ ...product, id, quantity: 1 }]);
    // short delay to ensure storage update, then navigate
    setTimeout(() => {
      navigate("/checkout");
    }, 80);
  };

  const totalItems = cartItems.reduce((s, it) => s + (it.quantity || 0), 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        buyNow,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
