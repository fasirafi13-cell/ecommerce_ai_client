import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/home" className="nav-logo">
          <span className="logo-text">ShopNow</span>
        </Link>

        <div className="nav-links">
          <Link to="/home" className="nav-link" title="Home">
            🏠
          </Link>
          <Link to="/categories" className="nav-link" title="Categories">
            📂
          </Link>
          <Link to="/shop" className="nav-link" title="Shop">
            🛒
          </Link>
          <Link to="/cart" className="nav-link cart-link" title="Cart">
            🛍️
            {cart.itemCount > 0 && (
              <span className="cart-count">{cart.itemCount}</span>
            )}
          </Link>
        </div>

        <div className="nav-auth">
          {user ? (
            <div className="user-menu">
              <span className="user-name">Hello, {user.fullName.split(' ')[0]}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="auth-link">Login</Link>
              <Link to="/signup" className="auth-link signup">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;