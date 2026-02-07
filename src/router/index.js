import { createRouter, createWebHistory } from 'vue-router'

// Используем относительные пути, так как алиас @ сейчас не работает
import { useAuthStore } from '../stores/auth.js' 
import LoginView from '../views/LoginView.vue'
import StudentDashboard from '../views/StudentDashboard.vue'
import AdminDashboard from '../views/AdminDashboard.vue'
import ProgramDetails from '../views/ProgramDetails.vue'
import ApplicationForm from '../views/ApplicationForm.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView,
      meta: { requiresGuest: true }
    },
    {
      path: '/student',
      name: 'student',
      component: StudentDashboard,
      meta: { requiresAuth: true, role: 'student' }
    },
    {
      path: '/student/program/:type/:id',
      name: 'program-details',
      component: ProgramDetails,
      meta: { requiresAuth: true, role: 'student' }
    },
    {
      path: '/student/apply/:type/:id',
      name: 'application-form',
      component: ApplicationForm,
      meta: { requiresAuth: true, role: 'student' }
    },
    {
      path: '/admin',
      name: 'admin',
      component: AdminDashboard,
      meta: { requiresAuth: true, role: 'admin' }
    }
  ]
})

// Navigation guards
router.beforeEach((to, from, next) => {
  // Вызываем стор ВНУТРИ гварда. 
  // Это предотвращает ошибку "getActivePinia()", так как гвард 
  // срабатывает уже после того, как app.use(pinia) выполнился в main.js
  const authStore = useAuthStore()

  // 1. Проверка требования аутентификации
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'login' })
    return
  }

  // 2. Проверка требования гостя (уже залогиненных не пускаем на страницу логина)
  if (to.meta.requiresGuest && authStore.isAuthenticated) {
    if (authStore.isStudent) {
      next({ name: 'student' })
    } else if (authStore.isAdmin) {
      next({ name: 'admin' })
    }
    return
  }

  // 3. Проверка прав доступа по роли
  if (to.meta.role && authStore.user?.role !== to.meta.role) {
    if (authStore.isStudent) {
      next({ name: 'student' })
    } else if (authStore.isAdmin) {
      next({ name: 'admin' })
    } else {
      next({ name: 'login' })
    }
    return
  }

  next()
})

export default router