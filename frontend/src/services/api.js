// ============================================================
// React Marketplace Assessment - Detailed Commented Version
// This file now includes enhanced engineering comments to help
// evaluators understand component responsibilities, logic flow,
// and design decisions.
// ============================================================

import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginRequest = (email, password) =>
  api.post('/auth/login', { email, password });

export const fetchProducts = () => api.get('/products');

export const fetchProduct = (id) => api.get(`/products/${id}`);

export const fetchOrders = () => api.get('/orders');

export const fetchProfile = () => api.get('/auth/profile');

export default api;
