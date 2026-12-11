import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import "../styles/home.css";

const API_URL = "https://shopnest-backend-143sgrsux-javaria2.vercel.app";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/products`);
        const data = await res.json();
        if (res.ok && Array.isArray(data)) {
          setProducts(data.slice(0, 4));
        } else {
          setProducts([]);
        }
      } catch (err) {
        console.error(err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="home-container">
      <div className="hero-banner">
        <div className="hero-content">
          <span className="hero-badge">⌚ Luxury & Smart Timepieces 2026</span>
          <h1>
            Timeless Precision On Your <span className="highlight">Wrist.</span>
          </h1>
          <p>
            Explore our exclusive collection of luxury chronographs, classic leather watches, and next-gen smartwatches crafted for modern style.
          </p>
          <div className="hero-buttons">
            <Link to="/shop" className="btn btn-primary">Explore Watches →</Link>
            <Link to="/shop" className="btn btn-secondary">New Arrivals</Link>
          </div>

          <div className="hero-stats">
            <div><strong>10k+</strong><span>Watch Enthusiasts</span></div>
            <div><strong>250+</strong><span>Luxury Models</span></div>
            <div><strong>2 Years</strong><span>Official Warranty</span></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow-circle"></div>
          <div className="floating-card">
            <img
              src="/ShopNest-hero.png"
              alt="Chronograph Classic Watch"
            />
            <div className="floating-info">
              <span className="tag">Limited Edition</span>
              <h4>Chronograph Classic Pro</h4>
              <p>$249.00</p>
            </div>
          </div>
        </div>
      </div>

      <h2>Featured Watches</h2>
      {loading ? (
        <div>Loading ...</div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;