import React from "react";
import { Link } from "react-router-dom";
import { useSearch } from "../context/SearchContext";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { query, setQuery } = useSearch();
  const navigate = useNavigate();
  const { totalItems } = useCart();

  const handleSubmit = (e) => {
    e.preventDefault();
    // redirect to shop page
    navigate("/shop");
  };
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-container navbar-dark bg-dark px-3 py-2 sticky-top">
        <div className="container-fluid">
          <div className="nav-left d-flex align-items-center gap-5">
            <div className="logo-container mt-3 ms-5">
              <h1 className="logohead fs-2 fw-bolder text-white">Buyzaar</h1>
              <h3 className="logosubhead fs-5 ms-4 fw-bold">Explore Max+</h3>
            </div>
            <form
              className="d-flex search-container position-relative"
              role="search"
              onSubmit={handleSubmit}
            >
              <i className="fas fa-search search-icon  position-absolute d-md block"></i>

              <input
                className="form-control me-2 ps-5 fs-6 rounded-2 search-bar d-none d-lg-block"
                type="search"
                placeholder="Search for Products"
                aria-label="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </form>
          </div>
          <div className="nav-right d-flex align-items-center gap-4">
            <Link
              to={"/account"}
              className="account px-2 py-2 border border-dark border-2 rounded-3 bg-light text-decoration-none"
            >
              <i className="fa-regular fa-user account-icon text-dark"></i>
              <span className="account-text  text-dark ps-2 fs-6">Account</span>
            </Link>
            <Link
              to="/wishlist"
              className="wishlist px-2 py-2 border border-dark border-2 rounded-3 bg-light text-decoration-none"
            >
              <i className="fa-regular fa-heart wishlist-icon text-dark"></i>
              <span className="wishlist-text  text-dark ps-2 fs-6">
                Wishlist
              </span>
            </Link>
            <div className="cart px-2 py-2 border border-dark border-2 rounded-3 bg-light position-relative">
              <Link
                to="/cart"
                className="text-decoration-none text-dark d-flex align-items-center"
              >
                <i className="fa-solid fa-cart-shopping cart-icon"></i>
                <span className="cart-text text-dark ps-2 fs-6">Cart</span>
                {totalItems > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: -6,
                      right: -6,
                      background: "#dc3545",
                      color: "#fff",
                      borderRadius: "50%",
                      padding: "2px 7px",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>

            <button
              className="navbar-toggler ms-2 border-0 text-dark cursor-pointer "
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
        </div>
      </nav>
      <div className="collapse navbar-collapse second-navbar" id="navbarNav">
        <ul className="navbar-nav second-navlist ms-3">
          <li className="nav-item ms-auto">
            <button
              type="button"
              className="btn cancel-icon d-lg-none d-block"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Close"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </li>
          <li className="nav-item">
            <Link to="/" className="nav-link fs-6 fw-bold me-3">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link fs-6 fw-bold me-3">
              About
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/shop" className="nav-link fs-6 fw-bold me-3">
              Shop
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link fs-6 fw-bold me-3">
              Contact
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/dashboard" className="nav-link fs-6 fw-bold me-3">
              Dashboard
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
