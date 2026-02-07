<template>
  <div>
    <Navbar 
      subtitle="Панель администратора IRO" 
      :menu-items="menuItems"
    />

    <div class="page-container container">
      <!-- Заголовок -->
      <div class="welcome-section mb-4">
        <h1>Управление программами обмена</h1>
        <p>Редактируйте программы и обрабатывайте заявки студентов</p>
      </div>

      <!-- Табы -->
      <div class="tabs mb-4">
        <button 
          v-for="tab in tabs" 
          :key="tab.value"
          class="tab-button"
          :class="{ active: activeTab === tab.value }"
          @click="activeTab = tab.value"
        >
          {{ tab.label }}
          <span v-if="tab.count" class="tab-count">{{ tab.count }}</span>
        </button>
      </div>

      <!-- Управление программами -->
      <div v-if="activeTab === 'programs'">
        <!-- Фильтр типов -->
        <div class="flex-between mb-3">
          <div class="program-filters">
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
          <button class="btn btn-primary" @click="showAddProgramModal = true">
            + Добавить программу
          </button>
        </div>

        <!-- Список программ -->
        <div class="grid grid-3">
          <ProgramCard
            v-for="program in filteredPrograms"
            :key="program.id"
            :program="program"
            :show-edit-button="true"
            :show-delete-button="true"
            @view-details="viewProgramDetails"
            @edit="editProgram"
            @delete="deleteProgram"
          />
        </div>
      </div>

      <!-- Заявки -->
      <div v-else-if="activeTab === 'applications'">
        <!-- Фильтр по типу программы -->
        <div class="program-filters mb-3">
          <button 
            class="filter-button"
            :class="{ active: applicationsFilter === 'all' }"
            @click="applicationsFilter = 'all'"
          >
            Все заявки
          </button>
          <button 
            v-for="type in programTypes.slice(1)" 
            :key="type.value"
            class="filter-button"
            :class="{ active: applicationsFilter === type.value }"
            @click="applicationsFilter = type.value"
          >
            {{ type.label }}
          </button>
        </div>

        <!-- Статистика -->
        <div class="grid grid-4 mb-4">
          <div class="stat-card">
            <div class="stat-icon" style="background: #dbeafe; color: #1e40af;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
            </div>
            <div class="stat-info">
              <p class="stat-label">Всего заявок</p>
              <p class="stat-value">{{ stats.total }}</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon" style="background: #fef3c7; color: #92400e;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <div class="stat-info">
              <p class="stat-label">На рассмотрении</p>
              <p class="stat-value">{{ stats.pending }}</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon" style="background: #d1fae5; color: #065f46;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <div class="stat-info">
              <p class="stat-label">Номинировано</p>
              <p class="stat-value">{{ stats.nominated }}</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon" style="background: #fee2e2; color: #991b1b;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </div>
            <div class="stat-info">
              <p class="stat-label">Не номинировано</p>
              <p class="stat-value">{{ stats.notNominated }}</p>
            </div>
          </div>
        </div>

        <!-- Список заявок -->
        <div v-if="filteredApplications.length > 0" class="grid grid-2">
          <ApplicationCard
            v-for="app in filteredApplications"
            :key="app.id"
            :application="app"
            :show-student-info="true"
            :show-nominate-buttons="true"
            @nominate="handleNominate"
          />
        </div>

        <div v-else class="empty-state">
          <p>Заявки не найдены</p>
        </div>
      </div>
    </div>

    <!-- Модальное окно добавления программы -->
    <div v-if="showAddProgramModal" class="modal" @click.self="showAddProgramModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h2>Добавить новую программу</h2>
          <button class="modal-close" @click="showAddProgramModal = false">×</button>
        </div>
        <form @submit.prevent="addProgram" class="modal-body">
          <div class="form-group">
            <label class="form-label">Тип программы</label>
            <select v-model="newProgram.type" class="form-select" required>
              <option value="bilateral">Bilateral</option>
              <option value="erasmus">Erasmus+</option>
              <option value="dualDegree">Двойной диплом</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Университет</label>
            <input v-model="newProgram.university" type="text" class="form-input" required>
          </div>

          <div class="form-group">
            <label class="form-label">Страна</label>
            <input v-model="newProgram.country" type="text" class="form-input" required>
          </div>

          <div class="form-group">
            <label class="form-label">Описание</label>
            <textarea v-model="newProgram.description" class="form-textarea" required></textarea>
          </div>

          <div class="grid grid-3">
            <div class="form-group">
              <label class="form-label">Длительность</label>
              <input v-model="newProgram.duration" type="text" class="form-input" placeholder="1 семестр" required>
            </div>

            <div class="form-group">
              <label class="form-label">Дедлайн</label>
              <input v-model="newProgram.deadline" type="date" class="form-input" required>
            </div>

            <div class="form-group">
              <label class="form-label">Мест</label>
              <input v-model="newProgram.availableSlots" type="number" class="form-input" required>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="showAddProgramModal = false">
              Отмена
            </button>
            <button type="submit" class="btn btn-primary">
              Добавить программу
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Модальное окно номинации -->
    <div v-if="showNominateModal" class="modal" @click.self="showNominateModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h2>{{ nominateDecision ? 'Номинировать студента' : 'Отклонить заявку' }}</h2>
          <button class="modal-close" @click="showNominateModal = false">×</button>
        </div>
        <form @submit.prevent="confirmNomination" class="modal-body">
          <div class="form-group">
            <label class="form-label">Комментарий</label>
            <textarea 
              v-model="nominationComment" 
              class="form-textarea" 
              placeholder="Добавьте комментарий к решению..."
              rows="4"
            ></textarea>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="showNominateModal = false">
              Отмена
            </button>
            <button 
              type="submit" 
              class="btn" 
              :class="nominateDecision ? 'btn-success' : 'btn-danger'"
            >
              {{ nominateDecision ? 'Номинировать' : 'Не номинировать' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Модальное окно редактирования номинации -->
    <div v-if="showEditNominationModal" class="modal" @click.self="showEditNominationModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h2>Изменить статус номинации</h2>
          <button class="modal-close" @click="showEditNominationModal = false">×</button>
        </div>
        <form @submit.prevent="confirmNomination" class="modal-body">
          <div v-if="currentApplication" class="alert alert-info mb-3">
            <p><strong>Студент:</strong> {{ currentApplication.studentName }}</p>
            <p><strong>Текущий статус:</strong> 
              <span v-if="currentApplication.nominationStatus === 'nominated'" class="badge badge-green">
                Номинирован
              </span>
              <span v-else class="badge badge-red">
                Не номинирован
              </span>
            </p>
          </div>

          <div class="form-group">
            <label class="form-label">Новый статус</label>
            <div style="display: flex; gap: 12px;">
              <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input 
                  type="radio" 
                  v-model="nominateDecision" 
                  :value="true"
                  style="cursor: pointer;"
                >
                <span>Номинировать</span>
              </label>
              <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input 
                  type="radio" 
                  v-model="nominateDecision" 
                  :value="false"
                  style="cursor: pointer;"
                >
                <span>Не номинировать</span>
              </label>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Комментарий</label>
            <textarea 
              v-model="nominationComment" 
              class="form-textarea" 
              placeholder="Обновите или добавьте комментарий..."
              rows="4"
            ></textarea>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="showEditNominationModal = false">
              Отмена
            </button>
            <button type="submit" class="btn btn-primary">
              Сохранить изменения
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
// Проверь, чтобы ref была внутри фигурных скобок
import { ref, computed, onMounted } from 'vue'
import { useProgramsStore } from '../stores/programs.js'
import Navbar from '../components/Navbar.vue'
import ProgramCard from '../components/ProgramCard.vue'
import ApplicationCard from '../components/ApplicationCard.vue'

export default {
  name: 'AdminDashboard',
  components: {
    Navbar,
    ProgramCard,
    ApplicationCard
  },
  setup() {
    const programsStore = useProgramsStore()

    const activeTab = ref('programs')
    const selectedType = ref('bilateral')
    const applicationsFilter = ref('all')
    const showAddProgramModal = ref(false)
    const showNominateModal = ref(false)
    const showEditNominationModal = ref(false)
    const nominateDecision = ref(true)
    const nominationComment = ref('')
    const currentApplication = ref(null)

    const newProgram = ref({
      type: 'bilateral',
      university: '',
      country: '',
      description: '',
      duration: '',
      deadline: '',
      availableSlots: 0,
      requirements: [],
      documents: []
    })

    const menuItems = []

    const tabs = computed(() => [
      { value: 'programs', label: 'Программы' },
      { 
        value: 'applications', 
        label: 'Заявки', 
        count: programsStore.applications.length 
      }
    ])

    const programTypes = [
      { value: 'all', label: 'Все программы' },
      { value: 'bilateral', label: 'Bilateral' },
      { value: 'erasmus', label: 'Erasmus+' },
      { value: 'dualDegree', label: 'Двойной диплом' }
    ]

    const filteredPrograms = computed(() => {
      return programsStore.getProgramsByType(selectedType.value)
    })

    const filteredApplications = computed(() => {
      if (applicationsFilter.value === 'all') {
        return programsStore.getAllApplications
      }
      return programsStore.getApplicationsByType(applicationsFilter.value)
    })

    const stats = computed(() => {
      const apps = programsStore.applications
      return {
        total: apps.length,
        pending: apps.filter(a => a.status === 'pending').length,
        nominated: apps.filter(a => a.nominationStatus === 'nominated').length,
        notNominated: apps.filter(a => a.nominationStatus === 'not_nominated').length
      }
    })

    const addProgram = () => {
      programsStore.addProgram(newProgram.value.type, newProgram.value)
      showAddProgramModal.value = false
      resetNewProgram()
    }

    const resetNewProgram = () => {
      newProgram.value = {
        type: 'bilateral',
        university: '',
        country: '',
        description: '',
        duration: '',
        deadline: '',
        availableSlots: 0,
        requirements: [],
        documents: []
      }
    }

    const editProgram = (program) => {
      alert('Функция редактирования в разработке')
    }

    const deleteProgram = (program) => {
      if (confirm(`Удалить программу "${program.university}"?`)) {
        programsStore.deleteProgram(program.type, program.id)
      }
    }

    const viewProgramDetails = (program) => {
      alert('Просмотр деталей программы')
    }

    const handleNominate = (application, decision) => {
      currentApplication.value = application
      nominateDecision.value = decision
      nominationComment.value = application.adminComment || ''
      
      // Если заявка уже проверена, открываем модалку редактирования
      if (application.status === 'reviewed') {
        showEditNominationModal.value = true
      } else {
        showNominateModal.value = true
      }
    }

    const confirmNomination = () => {
      if (currentApplication.value) {
        programsStore.nominateStudent(
          currentApplication.value.id,
          nominateDecision.value,
          nominationComment.value
        )
        showNominateModal.value = false
        showEditNominationModal.value = false
        currentApplication.value = null
        nominationComment.value = ''
      }
    }

    onMounted(() => {
      programsStore.loadFromLocalStorage()
      programsStore.initDemoData()
    })

    return {
      activeTab,
      selectedType,
      applicationsFilter,
      showAddProgramModal,
      showNominateModal,
      showEditNominationModal,
      nominateDecision,
      nominationComment,
      newProgram,
      menuItems,
      tabs,
      programTypes,
      filteredPrograms,
      filteredApplications,
      stats,
      addProgram,
      editProgram,
      deleteProgram,
      viewProgramDetails,
      handleNominate,
      confirmNomination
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
  margin-bottom: 24px;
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

.empty-state p {
  font-size: 16px;
  color: var(--gray-600);
}

.stat-card {
  background: var(--white);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  gap: 16px;
  align-items: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-label {
  font-size: 13px;
  color: var(--gray-600);
  margin-bottom: 4px;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--gray-900);
}

.tab-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  background: var(--alatoo-red);
  color: var(--white);
  border-radius: 10px;
  font-size: 11px;
  font-weight: 600;
  margin-left: 8px;
}

/* Modal */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: var(--white);
  border-radius: 12px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 1px solid var(--gray-200);
}

.modal-header h2 {
  font-size: 20px;
  font-weight: 600;
  color: var(--gray-900);
}

.modal-close {
  background: none;
  border: none;
  font-size: 32px;
  color: var(--gray-400);
  cursor: pointer;
  line-height: 1;
  padding: 0;
  width: 32px;
  height: 32px;
}

.modal-close:hover {
  color: var(--gray-600);
}

.modal-body {
  padding: 24px;
}

.modal-footer {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 24px;
}
</style>