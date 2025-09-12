import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const formatINR = (n) =>
  `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(
    Number(n || 0)
  )}`;

const Star = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="#f4b400" aria-hidden="true">
    <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 15.8 4.8 17.6l1-5.8L1.6 7.7l5.8-.8L10 1.6z"/>
  </svg>
);

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const rating =
    product.rating || product.stars || product.ratingValue || 4.7;

  return (
    <article className="product-card product-feature">
      {/* media */}
      <div className="p-media">
        {product.badge && <span className="badge">{product.badge}</span>}
        <img src={product.imageUrl} alt={product.name} loading="lazy" />
        <div className="p-overlay">{product.name}</div>
      </div>

      {/* body */}
      <div className="p-body">
        <div className="p-row">
          <h3 className="p-title">{product.name}</h3>
          <div className="p-price">{formatINR(product.price)}</div>
        </div>

        <div className="p-meta">
          <span className="p-cat">{product.category || "—"}</span>
          <span className="p-dot">•</span>
          <span className="p-rating"><Star /> {rating}</span>
        </div>
      </div>

      {/* call to action */}
      <div className="p-action">
        <button className="btn btn--brand btn-block" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
