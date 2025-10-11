import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaStar, FaRegStar } from "react-icons/fa";
import { useRef } from "react";
import { reviews } from "../data/products";

export default function About() {
  const [activeTab, setActiveTab] = useState("intro");

  

  const [currentslide, setcurrentslide] = useState(0);

  const handleclick = (index) => {
    setcurrentslide(index);
  };
  const slides = [];
  for (let i = 0; i < reviews.length; i += 3) {
    slides.push(reviews.slice(i, i + 3));
  }
  const teamSectionRef = useRef(null);

  const handleReadMore = () => {
    teamSectionRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="about-section">
        <div className="about-image-content">
          <img src="/logo/aboutlogo.jpg" alt="About" className="about-image" />
          <div className="overlay"></div>
          <div className="about-text">
            <h2>About Us</h2>
            <p>
              We are a leading e-commerce platform, committed to providing the
              best online shopping experience for our customers.
            </p>
            <Link to="/shop" className="btn-explore">
              Explore More
            </Link>
          </div>
        </div>
      </section>

      <div className="about-content">
        <div className="about-content-image">
          <img src="/logo/aboutcontentimg.jpg" alt="About Content" />
        </div>
        <div className="about-content-text">
          <h1>Buyzaar – Your Global Destination for Smart Shopping</h1>
          <div className="about-tabs">
            <button
              className={activeTab === "intro" ? "active" : ""}
              onClick={() => setActiveTab("intro")}
            >
              Introduction
            </button>
            <button
              className={activeTab === "vision" ? "active" : ""}
              onClick={() => setActiveTab("vision")}
            >
              Our Vision
            </button>
            <button
              className={activeTab === "features" ? "active" : ""}
              onClick={() => setActiveTab("features")}
            >
              What Sets Us Apart
            </button>
            <button
              className={activeTab === "commitment" ? "active" : ""}
              onClick={() => setActiveTab("commitment")}
            >
              Our Commitment
            </button>
          </div>

          <div
            className={`tab-panel ${
              activeTab === "intro" ? "visible" : "hidden"
            }`}
          >
            <p>
              Welcome to Buyzaar, your trusted destination for smart and
              seamless online shopping. At Buyzaar, we bring together a wide
              range of quality products across categories-fashion, electronics,
              lifestyle, and more-making it easier for you to discover
              everything you need in one place. We are committed to offering not
              just products, but a shopping experience that is smooth, secure,
              and satisfying.
            </p>
          </div>
          <div
            className={`tab-panel ${
              activeTab === "vision" ? "visible" : "hidden"
            }`}
          >
            <p>
              Our vision is to build a modern marketplace where convenience
              meets quality. We aim to empower every shopper by providing access
              to diverse, affordable, and reliable products. At Buyzaar, we
              believe in creating a future where online shopping is not just
              about transactions but about building trust, value, and lasting
              relationships with our customers.
            </p>
          </div>
          <div
            className={`tab-panel ${
              activeTab === "features" ? "visible" : "hidden"
            }`}
          >
            <p>
              What makes Buyzaar unique is our dedication to customer-first
              values. We carefully select our collections to ensure they meet
              global quality standards while keeping affordability in mind. Our
              platform is designed to be fast, user-friendly, and reliable,
              backed by secure payments and timely delivery. With a blend of
              variety, trust, and innovation, we strive to make every shopping
              journey truly exceptional.
            </p>
          </div>
          <div
            className={`tab-panel ${
              activeTab === "commitment" ? "visible" : "hidden"
            }`}
          >
            <p>
              We are committed to continuous improvement in everything we
              do-from the products we offer to the service we deliver.
              Sustainability, customer satisfaction, and innovation are at the
              heart of Buyzaar. Our promise is to consistently provide
              top-quality products, transparent policies, and round-the-clock
              support so that every customer feels valued and confident while
              shopping with us.
            </p>
          </div>
          <button className="about-content-button" onClick={handleReadMore}>
            Read More
          </button>
        </div>
      </div>
      <div className="our-features-about d-flex mt-5">
        <div className="each-feature d-flex">
          <div className="features-icon">
            <i className="fas fa-shipping-fast "></i>
          </div>
          <div className="features-content about-feature-text">
            <h2>Free Shipping</h2>
            <p>Enjoy free shipping on all orders over $50.</p>
          </div>
        </div>
        <div className="each-feature d-flex">
          <div className="features-icon">
            <i className="fas fa-undo-alt"></i>
          </div>
          <div className="features-content about-feature-text">
            <h2>Easy Returns</h2>
            <p>Enjoy easy returns on all orders within 30 days.</p>
          </div>
        </div>
        <div className="each-feature d-flex">
          <div className="features-icon">
            <i className="fas fa-lock"></i>
          </div>
          <div className="features-content about-feature-text">
            <h2>Secure Payments</h2>
            <p>Enjoy secure payments on all orders.</p>
          </div>
        </div>
        <div className="each-feature d-flex">
          <div className="features-icon">
            <i className="fas fa-headset"></i>
          </div>
          <div className="features-content about-feature-text">
            <h2>Customer Support</h2>
            <p>Enjoy 24/7 customer support for all your queries.</p>
          </div>
        </div>
      </div>
      <div className="meet-our-teams" ref={teamSectionRef}>
        <h1>Meet Our Teams</h1>
        <p>
          Discover exceptional experiences through testimonials from our
          satisfied customers.
        </p>
      </div>
      <div className="aboutgroup-image-container container">
        <div className="aboutgroup-image">
          <img src="/logo/founder.jpg" alt="image" />
          <div className="aboutimage-content">
            <div className="aboutimage-details">
              <h3> Founder</h3>
              <p>John Doe</p>
            </div>
            <div className="about-icons">
              <FaInstagram className="about-icon insta" />
              <FaLinkedinIn className="about-icon linkedin" />
            </div>
          </div>
        </div>
        <div className="aboutgroup-image">
          <img src="/logo/director.jpg" alt="image" />
          <div className="aboutimage-content">
            <div className="aboutimage-details">
              <h3> CEO</h3>
              <p>Sophia Taylor</p>
            </div>
            <div className="about-icons">
              <FaInstagram className="about-icon insta" />
              <FaLinkedinIn className="about-icon linkedin" />
            </div>
          </div>
        </div>

        <div className="aboutgroup-image">
          <img src="/logo/salesmanager.jpg" alt="image" />
          <div className="aboutimage-content">
            <div className="aboutimage-details">
              <h3> Manager</h3>
              <p>Olivia Martinez</p>
            </div>
            <div className="about-icons">
              <FaInstagram className="about-icon insta" />
              <FaLinkedinIn className="about-icon linkedin" />
            </div>
          </div>
        </div>
        <div className="aboutgroup-image">
          <img src="/logo/productmanager.jpg" alt="image" />
          <div className="aboutimage-content">
            <div className="aboutimage-details">
              <h3> Product Manager</h3>
              <p>Emily Davis</p>
            </div>
            <div className="about-icons">
              <FaInstagram className="about-icon insta" />
              <FaLinkedinIn className="about-icon linkedin" />
            </div>
          </div>
        </div>
      </div>
      <div className="review-content">
        <h1>Customer Review</h1>
        <div className="carousel">
          <div
            className="carousel-track"
            style={{ transform: `translateX(-${currentslide * 100}%)` }}
          >
            {slides.map((group, index) => (
              <div className="carousel-slide" key={index}>
                {group.map((review, idx) => (
                  <div className="review-card" key={idx}>
                    <div className="review-card-content">
                      <h3>{review.title}</h3>
                      <p>"{review.text}"</p>
                      <strong>{review.author}</strong>
                      <div className="stars">
                        {Array.from({ length: 5 }, (_, i) =>
                          i < review.stars ? (
                            <FaStar key={i} />
                          ) : (
                            <FaRegStar key={i} />
                          )
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="carousal-nav">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`nav-button ${index === currentslide ? "active" : ""}`}
            onClick={() => handleclick(index)}
          ></button>
        ))}
      </div>
     
    </>
  );
}
