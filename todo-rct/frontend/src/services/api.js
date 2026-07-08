import axios from 'axios';

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (window.location.hostname === 'localhost' ? 'http://localhost:5000/api' : '/api');
  
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const register = (data) =>
  api.post('/auth/register', data);

export const login = (data) =>
  api.post('/auth/login', data);

export const getMe = () =>
  api.get('/auth/me');

// Todo APIs
export const getTodos = () =>
  api.get('/todo');

export const createTodo = (data) =>
  api.post('/todo', data);

export const updateTodo = (id, data) =>
  api.put(`/todo/${id}`, data);

export const deleteTodo = (id) =>
  api.delete(`/todo/${id}`);

export default api;