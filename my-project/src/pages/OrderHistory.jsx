// src/pages/OrderHistory.jsx
import React from "react";
import { useOrders } from "../context/OrderContext";

export default function OrderHistory() {
 const { orders } = useOrders();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) {
    return <p className="m-4">Please login to view your orders.</p>;
  }
   const userOrders = orders.filter(o => o.userId === user.id);
  

  if (orders.length === 0)
    return <p className="m-4">You have no orders yet.</p>;

  return (
    <div className="order-history-container">
      <h2>Order History</h2>
      {orders.map((order) => (
        <div key={order.id} className="order-card">
          <h4>Order ID: {order.id}</h4>
          <p>Date: {order.date}</p>
          <p>Total: ₹{order.total}</p>
          <div className="order-items">
            {order.items.map((item) => (
              <div key={item.id} className="order-item">
                <img src={item.image} alt={item.name} />
                <p>{item.name}</p>
                <p>₹{item.price} x {item.quantity}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
