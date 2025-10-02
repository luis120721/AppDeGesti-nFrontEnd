import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useApi } from '~/composables/useApi';

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref([]);
  const loading = ref(false);
  const error = ref(null);
  const api = useApi();

  async function fetchTasks(filters = {}) {
    loading.value = true; error.value = null;
    try {
      const res = await api.get('/tasks', { params: filters });
      tasks.value = res.data;
    } catch (e) {
      error.value = e.response?.data?.message || e.message;
    } finally { loading.value = false; }
  }

  async function createTask(payload) {
    const res = await api.post('/tasks', payload);
    tasks.value.unshift(res.data);
    return res.data;
  }

  async function updateTask(id, payload) {
    const res = await api.put(`/tasks/${id}`, payload);
    const idx = tasks.value.findIndex(t => t.id === res.data.id);
    if (idx > -1) tasks.value[idx] = res.data;
    return res.data;
  }

  async function deleteTask(id) {
    await api.delete(`/tasks/${id}`);
    tasks.value = tasks.value.filter(t => t.id !== id);
  }

  async function toggleComplete(id) {
    const res = await api.patch(`/tasks/${id}/complete`);
    const idx = tasks.value.findIndex(t => t.id === res.data.id);
    if (idx > -1) tasks.value[idx] = res.data;
    return res.data;
  }

  return { tasks, loading, error, fetchTasks, createTask, updateTask, deleteTask, toggleComplete };
});
