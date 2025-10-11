import { useState } from "react";
import { useEffect } from "react";
import Header from "./components/Header";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact.jsx";
import Account from "./pages/Account.jsx";
import { SearchProvider } from "./context/SearchContext";
import { WishlistProvider } from "./context/WishlistContext";
import Wishlist from "./pages/Wishlist";
import ViewProduct from "./pages/ViewProduct";
import CartPage from "./pages/CartPage"; // ✅ add your Cart page
import { CartProvider, useCart } from "./context/CartContext"; // ✅ import useCart for toast
import Checkout from "./pages/Checkout";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { OrderProvider } from "./context/OrderContext";
import OrderHistory from "./pages/OrderHistory";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";

function LayoutRoutes() {
  // ✅ show toast message here from CartContext
  const { message } = useCart();

  return (
    <>
      <Header />

      {/* ✅ Toast message */}
      {message && (
        <div style={toastStyle}>
          {message}
        </div>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/account" element={<Account />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/product/:id" element={<ViewProduct />} />
        <Route path="/cart" element={<CartPage />} /> {/* ✅ new Cart page */}
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
        <ToastContainer position="top-center" />
      <Footer />
    </>
  );
}

const toastStyle = {
  position: "fixed",
  top: 18,
  right: 18,
  background: "#28a745",
  color: "white",
  padding: "8px 14px",
  borderRadius: 8,
  boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
  zIndex: 9999,
};

export default function App() {
  return (
    <SearchProvider>
       <OrderProvider>
      <CartProvider>
        <WishlistProvider>
          <BrowserRouter>
            <LayoutRoutes />
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
      </OrderProvider>
    </SearchProvider>
  );
}
