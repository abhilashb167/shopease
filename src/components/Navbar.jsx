
import React from "react";
import { Link, NavLink } from "react-router-dom";

import { useCart } from "../context/CartContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

import "./Navbar.css";

const Navbar = () => {
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-body-tertiary sticky-top shopease-navbar">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand shopease-brand" to="/">
          <i className="bi bi-bag-heart-fill me-2"></i>
          ShopEase
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation */}
        <div className="collapse navbar-collapse" id="mainNavbar">

          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                <i className="bi bi-house-door me-1"></i>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/products"
                end
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                <i className="bi bi-grid me-1"></i>
                Products
              </NavLink>
            </li>

          </ul>

          <div className="navbar-actions">

            {/* Theme Toggle */}
            <button
              className="navbar-icon-btn"
              onClick={toggleTheme}
              title="Toggle Theme"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <i className="bi bi-moon-stars-fill"></i>
              ) : (
                <i className="bi bi-sun-fill text-warning"></i>
              )}
            </button>

            {/* Cart */}
            <Link to="/cart" className="navbar-cart">
              <i className="bi bi-cart3"></i>
              <span>Cart</span>

              {totalItems > 0 && (
                <span className="cart-count">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Authentication */}
            {user ? (
              <div className="navbar-user">
                <span className="user-greeting">
                  <i className="bi bi-person-circle me-1"></i>
                  Hi, {user.name}
                </span>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={logout}
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="navbar-login">
                <i className="bi bi-person me-1"></i>
                Login
              </Link>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
