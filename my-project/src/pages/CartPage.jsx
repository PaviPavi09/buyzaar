// src/pages/CartPage.jsx
import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
     const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const subtotal = cartItems.reduce((s, it) => s + (it.price || 0) * (it.quantity || 1), 0);

  if (cartItems.length === 0) return <div className="m-4"><h3>Your cart is empty.</h3></div>;

  return (
    <div className="cart-">
      <h2>Your Cart</h2>
      <div className="cart-list">
        {cartItems.map((item) => (
          <div key={String(item.id)} className="cart-item d-flex gap-3 align-items-center p-3" style={{borderBottom:"1px solid #eee"}}>
            <img src={item.image} alt={item.name}/>
            <div style={{flex:1}}>
              <h5>{item.name}</h5>
              <p>₹{item.price}</p>
              <div className="d-flex align-items-center gap-2">
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, Math.max(1, parseInt(e.target.value || 1)))}
                  style={{width:72}}
                />
                <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
            <div style={{fontWeight:700}}>₹{(item.price * item.quantity).toFixed(0)}</div>
          </div>
        ))}
      </div>

      <div className="cart-summary mt-4 p-3" style={{maxWidth:400}}>
        <h4>Order Summary</h4>
        <p>Subtotal: <strong>₹{subtotal.toFixed(0)}</strong></p>
         <button className="btn btn-primary" onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
      </div>
    </div>
  );
}
