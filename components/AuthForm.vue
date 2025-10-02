<template>
  <div class="w-full max-w-md p-6 bg-white rounded shadow">
    <h2 class="text-2xl mb-4">{{ mode === 'login' ? 'Iniciar sesión' : 'Registrar' }}</h2>
    <form @submit.prevent="submit">
      <div v-if="mode === 'register'">
        <input v-model="name" placeholder="Nombre" required class="w-full p-2 border rounded mb-2" />
      </div>
      <input v-model="email" placeholder="Email" required class="w-full p-2 border rounded mb-2" />
      <input v-model="password" type="password" placeholder="Contraseña" required class="w-full p-2 border rounded mb-2" />
      <div class="flex gap-2 mt-4">
        <button class="px-4 py-2 bg-slate-800 text-white rounded" :disabled="loading">{{ mode === 'login' ? 'Ingresar' : 'Registrar' }}</button>
      </div>
      <p v-if="error" class="text-red-500 mt-2">{{ error }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useAuthStore } from '~/stores/auth';
const props = defineProps({ mode: { type: String, default: 'login' }});
const emit = defineEmits(['success']);
const auth = useAuthStore();
const email = ref(''); const password = ref(''); const name = ref('');
const loading = computed(() => auth.loading);
const error = computed(() => auth.error);

async function submit(){
  try {
    if (props.mode === 'login') {
      await auth.login({ email: email.value, password: password.value });
    } else {
      await auth.register({ email: email.value, password: password.value, name: name.value });
    }
    emit('success');
  } catch (e) { /* error shown via store */ }
}
</script>
