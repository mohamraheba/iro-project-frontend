<template>
  <div>
    <Navbar 
      subtitle="Портал студента" 
      :menu-items="menuItems"
    />

    <div class="page-container container">
      <!-- Приветствие -->
      <div class="welcome-section mb-4">
        <h1>Добро пожаловать, {{ firstName }}!</h1>
        <p>Изучайте программы обмена и подавайте заявки онлайн</p>
      </div>

      <!-- Табы программ -->
      <div class="tabs mb-4">
        <button 
          v-for="tab in tabs" 
          :key="tab.value"
          class="tab-button"
          :class="{ active: activeTab === tab.value }"
          @click="activeTab = tab.value"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Контент выбранной вкладки -->
      <div v-if="activeTab === 'programs'">
        <!-- Фильтр типов программ -->
        <div class="program-filters mb-3">
          <button 
            v-for="type in programTypes" 
            :key="type.value"
            class="filter-button"
            :class="{ active: selectedType === type.value }"
            @click="selectedType = type.value"
          >
            {{ type.label }}
          </button>
        </div>

        <!-- Список программ -->
        <div class="grid grid-3">
          <ProgramCard
            v-for="program in filteredPrograms"
            :key="program.id"
            :program="program"
            :show-apply-button="true"
            @view-details="viewProgramDetails"
            @apply="applyToProgram"
          />
        </div>

        <div v-if="filteredPrograms.length === 0" class="empty-state">
          <p>Программы не найдены</p>
        </div>
      </div>

      <!-- Мои заявки -->
      <div v-else-if="activeTab === 'applications'">
        <div class="card mb-3">
          <div class="card-header">
            <h2 class="card-title">Мои заявки</h2>
          </div>

          <div v-if="myApplications.length > 0" class="grid grid-2">
            <ApplicationCard
              v-for="app in myApplications"
              :key="app.id"
              :application="app"
              :show-student-info="false"
              :show-nominate-buttons="false"
            />
          </div>

          <div v-else class="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            <h3>У вас пока нет заявок</h3>
            <p>Перейдите в раздел "Программы" и подайте заявку на интересующую программу</p>
            <button class="btn btn-primary mt-2" @click="activeTab = 'programs'">
              Просмотреть программы
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
// Исправленные пути
import { useAuthStore } from '../stores/auth.js'
import { useProgramsStore } from '../stores/programs.js'
import Navbar from '../components/Navbar.vue'
import ProgramCard from '../components/ProgramCard.vue'
import ApplicationCard from '../components/ApplicationCard.vue'

export default {
  name: 'StudentDashboard',
  components: {
    Navbar,
    ProgramCard,
    ApplicationCard
  },
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    const programsStore = useProgramsStore()

    const activeTab = ref('programs')
    const selectedType = ref('all')

    const menuItems = [
      { 
        path: '/student', 
        label: 'Программы',
        onClick: () => { activeTab.value = 'programs' },
        isActive: () => activeTab.value === 'programs'
      },
      { 
        label: 'Мои заявки',
        onClick: () => { activeTab.value = 'applications' },
        isActive: () => activeTab.value === 'applications'
      }
    ]

    const tabs = [
      { value: 'programs', label: 'Программы обмена' },
      { value: 'applications', label: 'Мои заявки' }
    ]

    const programTypes = [
      { value: 'all', label: 'Все программы' },
      { value: 'bilateral', label: 'Bilateral' },
      { value: 'erasmus', label: 'Erasmus+' },
      { value: 'dualDegree', label: 'Двойной диплом' }
    ]

    const firstName = computed(() => {
      return authStore.user?.name.split(' ')[0] || ''
    })

    const allPrograms = computed(() => {
      return [
        ...programsStore.programs.bilateral,
        ...programsStore.programs.erasmus,
        ...programsStore.programs.dualDegree
      ]
    })

    const filteredPrograms = computed(() => {
      if (selectedType.value === 'all') {
        return allPrograms.value
      }
      return programsStore.getProgramsByType(selectedType.value)
    })

    const myApplications = computed(() => {
      return programsStore.getApplicationsByStudent(authStore.user?.studentId || '')
    })

    const viewProgramDetails = (program) => {
      router.push({ 
        name: 'program-details', 
        params: { type: program.type, id: program.id } 
      })
    }

    const applyToProgram = (program) => {
      router.push({ 
        name: 'application-form', 
        params: { type: program.type, id: program.id } 
      })
    }

    onMounted(() => {
      programsStore.loadFromLocalStorage()
      programsStore.initDemoData()
    })

    return {
      activeTab,
      selectedType,
      menuItems,
      tabs,
      programTypes,
      firstName,
      filteredPrograms,
      myApplications,
      viewProgramDetails,
      applyToProgram
    }
  }
}
</script>

<style scoped>
.welcome-section h1 {
  font-size: 32px;
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: 8px;
}

.welcome-section p {
  font-size: 16px;
  color: var(--gray-600);
}

.tabs {
  display: flex;
  gap: 8px;
  border-bottom: 2px solid var(--gray-200);
}

.tab-button {
  padding: 12px 24px;
  background: transparent;
  border: none;
  border-bottom: 3px solid transparent;
  font-size: 15px;
  font-weight: 500;
  color: var(--gray-600);
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: -2px;
}

.tab-button:hover {
  color: var(--alatoo-blue);
}

.tab-button.active {
  color: var(--alatoo-blue);
  border-bottom-color: var(--alatoo-blue);
}

.program-filters {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.filter-button {
  padding: 8px 16px;
  background: var(--white);
  border: 2px solid var(--gray-300);
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  color: var(--gray-700);
  cursor: pointer;
  transition: all 0.2s;
}

.filter-button:hover {
  border-color: var(--alatoo-blue);
  color: var(--alatoo-blue);
}

.filter-button.active {
  background: var(--alatoo-blue);
  border-color: var(--alatoo-blue);
  color: var(--white);
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-state svg {
  color: var(--gray-300);
  margin-bottom: 20px;
}

.empty-state h3 {
  font-size: 20px;
  font-weight: 600;
  color: var(--gray-900);
  margin-bottom: 8px;
}

.empty-state p {
  font-size: 14px;
  color: var(--gray-600);
  max-width: 400px;
  margin: 0 auto;
}
</style>