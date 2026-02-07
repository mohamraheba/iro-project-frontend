import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    isAuthenticated: false
  }),

  getters: {
    isStudent: (state) => state.user?.role === 'student',
    isAdmin: (state) => state.user?.role === 'admin',
    userName: (state) => state.user?.name || '',
    userRole: (state) => state.user?.role || ''
  },

  actions: {
    // Демо пользователи
    getDemoUsers() {
      return {
        student: {
          email: 'student@alatoo.edu.kg',
          password: 'student123',
          data: {
            id: 1,
            name: 'Айбек Орозбеков',
            studentId: 'STU2022001',
            email: 'student@alatoo.edu.kg',
            faculty: 'Информационные технологии',
            major: 'Computer Science',
            gpa: 3.85,
            role: 'student'
          }
        },
        admin: {
          email: 'admin@alatoo.edu.kg',
          password: 'admin123',
          data: {
            id: 1,
            name: 'Гульнара Токтогулова',
            email: 'admin@alatoo.edu.kg',
            department: 'International Relations Office',
            position: 'Координатор программ обмена',
            role: 'admin'
          }
        }
      }
    },

    login(email, password) {
      const users = this.getDemoUsers()
      const userEntry = Object.values(users).find(
        u => u.email === email && u.password === password
      )

      if (userEntry) {
        this.user = userEntry.data
        this.isAuthenticated = true
        localStorage.setItem('user', JSON.stringify(userEntry.data))
        return { success: true, role: userEntry.data.role }
      }

      return { success: false, error: 'Неверный email или пароль' }
    },

    logout() {
      this.user = null
      this.isAuthenticated = false
      localStorage.removeItem('user')
    },

    restoreSession() {
      const savedUser = localStorage.getItem('user')
      if (savedUser) {
        try {
          this.user = JSON.parse(savedUser)
          this.isAuthenticated = true
        } catch (error) {
          localStorage.removeItem('user')
        }
      }
    }
  }
})