<template>
  <div class="maintenance-indicator" v-if="shouldShow">
    <button
      @click="togglePopover"
      class="indicator-badge"
      :class="badgeClass"
      :title="tooltipText"
    >
      <span class="status-dot" :class="dotClass"></span>
      <span class="status-text">{{ statusText }}</span>
    </button>

    <!-- Popover -->
    <div
      v-if="showPopover"
      class="indicator-popover"
      @click.stop
    >
      <div class="popover-header">
        <span class="popover-title">{{ popoverTitle }}</span>
        <button @click="closePopover" class="close-btn">
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
      <div class="popover-content">
        <p class="popover-message">{{ maintenanceStore.message }}</p>
        <div v-if="maintenanceStore.formattedStartTime && maintenanceStore.isPreWarning" class="popover-info">
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
          <span>Starts: {{ maintenanceStore.formattedStartTime }}</span>
        </div>
        <div v-if="maintenanceStore.formattedEndTime && maintenanceStore.isActive" class="popover-info">
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
          <span>Expected back: {{ maintenanceStore.formattedEndTime }}</span>
        </div>
      </div>
    </div>

    <!-- Click outside handler -->
    <div
      v-if="showPopover"
      @click="closePopover"
      class="popover-overlay"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMaintenanceStore } from '@/stores/maintenance.store'

const maintenanceStore = useMaintenanceStore()
const showPopover = ref(false)

const shouldShow = computed(() => {
  return maintenanceStore.isPreWarning || maintenanceStore.isActive
})

const statusText = computed(() => {
  if (maintenanceStore.isPreWarning && !maintenanceStore.isActive) {
    return 'Pre-Warning'
  } else if (maintenanceStore.isActive && maintenanceStore.isGraceful) {
    return 'Graceful'
  } else if (maintenanceStore.isActive) {
    return 'Maintenance'
  }
  return 'Normal'
})

const badgeClass = computed(() => {
  if (maintenanceStore.isPreWarning && !maintenanceStore.isActive) {
    return 'badge-warning'
  } else if (maintenanceStore.isActive) {
    return 'badge-active'
  }
  return 'badge-normal'
})

const dotClass = computed(() => {
  if (maintenanceStore.isPreWarning && !maintenanceStore.isActive) {
    return 'dot-warning'
  } else if (maintenanceStore.isActive) {
    return 'dot-active'
  }
  return 'dot-normal'
})

const tooltipText = computed(() => {
  if (maintenanceStore.isPreWarning && !maintenanceStore.isActive) {
    return `Maintenance starting in ${maintenanceStore.startsInMinutes} minute${maintenanceStore.startsInMinutes !== 1 ? 's' : ''}`
  } else if (maintenanceStore.isActive && maintenanceStore.isGraceful) {
    return 'Maintenance active - Graceful period'
  } else if (maintenanceStore.isActive) {
    return 'System under maintenance'
  }
  return 'System operational'
})

const popoverTitle = computed(() => {
  if (maintenanceStore.isPreWarning && !maintenanceStore.isActive) {
    return 'Maintenance Starting Soon'
  } else if (maintenanceStore.isActive && maintenanceStore.isGraceful) {
    return 'Maintenance - Graceful Period'
  } else if (maintenanceStore.isActive) {
    return 'System Maintenance'
  }
  return 'System Status'
})

function togglePopover() {
  showPopover.value = !showPopover.value
}

function closePopover() {
  showPopover.value = false
}
</script>

<style scoped>
.maintenance-indicator {
  position: relative;
}

.indicator-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid;
  cursor: pointer;
  transition: all 0.2s;
}

.indicator-badge:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

/* Normal state (green) */
.badge-normal {
  background: rgba(34, 197, 94, 0.15);
  border-color: rgba(34, 197, 94, 0.3);
  color: rgb(34, 197, 94);
}

/* Pre-warning state (orange) */
.badge-warning {
  background: rgba(251, 146, 60, 0.15);
  border-color: rgba(251, 146, 60, 0.3);
  color: rgb(251, 146, 60);
}

/* Active maintenance state (amber/yellow) */
.badge-active {
  background: rgba(245, 158, 11, 0.15);
  border-color: rgba(245, 158, 11, 0.3);
  color: rgb(251, 191, 36);
}

.status-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.dot-normal {
  background: rgb(34, 197, 94);
}

.dot-warning {
  background: rgb(251, 146, 60);
}

.dot-active {
  background: rgb(251, 191, 36);
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.status-text {
  white-space: nowrap;
}

/* Popover */
.indicator-popover {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  z-index: 50;
  width: 20rem;
  background: white;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 0.75rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.popover-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  background: rgba(0, 0, 0, 0.02);
}

.popover-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.8);
}

.close-btn {
  padding: 0.25rem;
  border-radius: 0.375rem;
  color: rgba(0, 0, 0, 0.5);
  transition: all 0.2s;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.05);
  color: rgba(0, 0, 0, 0.8);
}

.popover-content {
  padding: 1rem;
}

.popover-message {
  font-size: 0.875rem;
  color: rgba(0, 0, 0, 0.7);
  margin-bottom: 0.75rem;
}

.popover-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: rgba(0, 0, 0, 0.6);
  padding: 0.5rem;
  background: rgba(0, 0, 0, 0.03);
  border-radius: 0.5rem;
  margin-top: 0.5rem;
}

.popover-overlay {
  position: fixed;
  inset: 0;
  z-index: 40;
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .indicator-popover {
    background: rgba(30, 41, 59, 0.95);
    border-color: rgba(255, 255, 255, 0.1);
  }

  .popover-header {
    border-bottom-color: rgba(255, 255, 255, 0.1);
    background: rgba(0, 0, 0, 0.2);
  }

  .popover-title {
    color: rgba(255, 255, 255, 0.9);
  }

  .close-btn {
    color: rgba(255, 255, 255, 0.5);
  }

  .close-btn:hover {
    background: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.9);
  }

  .popover-message {
    color: rgba(255, 255, 255, 0.7);
  }

  .popover-info {
    color: rgba(255, 255, 255, 0.6);
    background: rgba(255, 255, 255, 0.05);
  }
}

@media (max-width: 640px) {
  .indicator-popover {
    width: 16rem;
  }

  .status-text {
    display: none;
  }
}
</style>
