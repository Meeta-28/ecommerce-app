import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const { cart, clearCart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    clearCart();
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      {/* Left side (Logo / Home) */}
      <div className="logo">
        <Link to="/">MyShop</Link>
      </div>

      {/* Right side (Links) */}
      <nav className="nav-links">
        <Link to="/cart">Cart ({cart.length})</Link>

        {user ? (
          <>
            <span className="welcome">Welcome, {user.username}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;


