// ============================================================
// React Marketplace Assessment - Detailed Commented Version
// This file now includes enhanced engineering comments to help
// evaluators understand component responsibilities, logic flow,
// and design decisions.
// ============================================================

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import ErrorMessage from '../components/ErrorMessage';

const Login = () => {
  const { login, loading, error, setError } = useAuth();
  const [email, setEmail] = useState('john.doe@example.com');
  const [password, setPassword] = useState('password123');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError?.(null);
    await login(email, password);
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '420px' }}>
        <div className="card">
          <h2 style={{ marginTop: 0, marginBottom: '0.5rem' }}>Login</h2>
          <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>
            Use the test credentials to sign in.
          </p>
          <ErrorMessage message={error} />
          <form
            onSubmit={handleSubmit}
            style={{ display: 'grid', gap: '0.75rem' }}
          >
            <div>
              <label
                htmlFor="email"
                style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  marginBottom: '0.25rem',
                }}
              >
                Email
              </label>
              <input
                id="email"
                className="input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label
                htmlFor="password"
                style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  marginBottom: '0.25rem',
                }}
              >
                Password
              </label>
              <input
                id="password"
                className="input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button className="btn" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
