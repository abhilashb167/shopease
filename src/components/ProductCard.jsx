
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

import {
  formatINR,
  getExchangeRate
} from "../utils/currency.js";

import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { dispatch, cart } = useCart();

  const [rate, setRate] = useState(getExchangeRate());

  const added = cart.some(
    (item) => item.id === product.id
  );

  useEffect(() => {
    const updateRate = () => {
      setRate(getExchangeRate());
    };

    window.addEventListener(
      "currency-rate-updated",
      updateRate
    );

    return () => {
      window.removeEventListener(
        "currency-rate-updated",
        updateRate
      );
    };
  }, []);

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_TO_CART",
      payload: {
        ...product,
        quantity: 1
      }
    });
  };

  const discount = Math.round(
    product.discountPercentage || 0
  );

  const originalPrice =
    discount > 0
      ? product.price / (
          1 - (product.discountPercentage / 100)
        )
      : null;

  const displayPrice = (price) =>
    formatINR(price * rate);

  return (
    <div className="card product-card h-100">

      <div className="product-image-wrapper">

        {discount > 0 && (
          <span className="product-discount">
            {discount}% OFF
          </span>
        )}

        <Link to={`/products/${product.id}`}>
          <img
            src={product.thumbnail}
            className="product-image"
            alt={product.title}
            loading="lazy"
          />
        </Link>

      </div>

      <div className="card-body d-flex flex-column">

        <span className="product-category">
          {product.category}
        </span>

        <Link
          to={`/products/${product.id}`}
          className="product-title-link"
        >
          <h6 className="product-title">
            {product.title}
          </h6>
        </Link>

        {product.brand && (
          <small className="text-muted mb-2">
            Brand: {product.brand}
          </small>
        )}

        {product.rating != null && (
          <div className="product-rating">
            <i className="bi bi-star-fill"></i>
            <span>{product.rating.toFixed(1)}</span>
            <small className="text-muted"> / 5</small>
          </div>
        )}

        <div className="product-price">

          <span className="current-price">
            {displayPrice(product.price)}
          </span>

          {originalPrice && (
            <span className="original-price">
              {displayPrice(originalPrice)}
            </span>
          )}

        </div>

        <div className="product-actions mt-auto">

          <Link
            to={`/products/${product.id}`}
            className="btn btn-outline-primary w-100"
          >
            <i className="bi bi-eye me-2"></i>
            View Details
          </Link>

          <button
            className={`btn w-100 ${
              added ? "btn-success" : "btn-primary"
            }`}
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
          >
            <i
              className={`bi ${
                added
                  ? "bi-check-circle"
                  : "bi-cart-plus"
              } me-2`}
            ></i>

            {product.stock <= 0
              ? "Out of Stock"
              : added
                ? "Added to Cart"
                : "Add to Cart"}
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProductCard;
