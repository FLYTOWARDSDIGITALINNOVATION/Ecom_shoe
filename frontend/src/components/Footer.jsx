import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import "./Footer.css";

const productCategories = [
  { label: "Yoga Socks", path: "/category/Yoga Socks" },
  { label: "Compression Sleeves", path: "/category/Compression Sleeves" },
  { label: "Thigh High Socks", path: "/category/Thigh High Socks" },
  { label: "Medical Stockings", path: "/category/Medical Stockings" },
  { label: "Trampoline Socks", path: "/category/Trampoline Socks" },
  { label: "Ankle Grip Socks", path: "/category/Ankle Grip Socks" },
  { label: "Crawling Knee Pads", path: "/category/Crawling Knee Pads" },
];

const Footer = () => {
  return (
    <footer className="footer-site">
      <div className="footer-container">
        <div className="footer-column brand-col">
          <h4 className="footer-col-title">HIGHGRIP</h4>
          <p className="footer-address">
            Lakshmi Textile, Shed no 9,
            <br />
            SIDCO colony, Madurai main road,
            <br />
            Theni, Tamil Nadu, 625531
          </p>

          <div className="footer-social-links" aria-label="Social media links">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="Highgrip on Instagram"
              title="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="Highgrip on Facebook"
              title="Facebook"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="Highgrip on YouTube"
              title="YouTube"
            >
              <FaYoutube />
            </a>
            <a
              href="https://wa.me/918606817667"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="Chat with Highgrip on WhatsApp"
              title="WhatsApp"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4 className="footer-col-title">QUICK LINKS</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">Our Products</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-col-title">PRODUCTS</h4>
          <ul className="footer-links">
            {productCategories.map((item) => (
              <li key={item.label}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-col-title">GET IN TOUCH</h4>
          <p className="footer-contact-text">
            If you have any enquiries, please do not hesitate to contact us.
          </p>
          <div className="footer-contact-list">
            <a href="tel:+918606817667" className="footer-contact-link">
              <FaPhoneAlt size={13} />
              <span>+91 86068 17667</span>
            </a>
            <a href="mailto:info@highgripsox.com" className="footer-contact-link">
              <FaEnvelope size={13} />
              <span>info@highgripsox.com</span>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright © 2026 by Highgripsox. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
