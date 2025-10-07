import React from "react";
import Slider from "rc-slider";
import { useState, useEffect } from "react";
import "rc-slider/assets/index.css";
import { products } from "../data/products";
import axios from "axios";
import { useSearch } from "../context/SearchContext";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom";

export default function Shop() {
  const [range, setRange] = useState([250, 2000]);
  const [selectedRating, setSelectedRating] = useState(null);
  const [selectedDiscount, setSelectedDiscount] = useState(null);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();
  const { addToCart, buyNow } = useCart();

  const { query } = useSearch();

  const offerColors = {
    hot: "#e60000",
    sale: "#0077cc",
    bestsell: "#00ffc3ff",
    new: "#33cc33",
  };

  const handleSliderChange = (value) => {
    setRange(value);
  };

  const handleInputChange = (index, value) => {
    const newRange = [...range];
    newRange[index] = Number(value);
    setRange(newRange);
  };

  const handleColorChange = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };
  const location = useLocation();

  useEffect(() => {
    const fromState = location.state?.selectedCategory;
    const fromStorage = localStorage.getItem("selectedCategory");
    const saved = fromState ?? fromStorage;
    if (saved) {
      setSelectedCategory(saved);
      // optional: remove so it does not persist forever
      localStorage.removeItem("selectedCategory");
    }
  }, [location.state]);
  const filteredProducts = products.filter((item) => {
    const matchesPrice = item.price >= range[0] && item.price <= range[1];
    const matchesColor =
      selectedColors.length === 0 || selectedColors.includes(item.color);
    const matchesRating = !selectedRating || item.rating >= selectedRating;
    const matchesDiscount =
      !selectedDiscount || parseInt(item.discount) >= selectedDiscount;
    const matchesCategory =
      !selectedCategory ||
      item.category?.toLowerCase() === selectedCategory?.toLowerCase();
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      (item.category?.toLowerCase() || "").includes(query.toLowerCase());

    return (
      matchesPrice &&
      matchesColor &&
      matchesRating &&
      matchesDiscount &&
      matchesCategory &&
      matchesSearch
    );
  });

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const paginatedProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };
  useEffect(() => {
    setCurrentPage(1);
  }, [
    range,
    selectedColors,
    selectedRating,
    selectedDiscount,
    selectedCategory,
  ]);
  useEffect(() => {
  axios.get("http://localhost:5000/api/products")
    .then(res => setProducts(res.data.products || res.data))
    .catch(err => console.error(err));
}, []);

  return (
    <>
      <div className="shop-container">
        <aside>
          <div className="left-side">
            <h2>Category</h2>
            <div className="left-side-content">
              <ul>
                <li onClick={() => setSelectedCategory("Women")}>Women</li>
                <li onClick={() => setSelectedCategory("Men")}>Men</li>
                <li onClick={() => setSelectedCategory("Lipstick")}>
                  Lipstick
                </li>
                <li onClick={() => setSelectedCategory("Perfume")}>Perfume</li>
                <li onClick={() => setSelectedCategory("Women's footwear")}>
                  Women's footwear
                </li>
                <li onClick={() => setSelectedCategory("Men's footwear")}>
                  Men's footwear
                </li>
                <li>Cosmetics</li>
                <li>Haircare</li>
              </ul>
            </div>
            <h2>Filter by Price</h2>
            <Slider
              range
              min={0}
              max={10000}
              step={100}
              value={range}
              onChange={handleSliderChange}
              className="slider"
              trackStyle={[{ backgroundColor: "#2874f0" }]}
              handleStyle={[
                { borderColor: "#2874f0" },
                { borderColor: "#2874f0" },
              ]}
            />
            <div className="input-range">
              <input
                type="number"
                value={range[0]}
                onChange={(e) => handleInputChange(0, e.target.value)}
              />
              <span>to</span>
              <input
                type="number"
                value={range[1]}
                onChange={(e) => handleInputChange(1, e.target.value)}
              />
            </div>
            <p>
              Selected: ₹{range[0]} - ₹{range[1]}
            </p>
            <h2>Color</h2>
            <label>
              <input
                type="checkbox"
                checked={selectedColors.includes("Red")}
                onChange={() => handleColorChange("Red")}
              />
              Red
            </label>
            <label>
              <input
                type="checkbox"
                checked={selectedColors.includes("Green")}
                onChange={() => handleColorChange("Green")}
              />
              Green
            </label>
            <label>
              <input
                type="checkbox"
                checked={selectedColors.includes("Blue")}
                onChange={() => handleColorChange("Blue")}
              />
              Blue
            </label>
            <h2>Discount</h2>
            <label>
              <input
                type="checkbox"
                checked={selectedDiscount === 30}
                onChange={() => setSelectedDiscount(30)}
              />
              30% or more
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedDiscount === 40}
                onChange={() => setSelectedDiscount(40)}
              />
              40% or more
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedDiscount === 50}
                onChange={() => setSelectedDiscount(50)}
              />
              50% or more
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedDiscount === 60}
                onChange={() => setSelectedDiscount(60)}
              />
              60% or more
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedDiscount === 70}
                onChange={() => setSelectedDiscount(70)}
              />
              70% or more
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedDiscount === 80}
                onChange={() => setSelectedDiscount(80)}
              />
              80% or more
            </label>

            <h2>Rating</h2>
            <label>
              <input
                type="checkbox"
                checked={selectedRating === 4}
                onChange={() => setSelectedRating(4)}
              />
              4<i className="fa fa-star"></i> & above
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedRating === 3}
                onChange={() => setSelectedRating(3)}
              />
              3<i className="fa fa-star"></i> & above
            </label>
          </div>
        </aside>
        <main>
          <div className="shop-product ">
            {paginatedProducts.length === 0 ? (
              <p className="no-results">No Products Found.</p>
            ) : (
              paginatedProducts.map((item) => (
                <div className="product-card" key={item.id}>
                  <div className="product-image">
                    <span className="product-offer"
                      style={{
                        backgroundColor:
                          offerColors[item.offer?.toLowerCase()] || "#4cd9ecff",
                      }}
                    >
                      {item.offer || ""}
                    </span>
                    <div className="product-overlay">
                      <i
                        className={`${
                          isInWishlist(item.id) ? "fas" : "far"
                        } fa-heart wishlist-icon`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(item);
                        }}
                        style={{
                          color: isInWishlist(item.id) ? "red" : "#333",
                          cursor: "pointer",
                        }}
                      ></i>
                      <Link to={`/product/${item.id}`} className="view-icon">
                        <i className="far fa-eye"></i>
                      </Link>
                    </div>
                    
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="product-details">
                    <h3>{item.name}</h3>
                    <div className="product-rating">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <i key={i} className="fa fa-star"></i>
                      ))}
                      <span className="discount">{item.discount}OFF</span>
                    </div>
                    <div className="product-price">
                      <span className="new-price">
                        <i className="fa fa-inr"></i>
                        {item.price}
                      </span>
                      <span className="old-price">
                        <i className="fa fa-inr"></i>
                        {item.oldprice}
                      </span>
                    </div>
                    <div className="product-buttons">
                      <button
                        className="product-button-cart"
                        onClick={() => {
                          addToCart(item);
                          toast.success(`${item.name} added to cart`);
                        }}
                      >
                        Add <i className="fa-solid fa-cart-shopping"></i>
                      </button>
                      <button
                        className="product-button-buy"
                        onClick={(e) => {
                          e.stopPropagation();
                          buyNow(item, navigate);
                          toast.info(
                            `Redirecting to checkout for ${item.name}...`
                          );
                        }}
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </main>
      </div>
      {/* Bootstrap Pagination */}
      {paginatedProducts.length > 0 && (
        <nav>
          <ul className="pagination justify-content-center">
            {/* Previous Button */}
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => handlePageChange(currentPage - 1)}
              >
                <i className="fa fa-chevron-left"></i>
              </button>
            </li>

            {/* Numbered Pages */}
            {Array.from({ length: totalPages }, (_, index) => (
              <li
                key={index + 1}
                className={`page-item ${
                  currentPage === index + 1 ? "active" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => handlePageChange(index + 1)}
                >
                  {index + 1}
                </button>
              </li>
            ))}

            {/* Next Button */}
            <li
              className={`page-item ${
                currentPage === totalPages ? "disabled" : ""
              }`}
            >
              <button
                className="page-link"
                onClick={() => handlePageChange(currentPage + 1)}
              >
                <i className="fa fa-chevron-right"></i>
              </button>
            </li>
          </ul>
        </nav>
      )}
      {/* footer */}
      <footer className="footer-container">
        <div className="footer-content">
          <div className="footer-section-one">
            <div className="logo-container ms-5">
              <h1 className="logohead fs-2 fw-bolder text-white">Buyzaar</h1>
              <h3 className="logosubhead fs-5 ms-4 fw-bold">Explore Max+</h3>
            </div>
            <div className="footer-each-content">
              <p className="address">
                Buyzaar Pvt. Ltd. 1234, Bengaluru, Karnataka - 560095
              </p>
              <p className="email">
                <i className="fa-solid fa-envelope"></i>
                <span>support@buyzaar.com</span>
              </p>
              <p className="phone">
                <i className="fa-solid fa-phone"></i>
                <span>91+ 9876543210</span>
              </p>
              <div className="social-icons d-flex gap-3">
                <i className="fab fa-facebook-f facebook"></i>
                <i className="fab fa-twitter twitter"></i>
                <i className="fab fa-instagram instagram"></i>
                <i className="fab fa-linkedin-in linkedin"></i>
              </div>
            </div>
          </div>
          <div className="footer-section-one">
            <h2>Information</h2>
            <div className="footer-each-content each-content">
              <p>About Us</p>
              <p>Our Stories</p>
              <p>Size Guide</p>
              <p>Contact Us</p>
              <p>Career</p>

              <p>My Account</p>
            </div>
          </div>
          <div className="footer-section-one">
            <h2>Customer Services</h2>
            <div className="footer-each-content">
              <p>Shipping</p>
              <p>Return & Refund</p>
              <p>Privacy Policy</p>
              <p>Terms & Conditions</p>
              <p>My Wishlist</p>
            </div>
          </div>
          <div className="footer-section-one">
            <h2>Newsletter</h2>
            <div className="footer-each-content">
              <div className="newsletter-text">
                <p>
                  Sign up for our newsletter and get 10% off your first purchase
                </p>
                <div className="subscribe-button-contain">
                  <input
                    type="text"
                    placeholder="Enter Your E-mail"
                    className="newsletter-input"
                  />
                  <button className="subscribe-button">Subscribe</button>
                  <p>
                    By clicking subcribe, you agree to the{" "}
                    <span className="terms">Terms of Service</span> and{" "}
                    <span className="privacy">Privacy Policy.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="copyright">
          ©{new Date().getFullYear()} Buyzaar. All Rights Reserved.
        </p>
      </footer>
    </>
  );
}
