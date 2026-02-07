<template>
  <RouterView />
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth.js'

onMounted(() => {
  const authStore = useAuthStore()
  if (authStore.restoreSession) {
    authStore.restoreSession()
  }
})
</script>