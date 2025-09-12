import React, { useEffect, useState } from "react";
import API from "../api/api";
import ProductCard from "./ProductCard";
import Hero from "./Hero";
import Introduction from "./Introduction";
import Testimonials from "./Testimonials";
import Footer from "./Footer";

const ProductList = () => {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await API.get("/items");
        const placeholders = [
          "https://images.unsplash.com/photo-1510552776732-01acc9a4e0a5?q=80&w=1400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1400&auto=format&fit=crop",
        ];
        const data = res.data.map((p, i) => ({
          ...p,
          imageUrl: p.imageUrl || placeholders[i % placeholders.length],
          badge: p.badge || (i % 3 === 0 ? "New" : i % 5 === 0 ? "Sale" : null),
        }));
        setItems(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // live filtering; "Apply" just forces a re-render if you want the click
  const apply = () => setItems((s) => [...s]);

  const filtered = items.filter((p) => {
    const nameHit = q ? p.name.toLowerCase().includes(q.toLowerCase()) : true;
    const catHit = cat ? p.category === cat : true;
    const minHit = min ? p.price >= Number(min) : true;
    const maxHit = max ? p.price <= Number(max) : true;
    return nameHit && catHit && minHit && maxHit;
  });

  return (
    <>
      {/* HERO + FEATURES (sit above the list) */}
      <Hero />

      {/* FILTERS + PROMO + GRID */}
      <section className="container section">
        {/* Filters */}
        <div className="filters" role="region" aria-label="Filters">
          <input
            className="input"
            placeholder="Search products..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select
            className="select"
            value={cat}
            onChange={(e) => setCat(e.target.value)}
          >
            <option value="">All</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Footwear">Footwear</option>
            <option value="Accessories">Accessories</option>
          </select>
          <input
            className="input"
            type="number"
            placeholder="Min"
            value={min}
            onChange={(e) => setMin(e.target.value)}
          />
          <input
            className="input"
            type="number"
            placeholder="Max"
            value={max}
            onChange={(e) => setMax(e.target.value)}
          />
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn--brand" onClick={apply}>
              Apply
            </button>
            <button
              className="btn"
              onClick={() => {
                setQ("");
                setCat("");
                setMin("");
                setMax("");
              }}
            >
              Reset
            </button>
          </div>
        </div>

        {/* Promo banner */}
        <div className="promo">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2000&auto=format&fit=crop"
            alt="Limited-Time Audio Festival"
          />
          <div className="promo-cap">
            <h3>Limited-Time Audio Festival</h3>
            <p>Top-rated headphones & speakers. Extra 10% off at checkout.</p>
          </div>
        </div>

        {/* Grid */}
        <div id="products" className="product-list">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div className="product-card" key={`sk-${i}`}>
                  <div
                    className="skeleton"
                    style={{ height: 220, borderRadius: 16 }}
                  />
                </div>
              ))
            : filtered.map((p) => (
                <ProductCard key={p._id || p.id || p.name + Math.random()} product={p} />
              ))}
        </div>
      </section>

      {/* INTRO + TESTIMONIALS + FOOTER */}
      <Introduction />
      <Testimonials />
      <Footer />
    </>
  );
};

export default ProductList;
