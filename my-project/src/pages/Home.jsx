import React from "react";
import { Link } from "react-router-dom";
import { products, productlist } from "../data/products";
import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

export default function Home() {
  const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();
  const { addToCart, buyNow } = useCart();

  const offerColors = {
    hot: "#e60000",
    sale: "#0077cc",
    bestsell: "#00ffc3ff",
    new: "#33cc33",
  };

  const toppickproducts = products.filter((p) => p.section === "topproducts");
  const latesttrends=products.filter((p)=>p.group==="Latest Trends")

  return (
    <>
      <div
        id="carouselExampleInterval"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div
            className="carousel-item active position-relative"
            data-bs-interval="3000"
          >
            <img
              src="/logo/landingpage2.jpg"
              className="d-block w-100 landing-image rounded-4 mt-5"
              alt="image2"
            />
            <div className="slide-content position-absolute">
              <h2 className="slide-title fw-bold text-dark">
                Festival Special Offers
              </h2>
              <h4 className="slide-subtitle">
                Celebrate with discounts on top picks
              </h4>
              <button className="slide-button">Grab the Offer</button>
            </div>
          </div>
          <div
            className="carousel-item position-relative"
            data-bs-interval="2000"
          >
            <img
              src="/logo/landingpage3.jpg"
              className="d-block w-100 landing-image rounded-4 mt-5"
              alt="image3"
            />
            <div className="slide-content  position-absolute">
              <h2 className="slide-title  fw-bold text-dark">
                Mega Summer Sale
              </h2>
              <h4 className="slide-subtitle">Hot deals with up to 50% off</h4>
              <button className="slide-button">Shop Now</button>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleInterval"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleInterval"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <div className="container mt-5">
        <div className="product-image d-flex justify-content-center align-items-center gap-4">
          {productlist.map((item) => (
            <Link
              to="/shop"
              key={item.id}
              className="product-list"
              state={{ selectedCategory: item.category || item.name }}
              onClick={() => {
                // fallback so refresh still works
                localStorage.setItem(
                  "selectedCategory",
                  item.category || item.name
                );
              }}
            >
              <img src={item.image} alt={item.name} />
              <p className="product-name text-decoration-none">{item.name}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="our-features d-flex mt-5">
        <div className="each-feature d-flex">
          <div className="features-icon">
            <i className="fas fa-shipping-fast "></i>
          </div>
          <div className="features-content">
            <h2>Free Shipping</h2>
            <p>Enjoy free shipping on all orders over $50.</p>
          </div>
        </div>
        <div className="each-feature d-flex">
          <div className="features-icon">
            <i className="fas fa-undo-alt"></i>
          </div>
          <div className="features-content">
            <h2>Easy Returns</h2>
            <p>Enjoy easy returns on all orders within 30 days.</p>
          </div>
        </div>
        <div className="each-feature d-flex">
          <div className="features-icon">
            <i className="fas fa-lock"></i>
          </div>
          <div className="features-content">
            <h2>Secure Payments</h2>
            <p>Enjoy secure payments on all orders.</p>
          </div>
        </div>
        <div className="each-feature d-flex">
          <div className="features-icon">
            <i className="fas fa-headset"></i>
          </div>
          <div className="features-content">
            <h2>Customer Support</h2>
            <p>Enjoy 24/7 customer support for all your queries.</p>
          </div>
        </div>
      </div>
      <div className="top-products">
        <h1>Top Pick Products</h1>
        <div className="home-page container mt-5">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: "20px",
            }}
          >
            {toppickproducts.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-image home-image">
                  <div className="product-overlay home-overlay">
                    <i
                      className={`${
                        isInWishlist(product.id) ? "fas" : "far"
                      } fa-heart wishlist-icon`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product);
                      }}
                      style={{
                        color: isInWishlist(product.id) ? "red" : "#333",
                        cursor: "pointer",
                      }}
                    ></i>
                    <Link to={`/product/${product.id}`} className="view-icon">
                      <i className="far fa-eye"></i>
                    </Link>
                  </div>
                  <span className="product-offer"
                    style={{
                      backgroundColor:
                        offerColors[product.offer?.toLowerCase()] ||
                        "#4cd9ecff",
                    }}
                  >
                    {product.offer || ""}
                  </span>

                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-details">
                  <h3>{product.name}</h3>
                  <div className="product-rating">
                    {Array.from({ length: product.rating }).map((_, i) => (
                      <i key={i} className="fa fa-star"></i>
                    ))}
                    <span className="discount">{product.discount}OFF</span>
                  </div>
                  <div className="product-price">
                    <span className="new-price">
                      <i className="fa fa-inr"></i>
                      {product.price}
                    </span>
                    <span className="old-price">
                      <i className="fa fa-inr"></i>
                      {product.oldprice}
                    </span>
                  </div>
                  <div className="product-buttons">
                    <button
                      className="product-button-cart"
                      onClick={() => {
                        addToCart(product);
                        toast.success(`${product.name} added to cart`);
                      }}
                    >
                      Add <i className="fa-solid fa-cart-shopping"></i>
                    </button>
                    <button
                      className="product-button-buy"
                      onClick={(e) => {
                        e.stopPropagation();
                        buyNow(product, navigate);
                        toast.info(
                          `Redirecting to checkout for ${product.name}...`
                        );
                      }}
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="top-products-below mt-5">
        <div className="banner">
          <img src="/logo/banner2.jpg" alt="image" />
          <p>Smart Offer</p>
          <h4>Save 20% on Summer Wear</h4>
          <div className="banner-link-content">
            <Link to={"/shop"} className="banner-link">Shop Now</Link>
            <i className="fa-solid fa-arrow-right banner-icon"></i>
            </div>
          </div>
        <div className="banner">
          <img src="/logo/banner8.jpg" alt="image" />
          <p>Mega Sale</p>
          <h4>Flat 40% Off on Jeans</h4>
          <div className="banner-link-content">
            <Link to={"/shop"} className="banner-link">Shop Now</Link>
            <i className="fa-solid fa-arrow-right banner-icon"></i>
          </div>
        </div>
        <div className="banner">
          <img src="/logo/banner6.jpg" alt="image" />
          <p>New Arrivals</p>
          <h4>Trendy Accessories Collection</h4>
          <div className="banner-link-content">
            <Link to={"/shop"} className="banner-link">Shop Now</Link>
            <i className="fa-solid fa-arrow-right banner-icon"></i>
          </div>
        </div>
      </div>
      <div className="top-products">
        <h1>Latest Trends</h1>
        <div className="home-page container mt-5">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: "20px",
            }}
          >
            {latesttrends.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-image home-image">
                  <div className="product-overlay home-overlay">
                    <i
                      className={`${
                        isInWishlist(product.id) ? "fas" : "far"
                      } fa-heart wishlist-icon`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product);
                      }}
                      style={{
                        color: isInWishlist(product.id) ? "red" : "#333",
                        cursor: "pointer",
                      }}
                    ></i>
                    <Link to={`/product/${product.id}`} className="view-icon">
                      <i className="far fa-eye"></i>
                    </Link>
                  </div>
                  <span className="product-offer"
                    style={{
                      backgroundColor:
                        offerColors[product.offer?.toLowerCase()] ||
                        "#4cd9ecff",
                    }}
                  >
                    {product.offer || ""}
                  </span>

                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-details">
                  <h3>{product.name}</h3>
                  <div className="product-rating">
                    {Array.from({ length: product.rating }).map((_, i) => (
                      <i key={i} className="fa fa-star"></i>
                    ))}
                    <span className="discount">{product.discount}OFF</span>
                  </div>
                  <div className="product-price">
                    <span className="new-price">
                      <i className="fa fa-inr"></i>
                      {product.price}
                    </span>
                    <span className="old-price">
                      <i className="fa fa-inr"></i>
                      {product.oldprice}
                    </span>
                  </div>
                  <div className="product-buttons">
                    <button
                      className="product-button-cart"
                      onClick={() => {
                        addToCart(product);
                        toast.success(`${product.name} added to cart`);
                      }}
                    >
                      Add <i className="fa-solid fa-cart-shopping"></i>
                    </button>
                    <button
                      className="product-button-buy"
                      onClick={(e) => {
                        e.stopPropagation();
                        buyNow(product, navigate);
                        toast.info(
                          `Redirecting to checkout for ${product.name}...`
                        );
                      }}
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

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
