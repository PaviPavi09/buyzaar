import React, { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const raw = localStorage.getItem("wishlist");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  // helper: compare IDs as strings to avoid type mismatch bugs
  const isInWishlist = (id) => wishlist.some((p) => String(p?.id) === String(id));

  const toggleWishlist = (product) => {
  if (!product || product.id === undefined) return;

  setWishlist((prev) => {
    const exists = prev.some((p) => String(p.id) === String(product.id));
    if (exists) {
      return prev.filter((p) => String(p.id) !== String(product.id));
    } else {
      // ✅ store the full product object, so all fields (oldprice, discount, offer, rating) come with it
      return [...prev, product];
    }
  });
};


  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
