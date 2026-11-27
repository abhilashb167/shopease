
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

import {
  formatINR,
  getExchangeRate
} from "../utils/currency.js";

const ProductDetails = () => {
  const { id } = useParams();
  const { dispatch, totalItems } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");
  const [added, setAdded] = useState(false);
  const [rate, setRate] = useState(getExchangeRate());

  // Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        setQuantity(1);
        setAdded(false);

        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        setProduct(data);
        setSelectedImage(data.thumbnail);

      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Update exchange rate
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

  // Currency formatting
  const displayPrice = (price) => {
  return formatINR(price * rate);
};

  // Increase quantity
  const increaseQuantity = () => {
    if (quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  // Decrease quantity
  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  // Add product to cart
  const handleAddToCart = () => {
    dispatch({
      type: "ADD_TO_CART",
      payload: {
        ...product,
        quantity
      }
    });

    setAdded(true);
  };

  // Loading
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-3">Loading product details...</p>
      </div>
    );
  }

  // Error
  if (error || !product) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          {error || "Product not found"}
        </div>

        <Link to="/products" className="btn btn-primary">
          Back to Products
        </Link>
      </div>
    );
  }

  const discount = Math.round(
    product.discountPercentage || 0
  );

  const originalPrice =
  product.discountPercentage > 0
    ? product.price / (
        1 - product.discountPercentage / 100
      )
    : null;

  const images =
    product.images?.length > 0
      ? product.images
      : [product.thumbnail];

  return (
    <div className="container product-details-page py-4">

      {/* Breadcrumb */}
      <div className="product-breadcrumb mb-4">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Products</Link>
        <span>/</span>
        <span>{product.title}</span>
      </div>

      <div className="row g-5">

        {/* Product Images */}
        <div className="col-lg-6">

          <div className="details-image-wrapper">

            {discount > 0 && (
              <span className="details-discount">
                {discount}% OFF
              </span>
            )}

            <img
              src={selectedImage || product.thumbnail}
              alt={product.title}
              className="details-main-image"
            />

          </div>

          {/* Image Gallery */}
          <div className="details-gallery">

            {images.map((image, index) => (
              <button
                key={index}
                className={`gallery-thumbnail ${
                  selectedImage === image ? "active" : ""
                }`}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                />
              </button>
            ))}

          </div>

        </div>

        {/* Product Information */}
        <div className="col-lg-6">

          <span className="details-category">
            {product.category}
          </span>

          <h2 className="details-title">
            {product.title}
          </h2>

          <p className="details-brand">
            Brand: {product.brand || "N/A"}
          </p>

          {/* Rating */}
          <div className="details-rating">

            <i className="bi bi-star-fill text-warning"></i>

            <strong>
              {product.rating?.toFixed(1) || "N/A"}
            </strong>

            <span>
              ({product.reviews?.length || 0} reviews)
            </span>

          </div>

          {/* Price */}
          <div className="details-price-wrapper">

            <h3 className="details-price">
              {displayPrice(product.price)}
            </h3>

            {originalPrice && (
              <>
                <span className="details-original-price">
                  {displayPrice(originalPrice)}
                </span>

                <span className="details-savings">
                  Save {discount}%
                </span>
              </>
            )}

          </div>

          {/* Description */}
          <div className="details-description">
            <h5>Product Description</h5>
            <p>{product.description}</p>
          </div>

          {/* Product Information */}
          <div className="details-info">

            <p>
              <strong>Category:</strong>
              <span>{product.category}</span>
            </p>

            <p>
              <strong>Brand:</strong>
              <span>{product.brand || "N/A"}</span>
            </p>

            <p>
              <strong>SKU:</strong>
              <span>{product.sku || "N/A"}</span>
            </p>

            <p>
              <strong>Availability:</strong>
              <span className={
                product.stock > 0
                  ? "text-success"
                  : "text-danger"
              }>
                {product.stock > 0
                  ? `${product.stock} available`
                  : "Out of stock"}
              </span>
            </p>

          </div>

          {/* Quantity */}
          {product.stock > 0 && (
            <div className="details-quantity">

              <strong>Quantity:</strong>

              <div className="quantity-controls">

                <button
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                >
                  <i className="bi bi-dash"></i>
                </button>

                <span>{quantity}</span>

                <button
                  onClick={increaseQuantity}
                  disabled={quantity >= product.stock}
                >
                  <i className="bi bi-plus"></i>
                </button>

              </div>

            </div>
          )}

          {/* Add to Cart */}
          <div className="details-actions">

            <button
              className={`btn btn-lg ${
                added ? "btn-success" : "btn-primary"
              }`}
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
            >

              <i className={`bi ${
                added
                  ? "bi-check-circle"
                  : "bi-cart-plus"
              } me-2`}></i>

              {product.stock <= 0
                ? "Out of Stock"
                : added
                  ? "Added to Cart"
                  : "Add to Cart"}

            </button>

            <Link
              to="/cart"
              className="btn btn-outline-primary btn-lg"
            >
              <i className="bi bi-cart3 me-2"></i>
              View Cart ({totalItems})
            </Link>

          </div>

          {/* Continue Shopping */}
          <div className="mt-4">
            <Link to="/products">
              <i className="bi bi-arrow-left me-2"></i>
              Continue Shopping
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductDetails;
