<template>
  <div>
    <Navbar subtitle="Детали программы" />

    <div class="page-container container">
      <div v-if="program">
        <!-- Кнопка назад -->
        <button class="btn btn-secondary mb-3" @click="goBack">
          ← Назад к программам
        </button>

        <div class="program-details">
          <div class="program-header">
            <div class="program-header-left">
              <span class="flag-emoji">{{ getFlagEmoji(program.country) }}</span>
              <div>
                <h1>{{ program.university }}</h1>
                <p class="program-country">{{ program.country }}</p>
              </div>
            </div>
            <span class="badge badge-large" :class="getBadgeClass(program.type)">
              {{ getTypeLabel(program.type) }}
            </span>
          </div>

          <div class="grid grid-2 gap-3">
            <!-- Основная информация -->
            <div class="card">
              <h2 class="section-title">О программе</h2>
              <p class="program-description">{{ program.description }}</p>

              <div class="info-grid">
                <div class="info-item-large">
                  <div class="info-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                  </div>
                  <div>
                    <p class="info-label">Длительность</p>
                    <p class="info-value">{{ program.duration }}</p>
                  </div>
                </div>

                <div class="info-item-large">
                  <div class="info-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                  </div>
                  <div>
                    <p class="info-label">Дедлайн подачи</p>
                    <p class="info-value">{{ formatDate(program.deadline) }}</p>
                  </div>
                </div>

                <div class="info-item-large">
                  <div class="info-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <div>
                    <p class="info-label">Доступно мест</p>
                    <p class="info-value">{{ program.availableSlots }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Требования -->
            <div class="card">
              <h2 class="section-title">Требования</h2>
              <ul class="requirements-list">
                <li v-for="(req, index) in program.requirements" :key="index">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  {{ req }}
                </li>
              </ul>
            </div>
          </div>

          <!-- Необходимые документы -->
          <div class="card mt-3">
            <h2 class="section-title">Необходимые документы</h2>
            <div class="documents-grid">
              <div v-for="(doc, index) in program.documents" :key="index" class="document-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
                <span>{{ doc }}</span>
              </div>
            </div>
          </div>

          <!-- Кнопка подачи заявки -->
          <div class="apply-section card mt-3">
            <div>
              <h2>Готовы подать заявку?</h2>
              <p>Убедитесь, что у вас есть все необходимые документы</p>
            </div>
            <button 
              class="btn btn-primary btn-large" 
              @click="applyToProgram"
              :disabled="program.availableSlots === 0"
            >
              {{ program.availableSlots > 0 ? 'Подать заявку' : 'Мест нет' }}
            </button>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <p>Программа не найдена</p>
        <button class="btn btn-primary mt-2" @click="goBack">
          Вернуться назад
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
// Исправленные пути для корректной работы
import { useProgramsStore } from '../stores/programs.js'
import Navbar from '../components/Navbar.vue'

export default {
  name: 'ProgramDetails',
  components: {
    Navbar
  },
  setup() {
    const router = useRouter()
    const route = useRoute()
    const programsStore = useProgramsStore()

    const program = computed(() => {
      return programsStore.getProgramById(parseInt(route.params.id))
    })

    const goBack = () => {
      router.push({ name: 'student' })
    }

    const applyToProgram = () => {
      if (program.value) {
        router.push({ 
          name: 'application-form', 
          params: { 
            type: program.value.type, 
            id: program.value.id 
          } 
        })
      }
    }

    const getBadgeClass = (type) => {
      const classes = {
        bilateral: 'badge-blue',
        erasmus: 'badge-green',
        dualDegree: 'badge-red'
      }
      return classes[type] || 'badge-gray'
    }

    const getTypeLabel = (type) => {
      const labels = {
        bilateral: 'Bilateral',
        erasmus: 'Erasmus+',
        dualDegree: 'Двойной диплом'
      }
      return labels[type] || type
    }

    const getFlagEmoji = (country) => {
      const flags = {
        'Poland': '🇵🇱',
        'Turkey': '🇹🇷',
        'Germany': '🇩🇪',
        'Spain': '🇪🇸',
        'Kazakhstan': '🇰🇿'
      }
      return flags[country] || '🌍'
    }

    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('ru-RU', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      })
    }

    return {
      program,
      goBack,
      applyToProgram,
      getBadgeClass,
      getTypeLabel,
      getFlagEmoji,
      formatDate
    }
  }
}
</script>

<style scoped>
.program-details {
  max-width: 1000px;
  margin: 0 auto;
}

.program-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 32px;
}

.program-header-left {
  display: flex;
  gap: 20px;
  align-items: center;
}

.flag-emoji {
  font-size: 64px;
}

.program-header h1 {
  font-size: 32px;
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: 4px;
}

.program-country {
  font-size: 16px;
  color: var(--gray-600);
}

.badge-large {
  font-size: 14px;
  padding: 8px 16px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--gray-900);
  margin-bottom: 16px;
}

.program-description {
  font-size: 15px;
  color: var(--gray-700);
  line-height: 1.6;
  margin-bottom: 24px;
}

.info-grid {
  display: grid;
  gap: 16px;
}

.info-item-large {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: var(--gray-50);
  border-radius: 8px;
}

.info-icon {
  width: 40px;
  height: 40px;
  background: var(--white);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--alatoo-blue);
}

.info-label {
  font-size: 13px;
  color: var(--gray-600);
  margin-bottom: 4px;
}

.info-value {
  font-size: 16px;
  font-weight: 600;
  color: var(--gray-900);
}

.requirements-list {
  list-style: none;
  padding: 0;
}

.requirements-list li {
  display: flex;
  align-items: start;
  gap: 12px;
  padding: 12px;
  margin-bottom: 8px;
  background: var(--gray-50);
  border-radius: 8px;
  font-size: 14px;
  color: var(--gray-700);
}

.requirements-list svg {
  color: var(--success);
  flex-shrink: 0;
  margin-top: 2px;
}

.documents-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
}

.document-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: var(--gray-50);
  border-radius: 8px;
  font-size: 14px;
  color: var(--gray-700);
}

.document-item svg {
  color: var(--alatoo-blue);
  flex-shrink: 0;
}

.apply-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, var(--alatoo-blue) 0%, var(--alatoo-blue-light) 100%);
  color: var(--white);
}

.apply-section h2 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 4px;
}

.apply-section p {
  font-size: 14px;
  opacity: 0.9;
}

.btn-large {
  padding: 14px 32px;
  font-size: 16px;
  font-weight: 600;
}

@media (max-width: 768px) {
  .program-header {
    flex-direction: column;
    gap: 20px;
  }

  .apply-section {
    flex-direction: column;
    text-align: center;
    gap: 16px;
  }

  .btn-large {
    width: 100%;
  }
}
</style>