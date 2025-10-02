export default defineNuxtRouteMiddleware((to, from) => {
  
  const publicPages = ['/login', '/register', '/'];
  const isPublicPage = publicPages.includes(to.path);
  
  
  if (process.server) return;
  
  const token = localStorage.getItem('jwt_token');
  
  
  if (!token && !isPublicPage) {
    return navigateTo('/login');
  }
  
  
  if (token && (to.path === '/login' || to.path === '/register')) {
    return navigateTo('/dashboard');
  }
});