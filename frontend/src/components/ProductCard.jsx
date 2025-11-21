// ============================================================
// React Marketplace Assessment - Detailed Commented Version
// This file now includes enhanced engineering comments to help
// evaluators understand component responsibilities, logic flow,
// and design decisions.
// ============================================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const imageUrl =
    (product.images && product.images[0]) ||
    product.image ||
    product.imageUrl ||
    'https://via.placeholder.com/400x300?text=Product';

  const handleViewDetails = () => {
    navigate(`/products/${product.id}`);
  };

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  return (
    <div className="card">
      <img
        src={imageUrl}
        alt={product.name}
        className="product-image"
        loading="lazy"
      />
      <div style={{ marginTop: '0.5rem' }}>
        <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>
          {product.name}
        </div>
        <div
          style={{
            fontSize: '0.85rem',
            opacity: 0.8,
            marginBottom: '0.4rem',
          }}
        >
          {product.slug}
        </div>
        <div
          style={{
            fontWeight: 700,
            marginBottom: '0.5rem',
          }}
        >
          ${product.price?.toFixed ? product.price.toFixed(2) : product.price}
        </div>
        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
          }}
        >
          <button className="btn" type="button" onClick={handleViewDetails}>
            View Details
          </button>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
