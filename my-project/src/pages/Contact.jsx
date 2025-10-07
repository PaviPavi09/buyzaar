import React from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <>
      <div className="contact-container d-flex flex-column align-items-center justify-content-center text-center">
        <h3>Get in touch</h3>
        <h1>Let’s Talk About Your Idea</h1>
        <p>
          Have a project in mind or looking to build something amazing? We’re
          here to listen, brainstorm, and turn your ideas into reality. Our team
          is always ready to collaborate and support your journey.
        </p>
        <div className="contact-links d-flex gap-4 justify-content-center">
          <Link to="/about" className="contact-link">About Us</Link>
          <Link to="/shop" className="contact-link">Shop</Link>
        </div>
      </div>
      <div className="map-section d-flex">
        <div className="map-section-right">
          <h2>Our Location</h2>
          <p><span><i className="fas fa-map-marker-alt"></i></span>Buyzaar Pvt. Ltd. 1234, Bengaluru, Karnataka - 560095</p>
          <p><span><i className="fas fa-envelope"></i></span>Email: contact@buyzaar.com</p>
          <p><span><i className="fas fa-phone"></i></span>Phone: +123 456 7890</p>
        </div>
        <div className="map-section-left">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537353153166!3d-37.81627974202171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577d6e5b5e8b7a6!2s123%20Fashion%20St%2C%20Melbourne%20VIC%203000%2C%20Australia!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
            width="100%"  
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
      <div className="contact-form-container d-flex flex-column align-items-center justify-content-center text-center">
        <form>
          <h2>Contact Us</h2>
          <div className="form-group">
             <input type="text" placeholder="Your Name" />
             <input type="text" placeholder="Your Email" />
             <input type="tel" placeholder="Your Phone Number"/>
             <input type="text" placeholder="Subject" />
             <textarea placeholder="Your Message" rows="5"></textarea>
             <button className="contact-button">Send Message</button>
            </div>
        </form>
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
            <p className="email"><i className="fa-solid fa-envelope"></i><span>support@buyzaar.com</span></p>
            <p className="phone"><i className="fa-solid fa-phone"></i><span>91+ 9876543210</span></p>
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
              <p>Sign up for our newsletter and get 10% off your first purchase</p>
              <div className="subscribe-button-contain">
                <input type="text" placeholder="Enter Your E-mail" className="newsletter-input" />
              <button className="subscribe-button">Subscribe</button>
              <p>By clicking subcribe, you agree to the <span className="terms">Terms of Service</span> and <span className="privacy">Privacy Policy.</span></p>
              </div>
              </div>
              </div>
            </div>
        </div>
        <p className="copyright">©{new Date().getFullYear()} Buyzaar. All Rights Reserved.</p>
      </footer>
    </>
  );
}
