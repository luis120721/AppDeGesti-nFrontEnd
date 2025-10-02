import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useApi } from '~/composables/useApi';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null);
  const token = ref(typeof window !== 'undefined' ? localStorage.getItem('jwt_token') : null);
  const loading = ref(false);
  const error = ref(null);
  const api = useApi();

  function setSession(data) {
    user.value = data.user;
    token.value = data.token;
    if (typeof window !== 'undefined') localStorage.setItem('jwt_token', data.token);
  }

  async function register(payload) {
    loading.value = true; error.value = null;
    try {
      const res = await api.post('/auth/register', payload);
      setSession(res.data);
      return res.data;
    } catch (e) {
      error.value = e.response?.data?.message || e.message;
      throw e;
    } finally { loading.value = false; }
  }

  async function login(payload) {
    loading.value = true; error.value = null;
    try {
      const res = await api.post('/auth/login', payload);
      setSession(res.data);
      return res.data;
    } catch (e) {
      error.value = e.response?.data?.message || e.message;
      throw e;
    } finally { loading.value = false; }
  }

  function logout() {
    user.value = null;
    token.value = null;
    if (typeof window !== 'undefined') localStorage.removeItem('jwt_token');
  }

  return { user, token, loading, error, register, login, logout };
});
