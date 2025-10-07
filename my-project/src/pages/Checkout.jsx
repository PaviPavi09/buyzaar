// src/pages/Checkout.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import { useOrders } from "../context/OrderContext";

export default function Checkout() {
  
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const [processing, setProcessing] = useState(false);
  const [paid, setPaid] = useState(false);
  const total = cartItems.reduce((s, it) => s + (it.price || 0) * (it.quantity || 1), 0);
  // const user = JSON.parse(localStorage.getItem("currentUser"));                                                    
  // before creating order
const user = JSON.parse(localStorage.getItem("currentUser") || "null");

  const handlePayment = (e) => {
    e?.preventDefault?.();
    if (!cartItems.length) {
      toast.error("Your cart is empty.");
      return;
    }

    // simple front-end validation (mock)
    setProcessing(true);
    setTimeout(() => {
      // create a simple order object and save to localStorage
      const order = {
  id: "ORD" + Date.now(),
  items: cartItems,
  total,
  createdAt: new Date().toISOString(),
  date: new Date().toISOString(),     // readable date field
  userId: user?.id || null,
  userName: user?.name || user?.email || "Guest",
  status: "pending",
};

      const existing = JSON.parse(localStorage.getItem("orders") || "[]");
      existing.unshift(order);
      localStorage.setItem("orders", JSON.stringify(existing));

      // clear cart and show success
      clearCart();
      setProcessing(false);
      setPaid(true);
      toast.success(`Payment successful — Order ID ${order.id}`);
    }, 1400); // simulate network/payment delay
  };

  if (paid) {
    return (
      <div style={{ maxWidth: 700, margin: "40px auto", textAlign: "center" }}>
        <h2>Payment Successful</h2>
        <p>Your order has been placed. Check <strong>Order History</strong> for details.</p>
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          Continue Shopping
        </button><br />
        <button className="btn btn-primary m-3" onClick={() => navigate("/orders")}>
  View Order History
</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: "30px auto", display: "grid", gridTemplateColumns: "1fr 350px", gap: 24 }}>
      {/* LEFT: Items + payment form */}
      <div style={{ background: "#fff", padding: 20, borderRadius: 10, boxShadow: "0 6px 18px rgba(0,0,0,0.06)" }}>
        <h3>Order Summary</h3>
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cartItems.map((it) => (
            <div key={it.id} style={{ display: "flex", gap: 12, margin: "14px 0", alignItems: "center" }}>
              <img src={it.image} alt={it.name} style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 8 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{it.name}</div>
                <div style={{ color: "#666" }}>
                  Qty: {it.quantity} &nbsp; • &nbsp; ₹{it.price} each
                </div>
              </div>
              <div style={{ fontWeight: 700 }}>₹{(it.price * it.quantity).toFixed(0)}</div>
            </div>
          ))
        )}

        <hr />

        <form onSubmit={handlePayment}>
          <h4>Payment details (Mock)</h4>
          <input className="form-control mb-2" placeholder="Card number" required />
          <div style={{ display: "flex", gap: 8 }}>
            <input className="form-control mb-2" placeholder="MM/YY" required />
            <input className="form-control mb-2" placeholder="CVV" required />
          </div>

          <button type="submit" className="btn btn-success mt-2" disabled={processing}>
            {processing ? "Processing..." : `Pay ₹${total.toFixed(0)}`}
          </button>
        </form>
      </div>

      {/* RIGHT: Summary box */}
      <div className="cart-summary" style={{ alignSelf: "start" }}>
        <div style={{ background: "#fff", padding: 20, borderRadius: 10, boxShadow: "0 6px 18px rgba(0,0,0,0.06)" }}>
          <h4>Payment Summary</h4>
          <p style={{ margin: "12px 0" }}>Subtotal: <strong>₹{total.toFixed(0)}</strong></p>
          <p style={{ color: "#666", fontSize: 14 }}>Standard Delivery: 3-5 business days</p>
          <button className="btn btn-primary w-100 mt-3" onClick={handlePayment} disabled={processing}>
            {processing ? "Processing..." : "Pay Now"}
          </button>
        </div>
      </div>
      
    </div>
    
  );
}
