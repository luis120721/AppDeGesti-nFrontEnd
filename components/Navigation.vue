<template>
  <nav class="flex items-center justify-between p-4 bg-white shadow">
    <div class="font-bold">Proyecto</div>
    <div class="flex gap-2 items-center">
      <button @click="logout" class="px-3 py-1 border rounded">Cerrar sesión</button>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '~/stores/auth';
import { useRouter } from 'vue-router';
const auth = useAuthStore();
const router = useRouter();
function logout() {
  auth.logout();
  router.push('/login');
}
</script>
