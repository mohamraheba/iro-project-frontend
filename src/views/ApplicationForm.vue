<template>
  <div>
    <Navbar subtitle="Подача заявки" />

    <div class="page-container container">
      <div v-if="program" class="application-form-container">
        <!-- Кнопка назад -->
        <button class="btn btn-secondary mb-3" @click="goBack">
          ← Назад
        </button>

        <!-- Заголовок -->
        <div class="form-header mb-4">
          <h1>Заявка на программу обмена</h1>
          <p>{{ program.university }}, {{ program.country }}</p>
        </div>

        <!-- Прогресс -->
        <div class="progress-bar mb-4">
          <div 
            v-for="(step, index) in steps" 
            :key="index"
            class="progress-step"
            :class="{ 
              active: currentStep === index, 
              completed: currentStep > index 
            }"
          >
            <div class="progress-step-circle">
              <span v-if="currentStep > index">✓</span>
              <span v-else>{{ index + 1 }}</span>
            </div>
            <p>{{ step.label }}</p>
          </div>
        </div>

        <!-- Форма -->
        <form @submit.prevent="handleSubmit" class="card">
          <!-- Шаг 1: Личная информация -->
          <div v-show="currentStep === 0">
            <h2 class="section-title">Личная информация</h2>
            
            <div class="grid grid-2">
              <div class="form-group">
                <label class="form-label">Имя</label>
                <input 
                  v-model="formData.firstName" 
                  type="text" 
                  class="form-input" 
                  required
                  disabled
                >
              </div>

              <div class="form-group">
                <label class="form-label">Фамилия</label>
                <input 
                  v-model="formData.lastName" 
                  type="text" 
                  class="form-input" 
                  required
                  disabled
                >
              </div>
            </div>

            <div class="grid grid-2">
              <div class="form-group">
                <label class="form-label">Email</label>
                <input 
                  v-model="formData.email" 
                  type="email" 
                  class="form-input" 
                  required
                  disabled
                >
              </div>

              <div class="form-group">
                <label class="form-label">Телефон</label>
                <input 
                  v-model="formData.phone" 
                  type="tel" 
                  class="form-input" 
                  placeholder="+996 XXX XXX XXX"
                  required
                >
              </div>
            </div>

            <div class="grid grid-2">
              <div class="form-group">
                <label class="form-label">Факультет</label>
                <input 
                  v-model="formData.faculty" 
                  type="text" 
                  class="form-input" 
                  required
                  disabled
                >
              </div>

              <div class="form-group">
                <label class="form-label">Специальность</label>
                <input 
                  v-model="formData.major" 
                  type="text" 
                  class="form-input" 
                  required
                  disabled
                >
              </div>
            </div>

            <div class="grid grid-2">
              <div class="form-group">
                <label class="form-label">Курс</label>
                <select v-model="formData.year" class="form-select" required>
                  <option value="">Выберите курс</option>
                  <option value="2">2 курс</option>
                  <option value="3">3 курс</option>
                  <option value="4">4 курс</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label">GPA</label>
                <input 
                  v-model="formData.gpa" 
                  type="number" 
                  step="0.01" 
                  class="form-input" 
                  required
                  disabled
                >
              </div>
            </div>
          </div>

          <!-- Шаг 2: Мотивационное письмо -->
          <div v-show="currentStep === 1">
            <h2 class="section-title">Мотивационное письмо</h2>
            
            <div class="form-group">
              <label class="form-label">Почему вы хотите участвовать в этой программе?</label>
              <textarea 
                v-model="formData.motivation" 
                class="form-textarea" 
                rows="8"
                placeholder="Расскажите о своей мотивации, целях и ожиданиях от программы обмена..."
                required
              ></textarea>
              <p class="form-help">Минимум 200 слов</p>
            </div>

            <div class="form-group">
              <label class="form-label">Какие навыки и знания вы хотите получить?</label>
              <textarea 
                v-model="formData.expectedSkills" 
                class="form-textarea" 
                rows="6"
                placeholder="Опишите, какие навыки и знания вы планируете получить..."
                required
              ></textarea>
            </div>

            <div class="form-group">
              <label class="form-label">Языковые навыки</label>
              <textarea 
                v-model="formData.languageSkills" 
                class="form-textarea" 
                rows="4"
                placeholder="Укажите уровень владения английским и другими иностранными языками..."
                required
              ></textarea>
            </div>
          </div>

          <!-- Шаг 3: Загрузка документов -->
          <div v-show="currentStep === 2">
            <h2 class="section-title">Загрузка документов</h2>
            
            <div class="upload-instructions alert alert-info mb-3">
              <p><strong>Требования к документам:</strong></p>
              <ul>
                <li>Формат: PDF, JPG, PNG</li>
                <li>Максимальный размер: 5 МБ на файл</li>
                <li>Документы должны быть читаемыми и актуальными</li>
              </ul>
            </div>

            <div class="document-uploads">
              <div 
                v-for="doc in requiredDocuments" 
                :key="doc.key"
                class="upload-item"
              >
                <div class="upload-header">
                  <label class="form-label">{{ doc.label }} <span class="required">*</span></label>
                  <span 
                    v-if="formData.documents[doc.key]" 
                    class="badge badge-green"
                  >
                    Загружено
                  </span>
                </div>
                <input 
                  type="file" 
                  :id="doc.key"
                  class="form-input"
                  accept=".pdf,.jpg,.jpeg,.png"
                  @change="handleFileUpload($event, doc.key)"
                  required
                >
                <p class="form-help">{{ doc.description }}</p>
              </div>
            </div>
          </div>

          <!-- Навигация по шагам -->
          <div class="form-navigation">
            <button 
              v-if="currentStep > 0"
              type="button" 
              class="btn btn-secondary" 
              @click="previousStep"
            >
              ← Назад
            </button>
            
            <div style="flex: 1;"></div>

            <button 
              v-if="currentStep < steps.length - 1"
              type="button" 
              class="btn btn-primary" 
              @click="nextStep"
            >
              Далее →
            </button>

            <button 
              v-else
              type="submit" 
              class="btn btn-success" 
              :disabled="submitting"
            >
              <span v-if="submitting" class="loading"></span>
              <span v-else>Подать заявку</span>
            </button>
          </div>
        </form>
      </div>

      <div v-else class="empty-state">
        <p>Программа не найдена</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
