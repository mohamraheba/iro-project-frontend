<template>
  <div class="login-page">
    <div class="login-container">
      <!-- Логотип и заголовок -->
      <div class="login-header">
        <div class="login-logo">
          <img src="../components/logoalatoo.png" alt="Ala-Too Logo">
        </div>
        <h1>Ala-Too International University</h1>
        <p>Платформа подачи заявок на программы обмена</p>
      </div>

      <!-- Форма входа -->
      <div class="card login-card">
        <h2 class="mb-3">Вход в систему</h2>

        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label class="form-label">Email</label>
            <input
              v-model="email"
              type="email"
              class="form-input"
              placeholder="student@alatoo.edu.kg"
              required
            >
          </div>

          <div class="form-group">
            <label class="form-label">Пароль</label>
            <input
              v-model="password"
              type="password"
              class="form-input"
              placeholder="••••••••"
              required
            >
          </div>

          <div v-if="error" class="alert alert-danger">
            {{ error }}
          </div>

          <button type="submit" class="btn btn-primary" :disabled="loading" style="width: 100%;">
            <span v-if="loading" class="loading"></span>
            <span v-else>Войти</span>
          </button>
        </form>

        <!-- Демо данные -->
        <div class="demo-credentials">
          <p class="demo-title">Демонстрационные учетные данные:</p>
          <div class="demo-box demo-student">
            <p><strong>Студент:</strong></p>
            <p>Email: student@alatoo.edu.kg</p>
            <p>Пароль: student123</p>
          </div>
          <div class="demo-box demo-admin">
            <p><strong>Администратор:</strong></p>
            <p>Email: admin@alatoo.edu.kg</p>
            <p>Пароль: admin123</p>
          </div>
        </div>
      </div>

      <p class="login-footer">
        © 2026 Ala-Too International University. Все права защищены.
      </p>
    </div>
  </div>
</template>
<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
// ЗАМЕНИЛИ @ на ../
import { useAuthStore } from '../stores/auth.js'

export default {
  name: 'LoginView',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    
    const email = ref('')
    const password = ref('')
    const error = ref('')
    const loading = ref(false)

    const handleLogin = async () => {
      error.value = ''
      loading.value = true

      // Симуляция задержки
      await new Promise(resolve => setTimeout(resolve, 500))

      const result = authStore.login(email.value, password.value)

      if (result.success) {
        if (result.role === 'student') {
          router.push({ name: 'student' })
        } else if (result.role === 'admin') {
          router.push({ name: 'admin' })
        }
      } else {
        error.value = result.error
      }

      loading.value = false
    }

    return {
      email,
      password,
      error,
      loading,
      handleLogin
    }
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--alatoo-blue) 0%, var(--alatoo-blue-light) 100%);
  padding: 20px;
}

.login-container {
  width: 100%;
  max-width: 450px;
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.login-logo {
  display: inline-block;
  background: var(--white);
  padding: 1px;
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  margin-bottom: 20px;
}

.login-logo img {
  width: 100px;
  height: 100px;
  display: block;
}

.login-header h1 {
  font-size: 24px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 8px;
}

.login-header p {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
}

.login-card {
  margin-bottom: 24px;
}

.login-card h2 {
  font-size: 20px;
  font-weight: 600;
  text-align: center;
  color: var(--gray-900);
}

.demo-credentials {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--gray-200);
}

.demo-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--gray-600);
  margin-bottom: 12px;
}

.demo-box {
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 12px;
  font-size: 13px;
}

.demo-box p {
  margin-bottom: 4px;
}

.demo-student {
  background: #dbeafe;
  color: #1e3a8a;
}

.demo-admin {
  background: #fee2e2;
  color: #991b1b;
}

.login-footer {
  text-align: center;
  font-size: 13px;
  color: var(--white);
}
</style>