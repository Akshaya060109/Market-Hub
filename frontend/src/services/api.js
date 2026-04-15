import axios from 'axios';

// Base URL for the backend API
const API_BASE = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

// Fetch all products or search by query
export const fetchProducts = (search = '', category = '') =>
  api.get('/products', { params: { search, category } });

// Fetch single product by ID
export const fetchProduct = (id) => api.get(`/product/${id}`);

// Fetch price comparison across platforms
export const fetchPrices = (id) => api.get(`/prices/${id}`);

// Fetch price history, prediction, heatmap
export const fetchHistory = (id, platform = '') =>
  api.get(`/history/${id}`, { params: { platform } });

// Fetch reviews and AI summary
export const fetchReviews = (id) => api.get(`/reviews/${id}`);

export default api;
