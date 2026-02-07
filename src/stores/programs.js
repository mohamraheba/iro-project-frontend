import { defineStore } from 'pinia'

export const useProgramsStore = defineStore('programs', {
  state: () => ({
    programs: {
      bilateral: [
        {
          id: 1,
          type: 'bilateral',
          university: 'University of Warsaw',
          country: 'Poland',
          description: 'Программа обмена на один семестр с Варшавским университетом',
          duration: '1 семестр',
          deadline: '2025-02-15',
          availableSlots: 5,
          requirements: [
            'GPA не ниже 3.5',
            'Знание английского языка (IELTS 6.0 или эквивалент)',
            'Мотивационное письмо',
            'Рекомендательное письмо от преподавателя'
          ],
          documents: [
            'Копия паспорта',
            'Академическая справка (транскрипт)',
            'Сертификат языкового теста',
            'Мотивационное письмо',
            'Рекомендательное письмо',
            'Медицинская справка'
          ]
        },
        {
          id: 2,
          type: 'bilateral',
          university: 'Ankara University',
          country: 'Turkey',
          description: 'Обмен студентами с Анкарским университетом',
          duration: '1 семестр',
          deadline: '2025-03-01',
          availableSlots: 3,
          requirements: [
            'GPA не ниже 3.3',
            'Знание английского или турецкого языка',
            'Мотивационное письмо'
          ],
          documents: [
            'Копия паспорта',
            'Академическая справка',
            'Языковой сертификат',
            'Мотивационное письмо'
          ]
        }
      ],
      erasmus: [
        {
          id: 3,
          type: 'erasmus',
          university: 'Technical University of Berlin',
          country: 'Germany',
          description: 'Программа Erasmus+ в Техническом университете Берлина',
          duration: '1-2 семестра',
          deadline: '2025-02-28',
          availableSlots: 4,
          requirements: [
            'GPA не ниже 3.7',
            'Знание английского языка (IELTS 6.5)',
            'Мотивационное письмо',
            'CV на английском языке'
          ],
          documents: [
            'Копия паспорта',
            'Транскрипт оценок',
            'IELTS/TOEFL сертификат',
            'CV',
            'Мотивационное письмо',
            'Learning Agreement'
          ]
        },
        {
          id: 4,
          type: 'erasmus',
          university: 'University of Barcelona',
          country: 'Spain',
          description: 'Erasmus+ обмен с Университетом Барселоны',
          duration: '1 семестр',
          deadline: '2025-03-15',
          availableSlots: 2,
          requirements: [
            'GPA не ниже 3.6',
            'Знание английского или испанского языка',
            'Мотивационное письмо'
          ],
          documents: [
            'Копия паспорта',
            'Академическая справка',
            'Языковой сертификат',
            'CV',
            'Мотивационное письмо'
          ]
        }
      ],
      dualDegree: [
        {
          id: 5,
          type: 'dualDegree',
          university: 'Istanbul Aydin University',
          country: 'Turkey',
          description: 'Программа двойного диплома 2+2. Два года в Ала-Тоо, два года в Стамбуле',
          duration: '2 года',
          deadline: '2025-04-01',
          availableSlots: 10,
          requirements: [
            'Завершение 2 курса',
            'GPA не ниже 3.5',
            'Знание английского или турецкого языка',
            'Финансовая возможность обучения'
          ],
          documents: [
            'Копия паспорта',
            'Полный транскрипт за 2 года',
            'Языковой сертификат',
            'Мотивационное письмо',
            'Рекомендательные письма (2 шт)',
            'Финансовая гарантия',
            'Медицинская справка'
          ]
        },
        {
          id: 6,
          type: 'dualDegree',
          university: 'Kazakh-British Technical University',
          country: 'Kazakhstan',
          description: 'Программа двойного диплома с КБТУ',
          duration: '2 года',
          deadline: '2025-03-20',
          availableSlots: 8,
          requirements: [
            'Завершение 2 курса',
            'GPA не ниже 3.7',
            'Знание английского языка (IELTS 6.0)',
            'Техническая специальность'
          ],
          documents: [
            'Копия паспорта',
            'Транскрипт оценок',
            'IELTS сертификат',
            'Мотивационное письмо',
            'Портфолио проектов'
          ]
        }
      ]
    },
    applications: [],
    currentApplication: null
  }),

  getters: {
    getProgramsByType: (state) => (type) => {
      return state.programs[type] || []
    },

    getProgramById: (state) => (id) => {
      const allPrograms = [
        ...state.programs.bilateral,
        ...state.programs.erasmus,
        ...state.programs.dualDegree
      ]
      return allPrograms.find(p => p.id === id)
    },

    getApplicationsByStudent: (state) => (studentId) => {
      return state.applications.filter(app => app.studentId === studentId)
    },

    getAllApplications: (state) => state.applications,

    getApplicationsByType: (state) => (type) => {
      return state.applications.filter(app => app.programType === type)
    }
  },

  actions: {
    // Админ: Добавить программу
    addProgram(type, program) {
      const newProgram = {
        ...program,
        id: Date.now(),
        type
      }
      this.programs[type].push(newProgram)
      this.saveToLocalStorage()
    },

    // Админ: Обновить программу
    updateProgram(type, programId, updatedData) {
      const index = this.programs[type].findIndex(p => p.id === programId)
      if (index !== -1) {
        this.programs[type][index] = {
          ...this.programs[type][index],
          ...updatedData
        }
        this.saveToLocalStorage()
      }
    },

    // Админ: Удалить программу
    deleteProgram(type, programId) {
      this.programs[type] = this.programs[type].filter(p => p.id !== programId)
      this.saveToLocalStorage()
    },

    // Студент: Подать заявку
    submitApplication(applicationData) {
      const newApplication = {
        id: Date.now(),
        ...applicationData,
        status: 'pending',
        submittedAt: new Date().toISOString(),
        nominationStatus: null
      }
      this.applications.push(newApplication)
      this.saveToLocalStorage()
      return newApplication
    },

    // Админ: Номинировать студента
    nominateStudent(applicationId, nominated, comment = '') {
      const application = this.applications.find(app => app.id === applicationId)
      if (application) {
        application.status = 'reviewed'
        application.nominationStatus = nominated ? 'nominated' : 'not_nominated'
        application.adminComment = comment
        application.reviewedAt = new Date().toISOString()
        this.saveToLocalStorage()
      }
    },

    // Сохранение в localStorage
    saveToLocalStorage() {
      localStorage.setItem('alatoo_programs', JSON.stringify(this.programs))
      localStorage.setItem('alatoo_applications', JSON.stringify(this.applications))
    },

    // Загрузка из localStorage
    loadFromLocalStorage() {
      const savedPrograms = localStorage.getItem('alatoo_programs')
      const savedApplications = localStorage.getItem('alatoo_applications')

      if (savedPrograms) {
        this.programs = JSON.parse(savedPrograms)
      }
      if (savedApplications) {
        this.applications = JSON.parse(savedApplications)
      }
    },

    // Инициализация демо данных
    initDemoData() {
      this.applications = [
        {
          id: 1,
          studentId: 'STU2022001',
          studentName: 'Айбек Орозбеков',
          programId: 1,
          programType: 'bilateral',
          universityName: 'University of Warsaw',
          status: 'pending',
          nominationStatus: null,
          submittedAt: '2024-12-01T10:00:00',
          documents: {
            passport: 'passport_001.pdf',
            transcript: 'transcript_001.pdf',
            languageCert: 'ielts_001.pdf',
            motivationLetter: 'motivation_001.pdf'
          }
        },
        {
          id: 2,
          studentId: 'STU2022045',
          studentName: 'Айжан Султанова',
          programId: 5,
          programType: 'dualDegree',
          universityName: 'Istanbul Aydin University',
          status: 'reviewed',
          nominationStatus: 'nominated',
          submittedAt: '2024-11-28T14:30:00',
          reviewedAt: '2024-12-05T09:00:00',
          adminComment: 'Отличные результаты, рекомендуем к номинации',
          documents: {
            passport: 'passport_045.pdf',
            transcript: 'transcript_045.pdf',
            languageCert: 'toefl_045.pdf',
            motivationLetter: 'motivation_045.pdf',
            recommendations: ['rec1_045.pdf', 'rec2_045.pdf']
          }
        }
      ]
    }
  }
})