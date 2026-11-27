
import React from "react";
import {
  Link,
  useLocation,
  Navigate
} from "react-router-dom";

import { formatINR } from "../utils/currency.js";

import "./OrderSuccess.css";

const OrderSuccess = () => {
  const location = useLocation();

  const order =
    location.state?.order ||
    JSON.parse(
      localStorage.getItem("shopease_last_order") || "null"
    );

  if (!order) {
    return <Navigate to="/products" replace />;
  }

  const displayPrice = (price) => {
    return formatINR(
      price * (order.currencyRate || 1)
    );
  };

  const orderDate = new Date(
    order.orderDate
  ).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  });

  return (
    <div className="container order-success-page">

      {/* Success Message */}

      <div className="success-header">

        <div className="success-icon">
          <i className="bi bi-check-lg"></i>
        </div>

        <h2>Thank You for Your Order!</h2>

        <p>
          Your order has been successfully placed.
          We appreciate your shopping with ShopEase.
        </p>

        <div className="order-number">
          Order ID: <strong>{order.orderId}</strong>
        </div>

      </div>

      <div className="row justify-content-center">

        <div className="col-lg-9">

          {/* Order Information */}

          <div className="order-info-card">

            <h4>Order Information</h4>

            <div className="order-info-grid">

              <div>
                <small>Order Number</small>
                <strong>{order.orderId}</strong>
              </div>

              <div>
                <small>Order Date</small>
                <strong>{orderDate}</strong>
              </div>

              <div>
                <small>Order Status</small>
                <strong className="text-success">
                  {order.orderStatus}
                </strong>
              </div>

              <div>
                <small>Payment Method</small>
                <strong>
                  {order.paymentMethod === "COD"
                    ? "Cash on Delivery"
                    : order.paymentMethod === "UPI"
                      ? "UPI (Demo)"
                      : "Card (Demo)"}
                </strong>
              </div>

              <div>
                <small>Payment Status</small>
                <strong>{order.paymentStatus}</strong>
              </div>

            </div>

          </div>

          {/* Customer Information */}

          <div className="order-info-card">

            <h4>
              <i className="bi bi-person me-2"></i>
              Delivery Information
            </h4>

            <div className="customer-details">

              <strong>{order.customer.fullName}</strong>

              <p>{order.customer.email}</p>

              <p>{order.customer.phone}</p>

              <p>
                {order.customer.address},
                {" "}{order.customer.city},
                {" "}{order.customer.state}
                {" - "}{order.customer.pincode}
              </p>

            </div>

          </div>

          {/* Purchased Products */}

          <div className="order-info-card">

            <h4>
              <i className="bi bi-bag-check me-2"></i>
              Ordered Products
            </h4>

            {order.items.map((item) => (

              <div
                className="success-product"
                key={item.id}
              >

                <img
                  src={item.thumbnail}
                  alt={item.title}
                />

                <div className="success-product-info">

                  <strong>{item.title}</strong>

                  <small>
                    Quantity: {item.quantity}
                  </small>

                  <span>
                    {displayPrice(
                      item.price * item.quantity
                    )}
                  </span>

                </div>

              </div>

            ))}

          </div>

          {/* Final Summary */}

          <div className="order-info-card">

            <h4>Payment Summary</h4>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{order.totalItems}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{displayPrice(order.subtotal)}</span>
            </div>

            <div className="summary-row">
              <span>Tax (8%)</span>
              <span>{displayPrice(order.tax)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span className="text-success">FREE</span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total Paid / Payable</span>
              <strong>
                {displayPrice(order.total)}
              </strong>
            </div>

            {order.paymentMethod === "COD" && (
              <p className="text-muted small">
                Please pay the amount when your order is delivered.
              </p>
            )}

          </div>

          {/* Navigation */}

          <div className="success-actions">

            <Link
              to="/products"
              className="btn btn-primary"
            >
              <i className="bi bi-shop me-2"></i>
              Continue Shopping
            </Link>

            <Link
              to="/"
              className="btn btn-outline-primary"
            >
              Go to Home
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
};

export default OrderSuccess;
