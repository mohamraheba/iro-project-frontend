<template>
  <nav class="navbar">
    <div class="navbar-container">
      <router-link to="/" class="navbar-brand">
        <img
          src="../components/logoalatoo.png"
          alt="Logo" 
          class="navbar-logo"
        >
        <div class="navbar-title">
          <h1>Ala-Too University</h1>
          <p>{{ subtitle }}</p>
        </div>
      </router-link>

      <!-- Меню навигации -->
      <ul class="navbar-menu" :class="{ active: mobileMenuOpen }">
        <li v-for="item in menuItems" :key="item.path">
          <a
            v-if="item.onClick"
            href="#"
            @click.prevent="item.onClick(); closeMobileMenu()"
            :class="{ active: item.isActive ? item.isActive() : false }"
          >
            {{ item.label }}
          </a>
          <router-link
            v-else
            :to="item.path"
            :class="{ active: currentRoute === item.path }"
            @click="closeMobileMenu"
          >
            {{ item.label }}
          </router-link>
        </li>
      </ul>

      <!-- Действия пользователя -->
      <div class="navbar-actions">
        <div class="navbar-user">
          <div class="navbar-user-info">
            <div class="navbar-user-name">{{ authStore.userName }}</div>
            <div class="navbar-user-role">{{ userRoleText }}</div>
          </div>
        </div>
        <button class="navbar-logout" @click="handleLogout">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
          Выход
        </button>
      </div>

      <!-- Мобильная кнопка меню -->
      <button class="navbar-toggle" @click="toggleMobileMenu">
        <span class="navbar-toggle-icon"></span>
      </button>
    </div>
  </nav>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

export default {
  name: 'Navbar',
  props: {
    subtitle: {
      type: String,
      default: 'Платформа обмена студентов'
    },
    menuItems: {
      type: Array,
      default: () => []
    }
  },
  setup() {
    const router = useRouter()
    const route = useRoute()
    const authStore = useAuthStore()
    const mobileMenuOpen = ref(false)

    const currentRoute = computed(() => route.path)

    const userRoleText = computed(() => {
      if (authStore.isStudent) {
        return authStore.user?.studentId || 'Студент'
      }
      return authStore.user?.department || 'Администратор'
    })

    const toggleMobileMenu = () => {
      mobileMenuOpen.value = !mobileMenuOpen.value
    }

    const closeMobileMenu = () => {
      mobileMenuOpen.value = false
    }

    const handleLogout = () => {
      authStore.logout()
      router.push({ name: 'login' })
    }

    return {
      authStore,
      currentRoute,
      userRoleText,
      mobileMenuOpen,
      toggleMobileMenu,
      closeMobileMenu,
      handleLogout
    }
  }
}
</script>