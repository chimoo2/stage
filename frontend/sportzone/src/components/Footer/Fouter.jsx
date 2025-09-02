import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebook,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer style={{ background: "#f7f7f7", color: "#222", padding: "40px 0 0 0", fontFamily: "inherit" }}>
      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "40px",
          padding: "0 24px",
        }}
      >
        {/* Logo + Infos */}
        <div>
          <a href="/">
            <img src="/images/banner12.jpg" alt="SportZone" style={{ width: 120, marginBottom: 18 }} />
          </a>
          <p style={{ display: "flex", alignItems: "flex-start", gap: 8, margin: 0 }}>
            <FaMapMarkerAlt style={{ marginTop: 4, color: "#D23F57" }} />
            <span>
              Headquarters: SportZone Mall<br />
              Bizerte, city center <br />
            </span>
          </p>
          <p style={{ display: "flex", alignItems: "center", gap: 8, margin: "14px 0 0 0" }}>
            <FaPhoneAlt style={{ color: "#D23F57" }} />
            <a href="tel:55823257" style={{ color: "#222", textDecoration: "none" }}>55823257</a>
          </p>
          <p style={{ display: "flex", alignItems: "center", gap: 8, margin: "14px 0 0 0" }}>
            <FaEnvelope style={{ color: "#D23F57" }} />
            <a href="mailto:sporthichri@gmail.com" style={{ color: "#222", textDecoration: "none" }}>sporthichri@gmail.com</a>
          </p>
        </div>

        {/* Informations */}
        <div>
          <h3 style={{ fontWeight: "bold", marginBottom: 14 }}>INFORMATION</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 2 }}>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Stores</a></li>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Delivery Time</a></li>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Legal Notice / Terms</a></li>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Privacy Policy</a></li>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Contact Us</a></li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h3 style={{ fontWeight: "bold", marginBottom: 14 }}>PRODUCTS</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 2 }}>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Promotions</a></li>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>New Products</a></li>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Shoes and Clothing</a></li>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Best Sellers</a></li>
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 style={{ fontWeight: "bold", marginBottom: 14 }}>YOUR ACCOUNT</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 2 }}>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Personal Information</a></li>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Product Returns</a></li>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Orders</a></li>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Credits</a></li>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Addresses</a></li>
            <li><a href="#" style={{ color: "#222", textDecoration: "none" }}>Discount Vouchers</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 style={{ fontWeight: "bold", marginBottom: 14 }}>NEWSLETTER SIGNUP</h3>
          <p style={{ fontSize: "15px", marginBottom: 16 }}>
            Special offers on shoes, clothing and accessories
          </p>
          <form style={{ display: "flex", marginBottom: 18 }}>
            <input
              type="email"
              placeholder="Your email address"
              style={{
                flex: 1,
                border: "1px solid #ccc",
                borderRadius: "4px 0 0 4px",
                padding: "10px",
                outline: "none",
                fontSize: "15px",
              }}
            />
            <button
              type="submit"
              style={{
                background: "#222",
                color: "#fff",
                border: "none",
                borderRadius: "0 4px 4px 0",
                padding: "0 22px",
                fontSize: "20px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              →
            </button>
          </form>
          <div style={{ display: "flex", gap: 18, fontSize: "1.5rem" }}>
            <a href="#" style={{ color: "#4267B2" }}><FaFacebook style={{ cursor: "pointer" }} /></a>
            <a href="#" style={{ color: "#FF0000" }}><FaYoutube style={{ cursor: "pointer" }} /></a>
            <a href="#" style={{ color: "#C13584" }}><FaInstagram style={{ cursor: "pointer" }} /></a>
          </div>
        </div>
      </div>
      <div
        style={{
          borderTop: "1px solid #e5e5e5",
          marginTop: 32,
          padding: "18px 0 10px 0",
          textAlign: "center",
          fontSize: "15px",
          color: "#888",
        }}
      >
        © 2025 - by SportZone™
      </div>
    </footer>
     );
};

export default Footer;