import API_BASE_URL from '../apiConfig';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaGoogle,
  FaFacebookF,
  FaEnvelope,
  FaLock,
  FaUser,
  FaEye,
  FaEyeSlash,
  FaArrowLeft
} from 'react-icons/fa';
import './AuthPage.css';
import { useNavigate } from "react-router-dom";

const AuthPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  /* ===== Animations ===== */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    },
    exit: { opacity: 0, x: -20, transition: { duration: 0.2 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 300, damping: 24 }
    }
  };

  const brandingVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.2 }
    }
  };

  /* ===== Backend logic ===== */
  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!acceptedTerms) {
      setError("Please accept Terms & Privacy Policy");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();

      if (!res.ok) setError(data.message);
      else {
        setSuccess(data.message);
        setIsLogin(true);
      }
    } catch {
      setError("Server not reachable");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok || !data?.user || !data?.token) {
        setError(data?.message || "Invalid credentials");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      window.location.replace(data.user.isAdmin ? "/admin" : "/");
    } catch {
      setError("Server not reachable");
    }
  };

  return (
    <div className="auth-container">
      <button className="back-btn-auth" onClick={() => navigate("/")}>
        <FaArrowLeft /> Back to Store
      </button>

      <div className="auth-content">
        {/* ================= LEFT BRANDING ================= */}
        <motion.div
          className="auth-branding"
          initial="hidden"
          animate="visible"
          variants={brandingVariants}
        >
          <motion.h2 variants={itemVariants} className="brand-headline">
            Elevate Your <br />
            <span className="highlight-text">Grip &amp; Motion</span> <br />
            <span className="highlight-text">Every Step</span>
          </motion.h2>

          <motion.p variants={itemVariants} className="brand-subtext">
            Performance-driven non-skid grip socks crafted for studio, sport, and everyday stability.
          </motion.p>

          <motion.div variants={itemVariants} className="brand-stats">
            <div className="stat-item">
              <h3>Quality</h3>
              <p>Grip Socks</p>
            </div>
            <div className="stat-item">
              <h3>Secure</h3>
              <p>Transactions</p>
            </div>
            <div className="stat-item">
              <h3>Fast</h3>
              <p>Delivery</p>
            </div>
          </motion.div>
        </motion.div>

        {/* ================= CENTER LOGO ================= */}
        <motion.div
          className="auth-center-logo"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <img src="/highgrip-header-logo.png" alt="HIGHGRIP" />
        </motion.div>

        {/* ================= RIGHT FORM ================= */}
        <div className="auth-form-card">
          <div className="auth-tabs">
            <button
              className={`auth-tab ${isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              className={`auth-tab ${!isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>
          </div>

          <AnimatePresence mode="wait">
            {isLogin ? (
              <motion.div
                key="login"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="form-container"
              >
                <motion.div variants={itemVariants}>
                  <h2>Welcome Back</h2>
                  <p className="form-subtitle">Login to explore HIGHGRIP</p>
                </motion.div>

                <form onSubmit={handleLogin}>
                  <motion.div variants={itemVariants} className="input-group">
                    <label>Email Address</label>
                    <div className="input-wrapper">
                      <FaEnvelope className="input-icon" />
                      <input
                        type="email"
                        placeholder="email@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="input-group">
                    <label>Password</label>
                    <div className="input-wrapper">
                      <FaLock className="input-icon" />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="form-actions">
                    <label className="remember-me">
                      <input type="checkbox" />
                      Remember me
                    </label>
                    <a
                      href="#forgot"
                      className="forgot-password"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("/contact");
                      }}
                    >
                      Forgot Password?
                    </a>
                  </motion.div>

                  {error && <p className="error-text">{error}</p>}
                  {success && <p className="success-text">{success}</p>}

                  <motion.button
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="submit-btn"
                  >
                    Login to Store
                  </motion.button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="signup"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="form-container"
              >
                <motion.div variants={itemVariants}>
                  <h2>Create HIGHGRIP Account</h2>
                  <p className="form-subtitle">Join us & walk with confidence</p>
                </motion.div>

                <form onSubmit={handleSignup}>
                  <motion.div variants={itemVariants} className="input-group">
                    <label>Your Name</label>
                    <div className="input-wrapper">
                      <FaUser className="input-icon" />
                      <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="input-group">
                    <label>Email Address</label>
                    <div className="input-wrapper">
                      <FaEnvelope className="input-icon" />
                      <input
                        type="email"
                        placeholder="email@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="input-group">
                    <label>Password</label>
                    <div className="input-wrapper">
                      <FaLock className="input-icon" />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                    <span className="input-hint">
                      Use a strong password for secure access
                    </span>
                  </motion.div>

                  <motion.div variants={itemVariants} className="form-actions checkbox-only">
                    <label className="terms-check">
                      <input
                        type="checkbox"
                        onChange={(e) => setAcceptedTerms(e.target.checked)}
                      />
                      I agree to the HIGHGRIP Terms of Service and Privacy Policy
                    </label>
                  </motion.div>

                  <motion.div variants={itemVariants} className="form-actions">
                    <label className="remember-me">
                      <input type="checkbox" />
                      Remember me
                    </label>
                    <a
                      href="#forgot"
                      className="forgot-password"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("/contact");
                      }}
                    >
                      Forgot Password?
                    </a>
                  </motion.div>

                  {error && <p className="error-text">{error}</p>}
                  {success && <p className="success-text">{success}</p>}

                  <motion.button
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="submit-btn"
                  >
                    Create My Account
                  </motion.button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Social Login */}
          <motion.div
            className="social-login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="divider">
              <span>Or continue with</span>
            </div>
            <div className="social-buttons">
              <button className="social-btn google">
                <FaGoogle /> Google
              </button>
              <button className="social-btn facebook">
                <FaFacebookF /> Facebook
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;



