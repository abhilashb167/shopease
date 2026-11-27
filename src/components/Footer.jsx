import React from 'react';

const Footer = () => {
  return (
    <footer className="py-4 mt-5 border-top bg-body-tertiary text-center text-muted">
      <div className="container">
        <p className="mb-0 small">
          &copy; {new Date().getFullYear()} ShopEase Retail Store. Built with React & Bootstrap 5.
        </p>
      </div>
    </footer>
  );
};

export default Footer;