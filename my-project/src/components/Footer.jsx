import React from 'react'

export default function Footer() {
  return (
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
  )
}
