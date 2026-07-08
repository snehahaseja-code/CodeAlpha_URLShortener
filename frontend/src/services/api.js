import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Every response either resolves with `.data.data` or rejects with a
// human-readable message pulled from the backend's error payload.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error || error.message || 'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  }
);

export async function shortenUrl(originalUrl, customAlias) {
  const payload = { originalUrl };
  if (customAlias) payload.customAlias = customAlias;
  const res = await api.post('/shorten', payload);
  return res.data; // { success, data, reused }
}

export async function fetchUrls() {
  const res = await api.get('/urls');
  return res.data.data;
}

export async function deleteUrlById(id) {
  const res = await api.delete(`/urls/${id}`);
  return res.data;
}

export default api;
