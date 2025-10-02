<template>
  <div class="bg-white p-4 rounded shadow mb-4">
    <form @submit.prevent="submit">
      <input v-model="title" placeholder="Título" required class="w-full p-2 border rounded mb-2" />
      <textarea v-model="description" placeholder="Descripción" class="w-full p-2 border rounded mb-2"></textarea>
      <div class="flex gap-2 mb-2">
        <input v-model="dueDate" type="date" class="p-2 border rounded" />
        <input v-model="category" placeholder="Categoría" class="p-2 border rounded" />
      </div>
      <div class="flex gap-2">
        <button class="px-4 py-2 bg-slate-800 text-white rounded">{{ editMode ? 'Actualizar' : 'Crear' }}</button>
        <button v-if="editMode" type="button" @click="cancel" class="px-4 py-2 border rounded">Cancelar</button>
      </div>
      <p v-if="error" class="text-red-500 mt-2">{{ error }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useTasksStore } from '~/stores/tasks';
const props = defineProps({ editTask: { type: Object, default: null }});
const emit = defineEmits(['created','updated']);
const tasks = useTasksStore();

const title = ref('');
const description = ref('');
const dueDate = ref('');
const category = ref('');
const error = ref(null);
const editMode = ref(false);
const editId = ref(null);

watch(() => props.editTask, (v) => {
  if (v) {
    editMode.value = true;
    editId.value = v.id;
    title.value = v.title;
    description.value = v.description || '';
    category.value = v.category || '';
    dueDate.value = v.dueDate ? v.dueDate.slice(0,10) : '';
  } else {
    reset();
  }
});

function reset(){
  title.value = ''; description.value = ''; dueDate.value = ''; category.value = ''; editMode.value = false; editId.value = null;
}

async function submit(){
  try {
    if (!title.value) { error.value = 'Título requerido'; return; }
    const payload = { title: title.value, description: description.value, dueDate: dueDate.value || null, category: category.value || null };
    if (editMode.value) {
      await tasks.updateTask(editId.value, payload);
      emit('updated');
    } else {
      await tasks.createTask(payload);
      emit('created');
    }
    reset();
  } catch (e) {
    error.value = 'Error al guardar';
  }
}

function cancel(){ reset(); emit('updated'); }
</script>
