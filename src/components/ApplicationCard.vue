<template>
  <div class="application-card card">
    <div class="application-header">
      <div>
        <h3 class="application-university">{{ application.universityName }}</h3>
        <p class="application-type">{{ getTypeLabel(application.programType) }}</p>
      </div>
      <span class="badge" :class="getStatusBadgeClass(application.status)">
        {{ getStatusLabel(application.status) }}
      </span>
    </div>
Ы
    <div v-if="showStudentInfo" class="application-student">
      <p><strong>Студент:</strong> {{ application.studentName }}</p>
      <p><strong>ID:</strong> {{ application.studentId }}</p>
    </div>

    <div class="application-info">
      <div class="info-row">
        <span class="info-label">Дата подачи:</span>
        <span class="info-value">{{ formatDate(application.submittedAt) }}</span>
      </div>
      <div v-if="application.reviewedAt" class="info-row">
        <span class="info-label">Дата проверки:</span>
        <span class="info-value">{{ formatDate(application.reviewedAt) }}</span>
      </div>
    </div>

    <!-- Статус номинации -->
    <div v-if="application.nominationStatus" class="nomination-status">
      <div 
        class="nomination-badge" 
        :class="application.nominationStatus === 'nominated' ? 'nominated' : 'not-nominated'"
      >
        <svg v-if="application.nominationStatus === 'nominated'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
        {{ application.nominationStatus === 'nominated' ? 'Номинирован' : 'Не номинирован' }}
      </div>
      <p v-if="application.adminComment" class="admin-comment">
        {{ application.adminComment }}
      </p>
    </div>

    <!-- Документы -->
    <div v-if="application.documents" class="application-documents">
      <p class="documents-title">Документы:</p>
      <div class="documents-list">
        <span 
          v-for="(doc, key) in application.documents" 
          :key="key"
          class="document-badge"
        >
          📄 {{ getDocumentName(key) }}
        </span>
      </div>
    </div>

    <!-- Действия -->
    <div class="application-actions">
      <button 
        v-if="showViewButton" 
        class="btn btn-secondary" 
        @click="$emit('view', application)"
      >
        Просмотр
      </button>
      <button 
        v-if="showNominateButtons" 
        class="btn btn-primary" 
        @click="$emit('nominate', application, true)"
      >
        {{ application.status === 'reviewed' ? 'Изменить статус' : 'Номинировать' }}
      </button>
      <button 
        v-if="showNominateButtons && application.status === 'pending'" 
        class="btn btn-danger" 
        @click="$emit('nominate', application, false)"
      >
        Не номинировать
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ApplicationCard',
  props: {
    application: {
      type: Object,
      required: true
    },
    showStudentInfo: {
      type: Boolean,
      default: false
    },
    showViewButton: {
      type: Boolean,
      default: true
    },
    showNominateButtons: {
      type: Boolean,
      default: false
    }
  },
  emits: ['view', 'nominate'],
  methods: {
    getTypeLabel(type) {
      const labels = {
        bilateral: 'Bilateral',
        erasmus: 'Erasmus+',
        dualDegree: 'Двойной диплом'
      }
      return labels[type] || type
    },
    getStatusLabel(status) {
      const labels = {
        pending: 'На рассмотрении',
        reviewed: 'Проверено'
      }
      return labels[status] || status
    },
    getStatusBadgeClass(status) {
      const classes = {
        pending: 'badge-yellow',
        reviewed: 'badge-blue'
      }
      return classes[status] || 'badge-gray'
    },
    getDocumentName(key) {
      const names = {
        passport: 'Паспорт',
        transcript: 'Транскрипт',
        languageCert: 'Языковой сертификат',
        motivationLetter: 'Мотивационное письмо',
        recommendations: 'Рекомендации'
      }
      return names[key] || key
    },
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('ru-RU', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }
}
</script>

<style scoped>
.application-card {
  border-left: 4px solid var(--alatoo-blue);
}

.application-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--gray-200);
}

.application-university {
  font-size: 18px;
  font-weight: 600;
  color: var(--gray-900);
  margin-bottom: 4px;
}

.application-type {
  font-size: 13px;
  color: var(--gray-600);
}

.application-student {
  background: var(--gray-50);
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 16px;
}

.application-student p {
  font-size: 14px;
  color: var(--gray-700);
  margin-bottom: 4px;
}

.application-info {
  margin-bottom: 16px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
}

.info-label {
  color: var(--gray-600);
}

.info-value {
  color: var(--gray-900);
  font-weight: 500;
}

.nomination-status {
  background: var(--gray-50);
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 16px;
}

.nomination-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 8px;
}

.nomination-badge.nominated {
  background: var(--success);
  color: var(--white);
}

.nomination-badge.not-nominated {
  background: var(--danger);
  color: var(--white);
}

.admin-comment {
  font-size: 13px;
  color: var(--gray-700);
  font-style: italic;
  margin-top: 8px;
}

.application-documents {
  margin-bottom: 16px;
}

.documents-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--gray-700);
  margin-bottom: 8px;
}

.documents-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.document-badge {
  font-size: 12px;
  padding: 4px 8px;
  background: var(--gray-100);
  color: var(--gray-700);
  border-radius: 4px;
}

.application-actions {
  display: flex;
  gap: 8px;
}

.application-actions .btn {
  flex: 1;
  font-size: 13px;
}
</style>