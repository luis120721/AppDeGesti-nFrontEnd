import axios from 'axios';
export const useApi = () => {
  const config = useRuntimeConfig();
  const api = axios.create({
    baseURL: config.public.apiBase,
    headers: { 'Content-Type': 'application/json' }
  });

  api.interceptors.request.use((req) => {
    try {
      const token = localStorage.getItem('jwt_token');
      if (token && req.headers) req.headers.Authorization = `Bearer ${token}`;
    } catch (e) { /* ssr safe */ }
    return req;
  });

  return api;
}
