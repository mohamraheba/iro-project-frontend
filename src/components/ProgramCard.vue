<template>
  <div class="program-card card">
    <div class="program-card-header">
      <div class="program-card-flag">
        <span class="flag-emoji">{{ getFlagEmoji(program.country) }}</span>
      </div>
      <div class="program-card-type">
        <span class="badge" :class="getBadgeClass(program.type)">
          {{ getTypeLabel(program.type) }}
        </span>
      </div>
    </div>

    <h3 class="program-card-title">{{ program.university }}</h3>
    <p class="program-card-country">{{ program.country }}</p>
    <p class="program-card-description">{{ program.description }}</p>

    <div class="program-card-info">
      <div class="info-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <span>{{ program.duration }}</span>
      </div>
      <div class="info-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
        <span>До {{ formatDate(program.deadline) }}</span>
      </div>
      <div class="info-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
        <span>{{ program.availableSlots }} мест</span>
      </div>
    </div>

    <div class="program-card-actions">
      <button class="btn btn-secondary" @click="$emit('view-details', program)">
        Подробнее
      </button>
      <button 
        v-if="showApplyButton" 
        class="btn btn-primary" 
        @click="$emit('apply', program)"
        :disabled="program.availableSlots === 0"
      >
        Подать заявку
      </button>
      <button 
        v-if="showEditButton" 
        class="btn btn-secondary" 
        @click="$emit('edit', program)"
      >
        Редактировать
      </button>
      <button 
        v-if="showDeleteButton" 
        class="btn btn-danger" 
        @click="$emit('delete', program)"
      >
        Удалить
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProgramCard',
  props: {
    program: {
      type: Object,
      required: true
    },
    showApplyButton: {
      type: Boolean,
      default: false
    },
    showEditButton: {
      type: Boolean,
      default: false
    },
    showDeleteButton: {
      type: Boolean,
      default: false
    }
  },
  emits: ['view-details', 'apply', 'edit', 'delete'],
  methods: {
    getBadgeClass(type) {
      const classes = {
        bilateral: 'badge-blue',
        erasmus: 'badge-green',
        dualDegree: 'badge-red'
      }
      return classes[type] || 'badge-gray'
    },
    getTypeLabel(type) {
      const labels = {
        bilateral: 'Bilateral',
        erasmus: 'Erasmus+',
        dualDegree: 'Двойной диплом'
      }
      return labels[type] || type
    },
    getFlagEmoji(country) {
      const flags = {
        'Poland': '🇵🇱',
        'Turkey': '🇹🇷',
        'Germany': '🇩🇪',
        'Spain': '🇪🇸',
        'Kazakhstan': '🇰🇿'
      }
      return flags[country] || '🌍'
    },
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
    }
  }
}
</script>

<style scoped>
.program-card {
  transition: transform 0.2s, box-shadow 0.2s;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.program-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.program-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.program-card-flag {
  font-size: 32px;
}

.program-card-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--gray-900);
  margin-bottom: 4px;
}

.program-card-country {
  font-size: 14px;
  color: var(--gray-600);
  margin-bottom: 12px;
}

.program-card-description {
  font-size: 14px;
  color: var(--gray-700);
  line-height: 1.5;
  margin-bottom: 16px;
  flex: 1;
}

.program-card-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: var(--gray-50);
  border-radius: 8px;
  margin-bottom: 16px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--gray-700);
}

.info-item svg {
  color: var(--alatoo-blue);
}

.program-card-actions {
  display: flex;
  gap: 8px;
}

.program-card-actions .btn {
  flex: 1;
  font-size: 13px;
  padding: 8px 12px;
}
</style>