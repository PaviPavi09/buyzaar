import React from "react";
import { FaBox, FaClipboardList, FaUsers, FaChartLine } from "react-icons/fa"; // react-icons
import { Link } from "react-router-dom";

export default function DashboardSidebar({ active }) {
  return (
    <>
    <div className="dashboard-container d-flex">
    <div className="dash-sidebar">
      <ul>
        <Link to="/admin/products" className="text-decoration-none">
          <li className={active === "products" ? "active" : ""}>
            <FaBox className="icon" /> Products
          </li>
        </Link>
        <Link to="/admin/orders" className="text-decoration-none">
          <li className={active === "orders" ? "active" : ""}>
            <FaClipboardList className="icon" /> Orders
          </li>
        </Link>
        <Link to="/admin/users" className="text-decoration-none">
          <li className={active === "users" ? "active" : ""}>
            <FaUsers className="icon" /> Users
          </li>
        </Link>
        <Link to="/admin/analytics" className="text-decoration-none">
          <li className={active === "analytics" ? "active" : ""}>
            <FaChartLine className="icon" /> Analytics
          </li>
        </Link>
      </ul>
    </div>
    <div className="dash-content">
    </div>
    </div>
    </>
  );
}