// ЗАМЕНИЛИ @ на ../ (выходим из views в src, чтобы найти папки)
import { useAuthStore } from '../stores/auth.js'
import { useProgramsStore } from '../stores/programs.js'
import Navbar from '../components/Navbar.vue'

export default {
  name: 'ApplicationForm',
  components: {
    Navbar
  },
  setup() {
    const router = useRouter()
    const route = useRoute()
    const authStore = useAuthStore()
    const programsStore = useProgramsStore()

    const currentStep = ref(0)
    const submitting = ref(false)

    const steps = [
      { label: 'Личные данные' },
      { label: 'Мотивация' },
      { label: 'Документы' }
    ]

    const formData = ref({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      faculty: '',
      major: '',
      year: '',
      gpa: '',
      motivation: '',
      expectedSkills: '',
      languageSkills: '',
      documents: {}
    })

    const requiredDocuments = [
      {
        key: 'passport',
        label: 'Копия паспорта',
        description: 'Скан или фото паспорта (основная страница)'
      },
      {
        key: 'transcript',
        label: 'Академическая справка',
        description: 'Транскрипт оценок за все годы обучения'
      },
      {
        key: 'languageCert',
        label: 'Языковой сертификат',
        description: 'IELTS, TOEFL или другой языковой сертификат'
      },
      {
        key: 'motivationLetter',
        label: 'Мотивационное письмо',
        description: 'Письмо в формате PDF'
      }
    ]

    const program = computed(() => {
      return programsStore.getProgramById(parseInt(route.params.id))
    })

    const initializeForm = () => {
      const user = authStore.user
      if (user) {
        const [firstName, ...lastNameParts] = user.name.split(' ')
        formData.value.firstName = firstName
        formData.value.lastName = lastNameParts.join(' ')
        formData.value.email = user.email
        formData.value.faculty = user.faculty || ''
        formData.value.major = user.major || ''
        formData.value.gpa = user.gpa || ''
      }
    }

    const nextStep = () => {
      if (currentStep.value < steps.length - 1) {
        currentStep.value++
      }
    }

    const previousStep = () => {
      if (currentStep.value > 0) {
        currentStep.value--
      }
    }

    const handleFileUpload = (event, key) => {
      const file = event.target.files[0]
      if (file) {
        formData.value.documents[key] = file.name
      }
    }

    const handleSubmit = async () => {
      submitting.value = true
      await new Promise(resolve => setTimeout(resolve, 1500))

      const applicationData = {
        studentId: authStore.user.studentId,
        studentName: authStore.user.name,
        programId: program.value.id,
        programType: program.value.type,
        universityName: program.value.university,
        ...formData.value
      }

      programsStore.submitApplication(applicationData)
      submitting.value = false

      alert('Заявка успешно подана! Вы можете отслеживать статус в разделе "Мои заявки"')
      router.push({ name: 'student' })
    }

    const goBack = () => {
      router.push({ 
        name: 'program-details', 
        params: { type: route.params.type, id: route.params.id } 
      })
    }

    onMounted(() => {
      initializeForm()
    })

    return {
      currentStep,
      submitting,
      steps,
      formData,
      requiredDocuments,
      program,
      nextStep,
      previousStep,
      handleFileUpload,
      handleSubmit,
      goBack
    }
  }
}
</script>

