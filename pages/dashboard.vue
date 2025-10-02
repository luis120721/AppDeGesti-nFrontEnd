<template>
  <div>
    <Navigation />
    <div class="p-6 max-w-5xl mx-auto">
      <div class="grid md:grid-cols-3 gap-6">
        <div class="md:col-span-2">
          <TaskForm :editTask="editing" @created="load" @updated="load" />
          <div v-if="tasksStore.loading">Cargando...</div>
          <TaskList :tasks="tasksStore.tasks" @toggle="toggle" @delete="remove" @edit="startEdit" />
        </div>
        <aside class="space-y-3">
          <div class="bg-white p-4 rounded shadow">
            <input v-model="search" placeholder="Buscar..." @input="onFilter" class="w-full p-2 border rounded mb-2" />
            <select v-model="status" @change="onFilter" class="w-full p-2 border rounded mb-2">
              <option value="">Todos</option>
              <option value="completed">Completadas</option>
              <option value="pending">Pendientes</option>
            </select>
            <select v-model="category" @change="onFilter" class="w-full p-2 border rounded">
              <option value="">Todas</option>
              <option value="work">work</option>
              <option value="personal">personal</option>
            </select>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup>
import Navigation from '~/components/Navigation.vue';
import TaskForm from '~/components/TaskForm.vue';
import TaskList from '~/components/TaskList.vue';
import { useTasksStore } from '~/stores/tasks';
import { ref, onMounted } from 'vue';
const tasksStore = useTasksStore();
const search = ref(''); const status = ref(''); const category = ref('');
const editing = ref(null);

function onFilter() { tasksStore.fetchTasks({ search: search.value, status: status.value, category: category.value }); }
function load() { tasksStore.fetchTasks({ search: search.value, status: status.value, category: category.value }); editing.value = null; }
function toggle(id){ tasksStore.toggleComplete(id); }
function remove(id){ tasksStore.deleteTask(id); }
function startEdit(task){ editing.value = task; }

onMounted(() => load());
</script>
