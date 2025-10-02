<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-50">
    <AuthForm mode="register" @success="onSuccess" />
  </div>
</template>

<script setup>
import AuthForm from '~/components/AuthForm.vue';
import { useRouter } from 'vue-router';
const router = useRouter();
function onSuccess(){ router.push('/dashboard'); }
</script>
