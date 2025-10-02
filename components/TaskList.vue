<template>
  <div>
    <ul>
      <li v-for="t in tasks" :key="t.id" class="p-3 bg-white rounded mb-2 flex justify-between items-center">
        <div>
          <h3 :class="{ 'line-through text-gray-400': t.completed }" class="font-medium">{{ t.title }}</h3>
          <p class="text-sm text-gray-500">{{ t.description }}</p>
          <small class="text-xs text-gray-400">{{ t.category }} - {{ t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '' }}</small>
        </div>
        <div class="flex gap-2">
          <button @click="$emit('toggle', t.id)" class="px-2 py-1 border rounded">{{ t.completed ? 'Pendiente' : 'Completar' }}</button>
          <button @click="$emit('edit', t)" class="px-2 py-1 border rounded">Editar</button>
          <button @click="$emit('delete', t.id)" class="px-2 py-1 border rounded text-red-600">Eliminar</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
const props = defineProps({ tasks: { type: Array, default: () => [] }});
</script>
