import React from "react";

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" opacity=".7" />
    <path
      d="M7 12.5l3 3 7-7"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Introduction = () => (
  <section className="container intro-hero">
    <div className="intro-hero-inner">
      {/* Background image */}
      <img
        className="intro-hero-bg"
        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2400&auto=format&fit=crop"
        alt=""
        aria-hidden="true"
      />

      {/* Left copy */}
      <div className="intro-copy">
        <h1>
          We bring the<br />marketplace to you.
        </h1>
        <p>
          ShopSphere is crafted with performance and polish in mind—fast search,
          premium visuals, and buttery interactions. From curated drops to everyday
          essentials, discover products designed to delight.
        </p>
      </div>

      {/* Right glassy bullet card */}
      <div className="intro-points-card">
        <ul className="intro-points">
          <li>
            <span className="point-ico">
              <Check />
            </span>
            <span>Handpicked collections inspired by Flipkart, Amazon &amp; Myntra</span>
          </li>
          <li>
            <span className="point-ico">
              <Check />
            </span>
            <span>Persistent cart and blazing-fast browsing</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
);

export default Introduction;
