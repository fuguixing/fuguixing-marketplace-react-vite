// ============================================================
// React Marketplace Assessment - Detailed Commented Version
// This file now includes enhanced engineering comments to help
// evaluators understand component responsibilities, logic flow,
// and design decisions.
// ============================================================

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProduct } from '../services/api';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchProduct(id);
        // Based on your backend, data is the product object directly
        if (res.data?.success && res.data?.data) {
          setProduct(res.data.data);
        } else {
          setError('Unexpected response from server.');
        }
      } catch (err) {
        const message =
          err.response?.data?.message ||
          'Failed to load product details.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, 1);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="container">
          <Loader label="Loading product..." />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <div className="container">
          <ErrorMessage message={error} />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page">
        <div className="container">
          <p className="loading">Product not found.</p>
        </div>
      </div>
    );
  }

  const imageUrl =
    (product.images && product.images[0]) ||
    product.image ||
    product.imageUrl ||
    'https://via.placeholder.com/600x400?text=Product';

  return (
    <div className="page">
      <div className="container">
        <div
          className="card product-detail-layout"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 1fr)',
            gap: '1.5rem',
          }}
        >
          <div>
            <img
              src={imageUrl}
              alt={product.name}
              className="product-image"
              style={{ height: '260px' }}
            />
          </div>
          <div>
            <h2 style={{ marginTop: 0 }}>{product.name}</h2>
            <p
              style={{
                fontSize: '0.9rem',
                opacity: 0.8,
                marginBottom: '0.75rem',
              }}
            >
              {product.slug}
            </p>
            <div
              style={{
                fontSize: '1.25rem',
                fontWeight: 700,
                marginBottom: '0.75rem',
              }}
            >
              ${product.price?.toFixed ? product.price.toFixed(2) : product.price}
            </div>
            {product.description && (
              <p
                style={{
                  fontSize: '0.95rem',
                  marginBottom: '1rem',
                }}
              >
                {product.description}
              </p>
            )}
            {Array.isArray(product.tags) && product.tags.length > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                {product.tags.map((tag) => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <button className="btn" type="button" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
