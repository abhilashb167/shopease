
import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const { data, loading, error } = useFetch(
    'https://dummyjson.com/products?limit=8&select=id,title,description,price,discountPercentage,rating,thumbnail,category,brand'
  );

  const featuredCategories = [
    {
      name: 'Beauty',
      slug: 'beauty',
      icon: 'bi-stars',
      description: 'Beauty essentials for every day',
      color: '#fce7f3'
    },
    {
      name: 'Fragrances',
      slug: 'fragrances',
      icon: 'bi-droplet-half',
      description: 'Discover your signature scent',
      color: '#e0f2fe'
    },
    {
      name: 'Furniture',
      slug: 'furniture',
      icon: 'bi-lamp',
      description: 'Make your home beautiful',
      color: '#fef3c7'
    },
    {
      name: 'Groceries',
      slug: 'groceries',
      icon: 'bi-basket',
      description: 'Everyday essentials made easy',
      color: '#dcfce7'
    }
  ];

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="home-hero">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6 hero-content">
              <span className="hero-tag">
                <i className="bi bi-stars me-2"></i>
                YOUR ONE-STOP SHOPPING DESTINATION
              </span>

              <h1>
                Discover Products
                <span> You'll Love.</span>
              </h1>

              <p>
                Explore amazing collections, discover everyday essentials
                and enjoy a smarter shopping experience with ShopEase.
              </p>

              <div className="hero-buttons">
                <Link to="/products" className="btn hero-primary-btn">
                  Shop Now
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>

                <Link to="/products" className="btn hero-secondary-btn">
                  Explore Collection
                </Link>
              </div>

              <div className="hero-features">
                <div>
                  <i className="bi bi-truck"></i>
                  <span>Easy Shopping</span>
                </div>
                <div>
                  <i className="bi bi-shield-check"></i>
                  <span>Secure Shopping</span>
                </div>
                <div>
                  <i className="bi bi-tag"></i>
                  <span>Great Deals</span>
                </div>
              </div>
            </div>

            <div className="col-lg-6 hero-image-column">
              <div className="hero-image-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=900"
                  alt="Shopping bags and shopping products"
                  className="hero-image"
                />

                <div className="hero-floating-card">
                  <i className="bi bi-bag-check-fill"></i>
                  <div>
                    <strong>Happy Shopping!</strong>
                    <small>Everything in one place</small>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container benefits-section">
        <div className="row g-3">

          <div className="col-6 col-lg-3">
            <div className="benefit-card">
              <i className="bi bi-truck"></i>
              <div>
                <h6>Easy Delivery</h6>
                <small>Convenient shopping</small>
              </div>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="benefit-card">
              <i className="bi bi-credit-card"></i>
              <div>
                <h6>Secure Payment</h6>
                <small>Safe transactions</small>
              </div>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="benefit-card">
              <i className="bi bi-gift"></i>
              <div>
                <h6>Great Offers</h6>
                <small>Explore amazing deals</small>
              </div>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="benefit-card">
              <i className="bi bi-headset"></i>
              <div>
                <h6>Customer Support</h6>
                <small>We're here to help</small>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Categories Section */}
      <section className="container home-section">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">EXPLORE COLLECTIONS</span>
            <h2>Shop by Category</h2>
            <p>Find exactly what you are looking for.</p>
          </div>

          <Link to="/products" className="section-link">
            View All <i className="bi bi-arrow-right"></i>
          </Link>
        </div>

        <div className="row g-4">
          {featuredCategories.map((cat) => (
            <div className="col-6 col-md-3" key={cat.slug}>
              <Link
                to={`/products?category=${cat.slug}`}
                className="category-card"
                style={{ '--category-color': cat.color }}
              >
                <div className="category-icon">
                  <i className={`bi ${cat.icon}`}></i>
                </div>

                <h5>{cat.name}</h5>
                <p>{cat.description}</p>

                <span className="category-explore">
                  Explore <i className="bi bi-arrow-right"></i>
                </span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container home-section">

          <div className="section-heading">
            <div>
              <span className="section-subtitle">HANDPICKED FOR YOU</span>
              <h2>Featured Products</h2>
              <p>Discover some of our popular products.</p>
            </div>

            <Link to="/products" className="section-link">
              View All <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary"></div>
              <p className="mt-3">Loading amazing products...</p>
            </div>
          )}

          {error && (
            <div className="alert alert-danger">
              Unable to load products. Please try again later.
            </div>
          )}

          {!loading && !error && (
            <div className="row g-4">
              {data?.products?.map((product) => (
                <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Promotional Banner */}
      <section className="container promotion-section">
        <div className="promotion-banner">
          <div>
            <span>MAKE EVERY PURCHASE SPECIAL</span>
            <h2>Your Next Favourite Find Is Waiting!</h2>
            <p>
              Browse our collection and discover products that make
              everyday shopping exciting.
            </p>

            <Link to="/products" className="btn promotion-btn">
              Start Shopping <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>

          <i className="bi bi-bag-heart-fill promotion-icon"></i>
        </div>
      </section>

      {/* Why ShopEase */}
      <section className="container home-section why-section">
        <div className="text-center mb-5">
          <span className="section-subtitle">THE SHOEASE EXPERIENCE</span>
          <h2>Why Shop With Us?</h2>
          <p>Making your shopping experience simple and enjoyable.</p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="why-card">
              <i className="bi bi-collection"></i>
              <h5>Wide Collection</h5>
              <p>
                Explore different categories and discover products
                for your everyday needs.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="why-card">
              <i className="bi bi-heart"></i>
              <h5>Shopping Made Easy</h5>
              <p>
                Find your favourite products with simple navigation
                and an easy shopping experience.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="why-card">
              <i className="bi bi-stars"></i>
              <h5>Discover More</h5>
              <p>
                Explore new collections, popular products and
                exciting finds all in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