<style scoped>
.application-form-container {
  max-width: 900px;
  margin: 0 auto;
}

.form-header h1 {
  font-size: 28px;
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: 4px;
}

.form-header p {
  font-size: 16px;
  color: var(--gray-600);
}

.progress-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  padding: 0 20px;
}

.progress-bar::before {
  content: '';
  position: absolute;
  top: 20px;
  left: 20px;
  right: 20px;
  height: 2px;
  background: var(--gray-200);
  z-index: 0;
}

.progress-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  position: relative;
  z-index: 1;
}

.progress-step-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--white);
  border: 2px solid var(--gray-300);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: var(--gray-500);
  transition: all 0.3s;
}

.progress-step.active .progress-step-circle {
  border-color: var(--alatoo-blue);
  background: var(--alatoo-blue);
  color: var(--white);
}

.progress-step.completed .progress-step-circle {
  border-color: var(--success);
  background: var(--success);
  color: var(--white);
}

.progress-step p {
  font-size: 13px;
  color: var(--gray-600);
  text-align: center;
}

.progress-step.active p {
  color: var(--alatoo-blue);
  font-weight: 600;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--gray-900);
  margin-bottom: 24px;
}

.form-help {
  font-size: 13px;
  color: var(--gray-500);
  margin-top: 4px;
}

.required {
  color: var(--danger);
}

.upload-instructions ul {
  margin: 8px 0 0 20px;
  font-size: 14px;
}

.upload-instructions li {
  margin-bottom: 4px;
}

.document-uploads {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.upload-item {
  padding: 16px;
  border: 1px solid var(--gray-200);
  border-radius: 8px;
}

.upload-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.form-navigation {
  display: flex;
  gap: 12px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--gray-200);
}

@media (max-width: 768px) {
  .progress-bar {
    padding: 0;
  }

  .progress-step p {
    font-size: 11px;
  }

  .grid-2 {
    grid-template-columns: 1fr;
  }
}
</style>