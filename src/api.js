import axios from 'axios';

// Using MockAPI - we'll use a local storage-backed mock for reliability
const BASE_URL = 'https://6840eb8d1f1e5336a4603c4c.mockapi.io/api/v1';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const bookApi = {
  getAll: () => api.get('/books'),
  getById: (id) => api.get(`/books/${id}`),
  create: (data) => api.post('/books', data),
  update: (id, data) => api.put(`/books/${id}`, data),
  delete: (id) => api.delete(`/books/${id}`),
};

export default api;
