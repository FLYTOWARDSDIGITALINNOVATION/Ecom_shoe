import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaFingerprint, FaSnowflake, FaGlobe, FaBullseye, FaEye, FaChevronDown } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';
import faqs from '../data/faqs';
import './AboutPage.css';

// Assets
import tennisGrip from '../assets/grip_tennis.jpg';
import yogaTealGrip from '../assets/grip_yoga_teal.jpg';

const AboutPage = () => {
  const navigate = useNavigate();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="innovative-about">
      <Header />

      <section className="hero-split">
        <div className="hero-left">
          <div className="reveal-box">
            <span className="tagline">The Highgrip Ethos</span>
            <h1 className="split-h1">SAFETY, <br /><span className="outline">REDEFINED.</span></h1>
            <p className="hero-para">
              We don't just make socks. We engineer stability for the modern mover.
              A worldwide fusion of performance tech and aesthetic luxury.
            </p>
            <div className="btn-group">
              <button className="cta-main" onClick={() => navigate('/products')}>
                Shop Collection <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-img-stack">
            <img src={tennisGrip} alt="Highgrip Tennis Performance" className="img-main" />
            <div className="accent-square"></div>
          </div>
        </div>
      </section>

      <div className="brand-marquee">
        <div className="marquee-content">
          <span>HIGH-TRACTION</span>
          <span>•</span>
          <span>PREMIUM COTTON</span>
          <span>•</span>
          <span>ALL-DAY COMFORT</span>
          <span>•</span>
          <span>BEST QUALITY</span>
          <span>•</span>
          <span>LASTING PERFORMANCE</span>
          <span>•</span>
          <span>PREMIUM COTTON</span>
        </div>
      </div>

      <section className="vision-container">
        <div className="section-heading-wrap">
          <h2 className="section-h2 section-h2--single">Comfort and Grip That Move With You</h2>
        </div>

        <div className="vision-layout">
          <div className="vision-card">
            <div className="card-inner">
              <div className="vision-card-header">
                <span className="v-icon-wrap">
                  <FaFingerprint className="v-icon" />
                </span>
                <h3>The Grip Lock</h3>
              </div>
              <p>Our signature silicone pattern is inspired by biometric textures, ensuring zero-slip performance on every surface.</p>
            </div>
          </div>
          <div className="vision-card offset">
            <div className="card-inner">
              <div className="vision-card-header">
                <span className="v-icon-wrap">
                  <FaSnowflake className="v-icon" />
                </span>
                <h3>Thermal Breathability</h3>
              </div>
              <p>Woven with aerated fibers to keep your feet at the perfect temperature, whether in a studio or at home.</p>
            </div>
          </div>
          <div className="vision-card">
            <div className="card-inner">
              <div className="vision-card-header">
                <span className="v-icon-wrap">
                  <FaGlobe className="v-icon" />
                </span>
                <h3>Universal Fit</h3>
              </div>
              <p>Designed for the global anatomy. Stretching comfort that maintains its architectural integrity wash after wash.</p>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="mission-vision-section">
        <div className="section-heading-wrap">
          <span className="section-eyebrow">Purpose &amp; Direction</span>
          <h2 className="section-h2">Mission and Vision</h2>
        </div>

        <div className="mission-vision-grid">
          <div className="mv-card">
            <div className="mv-icon-wrap">
              <FaBullseye className="mv-icon" />
            </div>
            <span className="mv-label">01 / Our Mission</span>
            <h3>Stability in Every Stride</h3>
            <p>
              To engineer high-traction, breathable grip socks that deliver slip-free confidence,
              all-day comfort, and dependable support—from yoga studios and athletic courts to
              everyday home and medical care.
            </p>
          </div>

          <div className="mv-card mv-card-accent">
            <div className="mv-icon-wrap">
              <FaEye className="mv-icon" />
            </div>
            <span className="mv-label">02 / Our Vision</span>
            <h3>Movement Without Limits</h3>
            <p>
              To become the most trusted everyday stability brand worldwide, blending biometric
              grip innovation with effortless comfort so every step feels grounded, safe, and
              unstoppable.
            </p>
          </div>
        </div>
      </section> */}

      <section className="closing-statement">
        <div className="statement-inner">
          <p className="quote-text">
            Movement is a right, <br />
            stability is a necessity.
          </p>
          <span className="brand-signature">— HIGHGRIP COLLECTIVE</span>
        </div>
      </section>

      <section className="depth-section">
        <div className="depth-content">
          <div className="depth-text">
            <h2 className="depth-title">Why Move With Us?</h2>
            <p className="depth-intro">
              Because your safety and comfort shouldn’t be compromised. Highgrip socks are designed to give
              you unbeatable traction, all-day comfort, and versatile style—no matter where life takes you.
            </p>

            <div className="depth-row">
              <div className="depth-col">
                <span className="num">01</span>
                <h4>Non-Skid Tech</h4>
                <p>Say goodbye to slips. Our rubber grips provide excellent traction on smooth floors—perfect for home or studio.</p>
              </div>
              <div className="depth-col">
                <span className="num">02</span>
                <h4>Style + Safety</h4>
                <p>From ankle cuts to thigh-highs, we offer a range of designs that don’t compromise on aesthetics.</p>
              </div>
              <div className="depth-col">
                <span className="num">03</span>
                <h4>Trusted Use</h4>
                <p>Recommended for seniors, patients, and athletes. Reliable performance for every lifestyle.</p>
              </div>
              <div className="depth-col">
                <span className="num">04</span>
                <h4>Versatile Flow</h4>
                <p>From yoga and chasing toddlers to hospital recovery or trampoline parks—there’s a Highgrip for you.</p>
              </div>
            </div>
          </div>

          <div className="depth-image-box">
            <img src={yogaTealGrip} alt="Highgrip Studio Excellence" className="depth-img" />
          </div>
        </div>
      </section>

      <section className="about-faq-section">
        <div className="about-faq-inner">
          <div className="section-heading-wrap">
            <span className="section-eyebrow">Got Questions?</span>
            <h2 className="section-h2">Frequently Asked Questions</h2>
          </div>

          <div className="about-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.q} className={`about-faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="about-faq-trigger"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <FaChevronDown className="about-faq-chevron" />
                  </button>
                  <div className="about-faq-panel">
                    <p>{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
