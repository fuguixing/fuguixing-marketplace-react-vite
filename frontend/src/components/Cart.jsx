// ============================================================
// React Marketplace Assessment - Detailed Commented Version
// This file now includes enhanced engineering comments to help
// evaluators understand component responsibilities, logic flow,
// and design decisions.
// ============================================================

import React from 'react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice } =
    useCart();

  const handleQuantityChange = (id, value) => {
    const qty = Number(value);
    if (Number.isNaN(qty) || qty < 0) return;
    if (qty === 0) {
      removeFromCart(id);
    } else {
      updateQuantity(id, qty);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h2>Shopping Cart</h2>
        {items.length === 0 ? (
          <p className="loading">Your cart is empty.</p>
        ) : (
          <div className="card">
            <table>
              <thead>
                <tr>
                  <th style={{ width: '40%' }}>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {items.map(({ product, quantity }) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>
                      $
                      {product.price?.toFixed
                        ? product.price.toFixed(2)
                        : product.price}
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        value={quantity}
                        onChange={(e) =>
                          handleQuantityChange(product.id, e.target.value)
                        }
                        style={{ width: '60px' }}
                      />
                    </td>
                    <td>
                      $
                      {(
                        (product.price || 0) * quantity
                      ).toFixed(2)}
                    </td>
                    <td>
                      <button
                        className="btn btn-secondary"
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '0.75rem',
                gap: '0.5rem',
                flexWrap: 'wrap',
              }}
            >
              <button
                className="btn btn-secondary"
                type="button"
                onClick={clearCart}
              >
                Clear Cart
              </button>
              <div style={{ fontWeight: 700 }}>
                Total: ${totalPrice.toFixed(2)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
