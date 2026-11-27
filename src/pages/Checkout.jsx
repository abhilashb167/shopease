
import React, { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";

import { useCart } from "../context/CartContext.jsx";

import {
  formatINR,
  getExchangeRate
} from "../utils/currency.js";

import "./Checkout.css";

const Checkout = () => {
  const {
    cart,
    dispatch,
    totalItems,
    subtotal,
    tax,
    total
  } = useCart();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [error, setError] = useState("");

  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const displayPrice = (price) => {
    return formatINR(price * getExchangeRate());
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setError("");

    const order = {
      orderId: "SE" + Date.now(),
      customer: { ...formData },
      items: cart.map((item) => ({ ...item })),
      totalItems,
      subtotal,
      tax,
      total,
      currencyRate: getExchangeRate(),
      paymentMethod,
      paymentStatus:
        paymentMethod === "COD"
          ? "Pending - Cash on Delivery"
          : "Demo payment - Not processed",
      orderStatus: "Order Placed",
      orderDate: new Date().toISOString()
    };

    try {
      localStorage.setItem(
        "shopease_last_order",
        JSON.stringify(order)
      );

      dispatch({
        type: "CLEAR_CART"
      });

      navigate("/order-success", {
        state: { order }
      });

    } catch (err) {
      setError("Unable to save your order. Please try again.");
    }
  };

  return (
    <div className="container checkout-page py-4">

      <div className="checkout-heading">
        <h2>Checkout</h2>
        <p>Complete your details to place your order.</p>
      </div>

      <div className="row g-4">

        {/* Customer Details */}

        <div className="col-lg-7">

          <form onSubmit={handlePlaceOrder}>

            <div className="checkout-card">

              <h4>
                <i className="bi bi-person-circle me-2"></i>
                Customer Information
              </h4>

              <div className="mb-3">
                <label className="form-label">
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  className="form-control"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="example@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    className="form-control"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    autoComplete="tel"
                    title="Enter a valid 10-digit Indian mobile number"
                    required
                  />
                </div>

              </div>

            </div>

            {/* Delivery Address */}

            <div className="checkout-card">

              <h4>
                <i className="bi bi-geo-alt me-2"></i>
                Delivery Address
              </h4>

              <div className="mb-3">
                <label className="form-label">
                  Full Address
                </label>

                <textarea
                  name="address"
                  className="form-control"
                  rows="3"
                  placeholder="House number, street, area..."
                  value={formData.address}
                  onChange={handleChange}
                  autoComplete="street-address"
                  required
                />
              </div>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    className="form-control"
                    placeholder="Enter city"
                    value={formData.city}
                    onChange={handleChange}
                    autoComplete="address-level2"
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    State
                  </label>

                  <input
                    type="text"
                    name="state"
                    className="form-control"
                    placeholder="Enter state"
                    value={formData.state}
                    onChange={handleChange}
                    autoComplete="address-level1"
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    PIN Code
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    className="form-control"
                    placeholder="6-digit PIN code"
                    value={formData.pincode}
                    onChange={handleChange}
                    pattern="[0-9]{6}"
                    maxLength={6}
                    autoComplete="postal-code"
                    required
                  />
                </div>

              </div>

            </div>

            {/* Payment Method */}

            <div className="checkout-card">

              <h4>
                <i className="bi bi-credit-card me-2"></i>
                Payment Method
              </h4>

              <label className="payment-option">

                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />

                <span>
                  <strong>Cash on Delivery</strong>
                  <small>
                    Pay when your order is delivered.
                  </small>
                </span>

              </label>

              <label className="payment-option">

                <input
                  type="radio"
                  name="payment"
                  value="UPI"
                  checked={paymentMethod === "UPI"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />

                <span>
                  <strong>UPI Payment (Demo)</strong>
                  <small>
                    Payment gateway integration required.
                  </small>
                </span>

              </label>

              <label className="payment-option">

                <input
                  type="radio"
                  name="payment"
                  value="CARD"
                  checked={paymentMethod === "CARD"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />

                <span>
                  <strong>Credit / Debit Card (Demo)</strong>
                  <small>
                    Payment gateway integration required.
                  </small>
                </span>

              </label>

            </div>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary place-order-btn"
            >
              Place Order
              <i className="bi bi-arrow-right ms-2"></i>
            </button>

          </form>

        </div>

        {/* Order Summary */}

        <div className="col-lg-5">

          <div className="checkout-summary">

            <h4>Order Summary</h4>

            <p className="text-muted">
              {totalItems} item(s) in your order
            </p>

            {cart.map((item) => (

              <div
                className="checkout-product"
                key={item.id}
              >

                <img
                  src={item.thumbnail}
                  alt={item.title}
                />

                <div className="checkout-product-info">

                  <strong>{item.title}</strong>

                  <small>
                    Quantity: {item.quantity}
                  </small>

                  <span>
                    {displayPrice(item.price * item.quantity)}
                  </span>

                </div>

              </div>

            ))}

            <hr />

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
              <span className="text-success">FREE</span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total Amount</span>
              <strong>{displayPrice(total)}</strong>
            </div>

            <Link
              to="/cart"
              className="back-to-cart"
            >
              <i className="bi bi-arrow-left me-2"></i>
              Back to Cart
            </Link>

            <div className="secure-checkout">
              <i className="bi bi-shield-check"></i>
              Your order information is saved locally in this demo.
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Checkout;
