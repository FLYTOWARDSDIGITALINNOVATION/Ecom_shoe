import API_BASE_URL from "../apiConfig";
import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaSearch,
  FaUser,
  FaHeart,
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";
import { Footprints, Layers, HeartPulse } from "lucide-react";
import LogoutConfirmModal from "./LogoutConfirmModal";
import "./Header.css";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

const Header = ({ onSearch, disableSearch = false }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { wishlist } = useWishlist();
  const { cart } = useCart();
  const user = (() => {
    try {
      const raw = localStorage.getItem("user");
      if (!raw || raw === "undefined") return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  })();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get("q") || "";
    setSearchQuery(q);
  }, [location.search]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Failed to fetch products", err));
  }, []);

  const megaMenuColumns = [
    {
      title: "Grip & Everyday",
      icon: <Footprints size={18} strokeWidth={2} />,
      items: [
        { label: "Ankle Socks", category: "Ankle Socks" },
        { label: "Ankle Socks - Half Terry", category: "Ankle Socks" },
        { label: "Ankle Socks - Full Terry", category: "Ankle Socks" },
        { label: "Footi Socks", category: "Footi Socks" },
        { label: "High Grip - Printing", category: "Printing Socks" },
      ],
    },
    {
      title: "Full & Knee Length",
      icon: <Layers size={18} strokeWidth={2} />,
      items: [
        { label: "Full Length Socks", category: "Full Length Socks" },
        { label: "Full Length Socks - Half Terry", category: "Full Length Socks" },
        { label: "Full Length Socks - Full Terry", category: "Full Length Socks" },
        { label: "Hero Socks - Knee Length", category: "Knee Length Socks" },
      ],
    },
    {
      title: "Medical & Support",
      icon: <HeartPulse size={18} strokeWidth={2} />,
      items: [
        { label: "Medical Socks - Printing", category: "Medical Socks" },
        { label: "Leg Cup", category: "Compression & Cups" },
        { label: "Hand Cup", category: "Compression & Cups" },
      ],
    },
  ];

  const getMenuItemLink = (item) => {
    const match = products.find(
      (p) => (p.name || "").trim().toLowerCase() === item.label.toLowerCase()
    );
    return match ? `/product/${match._id}` : `/category/${encodeURIComponent(item.category)}`;
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.replace("/");
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (onSearch) {
      onSearch(trimmed);
      setIsSearchOpen(false);
      return;
    }
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products");
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
  };

  const isHomeHero = location.pathname === "/";

  return (
    <header
      className={`main-header ${scrolled ? "header-scrolled" : ""} ${
        isHomeHero ? "header-transparent" : ""
      }`}
    >
      <div className="top-bar">
        <p>SPECIAL OFFER: GET 20% OFF ON YOUR FIRST ORDER • USE CODE: FIRST20</p>
      </div>

      <nav className="navbar">
        <div className="nav-pill-group">
          <div className="nav-left">
            <Link to="/" className="brand-logo">
              <img src="/highgrip-header-logo.png" alt="HighGrip Logo" />
            </Link>
          </div>

          <ul className={`nav-links ${isMobileMenuOpen ? "active" : ""}`}>
          {!disableSearch && (
            <li className="mobile-drawer-search">
              <form className="search-box" onSubmit={handleSearchSubmit}>
                <FaSearch className="search-trigger" />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />
              </form>
            </li>
          )}

          <li>
            <Link
              to="/"
              className={`nav-item ${location.pathname === "/" ? "active" : ""}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li className="dropdown">
            <Link
              to="/products"
              className={`nav-item ${
                location.pathname.startsWith("/products") ||
                location.pathname.startsWith("/category")
                  ? "active"
                  : ""
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Products <FaChevronDown className="dropdown-caret" />
            </Link>
            <div className="dropdown-menu mega-dropdown-menu">
              <div className="mega-grid">
                {megaMenuColumns.map((col) => (
                  <div key={col.title} className="mega-col">
                    <div className="mega-col-header">
                      <span className="mega-col-icon">{col.icon}</span>
                      <span className="mega-col-title">{col.title}</span>
                    </div>
                    <ul className="mega-col-links">
                      {col.items.map((item) => (
                        <li key={item.label}>
                          <Link
                            to={getMenuItemLink(item)}
                            className="mega-link-item"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>
          <li>
            <Link
              to="/about"
              className={`nav-item ${location.pathname === "/about" ? "active" : ""}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={`nav-item ${location.pathname === "/contact" ? "active" : ""}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact Us
            </Link>
          </li>
          </ul>
        </div>

        <div className="nav-right">
          {!disableSearch && (
            <form
              className={`search-container ${isSearchOpen ? "expanded" : ""}`}
              onSubmit={handleSearchSubmit}
            >
              <div className="search-box">
                <button
                  type="button"
                  className="search-trigger-btn"
                  aria-label="Toggle search"
                  onClick={() => setIsSearchOpen((prev) => !prev)}
                >
                  <FaSearch className="search-trigger" />
                </button>
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search products..."
                  value={searchQuery}
                  onFocus={() => setIsSearchOpen(true)}
                  onBlur={() => setIsSearchOpen(false)}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />
              </div>
            </form>
          )}

          <div className="utility-icons">
            {!disableSearch && (
              <button
                type="button"
                className="utility-btn mobile-search-btn"
                aria-label="Search products"
                onClick={() => setIsSearchOpen((prev) => !prev)}
              >
                <FaSearch />
              </button>
            )}

            <Link to="/wishlist" className="utility-btn wish" aria-label="Wishlist">
              <FaHeart />
              {wishlist.length > 0 && (
                <span className="u-badge">{wishlist.length}</span>
              )}
            </Link>

            <Link to="/cart" className="utility-btn cart" aria-label="Cart">
              <FaShoppingCart />
              {cart.length > 0 && (
                <span className="u-badge">
                  {cart.reduce((sum, i) => sum + i.qty, 0)}
                </span>
              )}
            </Link>

            <div className="user-dropdown-container">
              {user ? (
                <div className="user-profile-trigger">
                  <Link to="/profile" className="utility-btn profile" aria-label="Profile">
                    <FaUser />
                  </Link>
                  <div className="user-mini-menu">
                    <p className="welcome-username">
                      Hi, {user.name ? user.name.split(" ")[0] : "User"}
                    </p>
                    <Link to="/orders">My Orders</Link>
                    <Link to="/profile">Settings</Link>
                    <button onClick={() => setShowLogoutConfirm(true)} className="logout-btn">
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <button onClick={() => navigate("/auth")} className="login-pill">
                  Sign In
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            className="hamburger"
            aria-label="Toggle navigation menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {!disableSearch && isSearchOpen && (
        <form className="mobile-search-bar" onSubmit={handleSearchSubmit}>
          <FaSearch className="search-trigger" />
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={searchQuery}
            autoFocus
            onChange={(e) => handleSearchChange(e.target.value)}
          />
          <button
            type="button"
            className="mobile-search-close"
            aria-label="Close search"
            onClick={() => setIsSearchOpen(false)}
          >
            <FaTimes />
          </button>
        </form>
      )}

      {isMobileMenuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {isMobileMenuOpen && (
        <button
          type="button"
          className="mobile-close-btn"
          aria-label="Close menu"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <FaTimes />
        </button>
      )}
      <LogoutConfirmModal
        isOpen={showLogoutConfirm}
        onCancel={() => setShowLogoutConfirm(false)}
        onConfirm={() => {
          setShowLogoutConfirm(false);
          handleLogout();
        }}
        label="Sign Out"
      />
    </header>
  );
};

export default Header;
