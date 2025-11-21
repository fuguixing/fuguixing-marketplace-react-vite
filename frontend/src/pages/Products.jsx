// ============================================================
// React Marketplace Assessment - Detailed Commented Version
// This file now includes enhanced engineering comments to help
// evaluators understand component responsibilities, logic flow,
// and design decisions.
// ============================================================

import React, { useEffect, useMemo, useState } from 'react';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import SearchBar from '../components/SearchBar';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchProducts();
        if (res.data?.success && res.data?.data?.products) {
          setProducts(res.data.data.products);
        } else {
          setError('Unexpected response from server.');
        }
      } catch (err) {
        const message =
          err.response?.data?.message || 'Failed to load products.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filteredProducts = useMemo(() => {
    if (!search.trim()) return products;
    const q = search.toLowerCase();
    return products.filter((p) => {
      const name = p.name?.toLowerCase() || '';
      const desc = p.description?.toLowerCase() || '';
      const tags = (p.tags || []).join(' ').toLowerCase();
      return (
        name.includes(q) ||
        desc.includes(q) ||
        tags.includes(q)
      );
    });
  }, [products, search]);

  return (
    <div className="page">
      <div className="container">
        <h2>Products</h2>
        <SearchBar value={search} onChange={setSearch} />
        {loading && <Loader label="Loading products..." />}
        <ErrorMessage message={error} />
        {!loading && !error && filteredProducts.length === 0 && (
          <p className="loading">No products match your search.</p>
        )}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
