import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

const Header = () => {
  const { cart, clearCart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const nav = useNavigate();

  const handleLogout = () => { clearCart(); logout(); nav("/login"); };

  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">
          <span className="logo-badge" />
          <Link to="/">ShopSphere</Link>
        </div>

        <nav className="nav" aria-label="Primary">
          <Link to="http://localhost:3000/">Home</Link>
          <a href="#products">Shop</a>
          <a href="#testimonials">Reviews</a>
          {!user && <Link className="btn" to="/login">Login</Link>}
          {!user && <Link className="btn btn--primary" to="/signup">Sign Up</Link>}
          <Link className="btn" to="/cart">🛒 Cart ({cart.length})</Link>
          {user && (
            <>
              <span style={{fontWeight:600}}>Welcome, {user.username}</span>
              <button className="btn" onClick={handleLogout}>Logout</button>
            </>
          )}
        </nav>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen(v => !v)}
        >☰</button>
      </div>

      {open && (
        <div className="nav-drawer" onClick={() => setOpen(false)}>
          <Link to="http://localhost:3000/">Home</Link>
          <a href="#products">Shop</a>
          <a href="#testimonials">Reviews</a>
          {!user && <Link to="/login">Login</Link>}
          {!user && <Link to="/signup">Sign Up</Link>}
          <Link to="/cart">Cart ({cart.length})</Link>
          {user && <button onClick={handleLogout}>Logout</button>}
        </div>
      )}
    </header>
  );
};

export default Header;