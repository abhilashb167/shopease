
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

import {
  formatINR,
  getExchangeRate
} from "../utils/currency.js";

import "./Cart.css";

const Cart = () => {
  const {
    cart,
    dispatch,
    totalItems,
    subtotal,
    tax,
    total
  } = useCart();

  const displayPrice = (price) => {
    return formatINR(price * getExchangeRate());
  };

  const handleRemove = (id) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: id
    });
  };

  const handleIncrease = (id) => {
    dispatch({
      type: "INCREASE_QTY",
      payload: id
    });
  };

  const handleDecrease = (id) => {
    dispatch({
      type: "DECREASE_QTY",
      payload: id
    });
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      dispatch({
        type: "CLEAR_CART"
      });
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container cart-page">
        <div className="empty-cart">

          <i className="bi bi-cart-x empty-cart-icon"></i>

          <h2>Your Cart is Empty</h2>

          <p>
            You haven't added any products to your cart yet.
          </p>

          <Link
            to="/products"
            className="btn btn-primary"
          >
            <i className="bi bi-shop me-2"></i>
            Continue Shopping
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">

      <div className="cart-header">
        <div>
          <h2>Shopping Cart</h2>
          <p>
            You have {totalItems} item(s) in your cart.
          </p>
        </div>

        <button
          className="btn btn-outline-danger"
          onClick={handleClearCart}
        >
          <i className="bi bi-trash me-2"></i>
          Clear Cart
        </button>
      </div>

      <div className="row">

        <div className="col-lg-8">

          {cart.map((item) => (

            <div className="cart-item" key={item.id}>

              <div className="cart-product-image">

                <Link to={`/products/${item.id}`}>
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                  />
                </Link>

              </div>

              <div className="cart-product-details">

                <Link
                  to={`/products/${item.id}`}
                  className="cart-product-title"
                >
                  {item.title}
                </Link>

                {item.brand && (
                  <p className="cart-product-meta">
                    Brand: {item.brand}
                  </p>
                )}

                <p className="cart-product-meta">
                  Category: {item.category}
                </p>

                <div className="cart-product-price">
                  {displayPrice(item.price)}
                </div>

                <div className="quantity-controls">

                  <button
                    className="quantity-btn"
                    onClick={() => handleDecrease(item.id)}
                    disabled={item.quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    <i className="bi bi-dash"></i>
                  </button>

                  <span className="quantity-value">
                    {item.quantity}
                  </span>

                  <button
                    className="quantity-btn"
                    onClick={() => handleIncrease(item.id)}
                    disabled={item.quantity >= item.stock}
                    aria-label="Increase quantity"
                  >
                    <i className="bi bi-plus"></i>
                  </button>

                </div>

              </div>

              <div className="cart-item-actions">

                <div className="cart-item-subtotal">
                  {displayPrice(item.price * item.quantity)}
                </div>

                <button
                  className="remove-item-btn"
                  onClick={() => handleRemove(item.id)}
                >
                  <i className="bi bi-trash me-1"></i>
                  Remove
                </button>

              </div>

            </div>

          ))}

          <div className="cart-footer-actions">

            <Link
              to="/products"
              className="btn btn-outline-primary"
            >
              <i className="bi bi-arrow-left me-2"></i>
              Continue Shopping
            </Link>

          </div>

        </div>

        <div className="col-lg-4">

          <div className="cart-summary">

            <h4>Order Summary</h4>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{displayPrice(subtotal)}</span>
            </div>

            <div className="summary-row">
              <span>Tax (8%)</span>
              <span>{displayPrice(tax)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-shipping">
                FREE
              </span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total Amount</span>
              <strong>{displayPrice(total)}</strong>
            </div>

            <Link
              to="/checkout"
              className="btn btn-primary checkout-btn"
            >
              Proceed to Checkout
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>

            <div className="secure-checkout">
              <i className="bi bi-shield-check"></i>
              Secure Shopping Experience
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Cart;
