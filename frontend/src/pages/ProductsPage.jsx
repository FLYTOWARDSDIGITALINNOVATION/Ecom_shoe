import React, { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import API_BASE_URL from "../apiConfig";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import "./ProductsPage.css";

const ProductsPage = () => {
  const { categorySlug } = useParams();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get("q") || "");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categorySlug]);

  useEffect(() => {
    setSearchTerm(searchParams.get("q") || "");
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);

    Promise.all([
      fetch(`${API_BASE_URL}/products`).then((res) => res.json()),
      fetch(`${API_BASE_URL}/categories`).then((res) => res.json()),
    ])
      .then(([productsData, categoriesData]) => {
        if (!active) return;
        const safeProducts = Array.isArray(productsData) ? productsData : [];
        const safeCategories = Array.isArray(categoriesData) ? categoriesData : [];
        setProducts(safeProducts);
        setCategories(safeCategories);

        if (categorySlug) {
          const normalized = categorySlug.toLowerCase().replace(/-/g, " ");
          const match = safeCategories.find((c) =>
            c.name.toLowerCase().includes(normalized)
          );
          if (match) {
            setSelectedCategory(match.name);
          }
        } else {
          setSelectedCategory("All");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load products:", err);
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [categorySlug]);

  const visibleProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== "All") {
      list = list.filter(
        (p) => (p.category || "").toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      list = list.filter(
        (p) =>
          (p.name || "").toLowerCase().includes(q) ||
          (p.category || "").toLowerCase().includes(q) ||
          (p.tag || "").toLowerCase().includes(q)
      );
    }

    return list;
  }, [products, selectedCategory, searchTerm]);

  return (
    <div className="products-page">
      <Header onSearch={setSearchTerm} />

      <main className="products-page-main">
        <div className="products-page-header">
          <h1 className="products-page-title">
            {selectedCategory === "All" ? "All Products" : selectedCategory}
          </h1>
        </div>

        {loading ? (
          <div className="products-showcase-grid">
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className="product-skeleton-card">
                <div className="product-skeleton-img" />
                <div className="product-skeleton-line short" />
                <div className="product-skeleton-line" />
                <div className="product-skeleton-line half" />
              </div>
            ))}
          </div>
        ) : visibleProducts.length === 0 ? (
          <div className="products-empty-state">
            <h3>No products found</h3>
            <p>Try clearing your search or selecting another category.</p>
            {selectedCategory !== "All" && (
              <button
                type="button"
                className="products-reset-btn"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchTerm("");
                }}
              >
                Show All Products
              </button>
            )}
          </div>
        ) : (
          <div className="products-showcase-grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                variant="showcase"
              />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProductsPage;
