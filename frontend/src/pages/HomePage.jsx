import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Header from "../components/Header";
import Hero from "../components/Hero";
import CollectionGrid from "../components/CollectionGrid";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import API_BASE_URL from "../apiConfig";
import betterFitSocks from "../assets/better_fit_socks.png";

import "./HomePage.css";

export default function Home() {
  const navigate = useNavigate();
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const newArrivalsRef = useRef(null);

  const scrollNewArrivals = (dir) => {
    if (!newArrivalsRef.current) return;
    newArrivalsRef.current.scrollBy({
      left: dir * 340,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    fetch(`${API_BASE_URL}/products`)
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        setAllProducts(list);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
        setLoading(false);
      });

    fetch(`${API_BASE_URL}/categories`)
      .then((res) => res.json())
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Failed to fetch categories", err));
  }, []);

  const newArrivalProducts = React.useMemo(() => {
    return allProducts.filter((p) => Boolean(p.isNewArrival));
  }, [allProducts]);

  return (
    <div className="home" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Header />
      <Hero />

      {/* --- SECTION 2: NEW ARRIVALS --- */}
      <section className="new-arrivals-section container">
        <div className="new-arrivals-header">
          <h2 className="new-arrivals-title">NEW ARRIVALS</h2>
          {newArrivalProducts.length > 4 && (
            <div className="new-arrivals-controls">
              <button
                type="button"
                className="na-scroll-btn"
                onClick={() => scrollNewArrivals(-1)}
                aria-label="Scroll new arrivals left"
              >
                <FaChevronLeft size={13} />
              </button>
              <button
                type="button"
                className="na-scroll-btn"
                onClick={() => scrollNewArrivals(1)}
                aria-label="Scroll new arrivals right"
              >
                <FaChevronRight size={13} />
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <p className="new-arrivals-empty">Loading new arrivals...</p>
        ) : newArrivalProducts.length === 0 ? (
          <p className="new-arrivals-empty">No new arrivals added yet.</p>
        ) : (
          <div className="new-arrivals-grid" ref={newArrivalsRef}>
            {newArrivalProducts.map((product) => (
              <ProductCard key={product._id} product={product} variant="showcase" hideTag />
            ))}
          </div>
        )}
      </section>

      <CollectionGrid />

      {/* --- SECTION 4: CATEGORIES --- */}
      <section className="home-categories-section">
        <div className="home-categories-inner">
          <div className="home-categories-header">
            <h2 className="home-cat-title">Shop by Category</h2>
            <p className="home-cat-subtitle">
              Find the right grip and comfort engineered for every activity.
            </p>
          </div>

          <div className="home-categories-grid">
            {(categories.length > 0
              ? categories
              : [...new Set(allProducts.map((p) => p.category).filter(Boolean))].map(
                  (name) => ({ _id: name, name })
                )
            ).map((cat) => {
              const catProducts = allProducts.filter(
                (p) => (p.category || "").toLowerCase() === cat.name.toLowerCase()
              );
              const coverProduct = catProducts[0];

              return (
                <div
                  key={cat._id || cat.name}
                  className="home-category-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(`/category/${encodeURIComponent(cat.name)}`)}
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    navigate(`/category/${encodeURIComponent(cat.name)}`)
                  }
                >
                  <div className="home-category-img-wrap">
                    {coverProduct?.image ? (
                      <img
                        src={`${API_BASE_URL}${coverProduct.image}`}
                        alt={cat.name}
                        loading="lazy"
                      />
                    ) : (
                      <div className="home-category-fallback" />
                    )}
                    <div className="home-category-overlay" />
                  </div>
                  <div className="home-category-info">
                    <h3>{cat.name}</h3>
                    <span className="home-category-cta">
                      Explore <FaArrowRight size={11} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- PRE-FOOTER: YOUR FEET DESERVE A BETTER FIT --- */}
      <section className="better-fit-section">
        <div className="better-fit-inner">
          <div className="better-fit-copy">
            <h2 className="better-fit-headline">
              YOUR FEET DESERVE A <span>BETTER FIT!</span>
            </h2>
            <button
              type="button"
              className="better-fit-cta"
              onClick={() => navigate("/products")}
            >
              <span>SHOP OUR COLLECTION</span>
              <FaArrowRight size={13} />
            </button>
          </div>

          <div className="better-fit-visual">
            <div className="bf-pink-circle" aria-hidden="true" />
            <img
              src={betterFitSocks}
              alt="HighGrip non-skid ankle grip socks"
              className="bf-socks-img"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

