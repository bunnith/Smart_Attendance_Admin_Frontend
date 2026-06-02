import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useToast } from 'vue-toastification'
import api from '@/api/axios'

export interface MaintenanceState {
  isActive: boolean
  isReadOnly: boolean // Admin can view but not modify
  message: string
  endAt: string | null
  startAt: string | null
  isPreWarning: boolean
  startsInMinutes: number | null
  isGraceful: boolean
  isAffected: boolean
}

// Status indicator states
export type MaintenanceStatus = 'normal' | 'pre-warning' | 'active'

export const useMaintenanceStore = defineStore('maintenance', () => {
  const toast = useToast()

  // State
  const isActive = ref(false)
  const isReadOnly = ref(false)
  const message = ref('')
  const endAt = ref<string | null>(null)
  const startAt = ref<string | null>(null)
  const isPreWarning = ref(false)
  const startsInMinutes = ref<number | null>(null)
  const isGraceful = ref(false)
  const isAffected = ref(false)

  // Polling state
  const pollingInterval = ref<ReturnType<typeof setInterval> | null>(null)
  const isPolling = ref(false)
  const lastChecked = ref<Date | null>(null)

  // Previous state for change detection
  const previousIsActive = ref(false)
  const previousIsPreWarning = ref(false)

  // Constants
  const POLLING_INTERVAL_MS = 60000 // 60 seconds

  // Getters
  const formattedEndTime = computed(() => {
    if (!endAt.value) return null
    try {
      const date = new Date(endAt.value)
      return date.toLocaleString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short',
      })
    } catch {
      return endAt.value
    }
  })

  const formattedStartTime = computed(() => {
    if (!startAt.value) return null
    try {
      const date = new Date(startAt.value)
      return date.toLocaleString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return startAt.value
    }
  })

  // Current status indicator state
  const status = computed<MaintenanceStatus>(() => {
    if (isActive.value) return 'active'
    if (isPreWarning.value) return 'pre-warning'
    return 'normal'
  })

  // Can perform write operations (for proactive UI disabling)
  const canWrite = computed(() => {
    return !(isActive.value && isReadOnly.value)
  })

  // Actions
  function setMaintenance(data: Partial<MaintenanceState>) {
    if (data.isActive !== undefined) isActive.value = data.isActive
    if (data.isReadOnly !== undefined) isReadOnly.value = data.isReadOnly
    if (data.message !== undefined) message.value = data.message
    if (data.endAt !== undefined) endAt.value = data.endAt
    if (data.startAt !== undefined) startAt.value = data.startAt
    if (data.isPreWarning !== undefined) isPreWarning.value = data.isPreWarning
    if (data.startsInMinutes !== undefined) startsInMinutes.value = data.startsInMinutes
    if (data.isGraceful !== undefined) isGraceful.value = data.isGraceful
    if (data.isAffected !== undefined) isAffected.value = data.isAffected
  }

  function clearMaintenance() {
    isActive.value = false
    isReadOnly.value = false
    message.value = ''
    endAt.value = null
    startAt.value = null
    isPreWarning.value = false
    startsInMinutes.value = null
    isGraceful.value = false
    isAffected.value = false
  }

  async function checkMaintenanceStatus(): Promise<boolean> {
    try {
      const res = await api.get('/maintenance/status')
      const data = res.data
      
      lastChecked.value = new Date()

      // Store previous state for change detection
      const wasActive = isActive.value
      const wasPreWarning = isPreWarning.value

      if (data.maintenance_mode && data.is_affected !== false) {
        setMaintenance({
          isActive: true,
          message: data.maintenance_message,
          endAt: data.maintenance_end,
          startAt: data.maintenance_start,
          isPreWarning: data.is_pre_warning || false,
          startsInMinutes: data.starts_in_minutes,
          isGraceful: data.is_graceful || false,
          isAffected: data.is_affected !== false,
        })

        // Show toast for state transitions
        if (!wasActive && isActive.value && !data.is_pre_warning) {
          toast.warning('System is now in maintenance mode. Write operations are temporarily disabled.', {
            timeout: 8000,
          })
        } else if (!wasPreWarning && data.is_pre_warning) {
          toast.info(`Scheduled maintenance starting in ${data.starts_in_minutes} minutes.`, {
            timeout: 6000,
          })
        }

        return true
      } else if (data.is_pre_warning) {
        // Pre-warning but not yet active
        setMaintenance({
          isActive: false,
          isPreWarning: true,
          startsInMinutes: data.starts_in_minutes,
          startAt: data.maintenance_start,
          message: data.maintenance_message,
        })

        if (!wasPreWarning) {
          toast.info(`Scheduled maintenance starting in ${data.starts_in_minutes} minutes.`, {
            timeout: 6000,
          })
        }

        return false
      } else {
        // Maintenance ended
        if (wasActive) {
          toast.success('Maintenance has ended. System is back online.', {
            timeout: 5000,
          })
        }
        clearMaintenance()
        return false
      }
    } catch {
      // If we can't check status, keep current state
      return isActive.value
    }
  }

  // Start periodic polling for maintenance status
  function startPolling() {
    if (isPolling.value) return // Already polling

    isPolling.value = true

    // Check immediately
    checkMaintenanceStatus()

    // Then check every 60 seconds
    pollingInterval.value = setInterval(() => {
      checkMaintenanceStatus()
    }, POLLING_INTERVAL_MS)
  }

  // Stop polling
  function stopPolling() {
    if (pollingInterval.value) {
      clearInterval(pollingInterval.value)
      pollingInterval.value = null
    }
    isPolling.value = false
  }

  // Show toast for blocked write operation
  function showBlockedOperationToast() {
    if (isGraceful.value) {
      toast.warning('System is entering maintenance mode. Please complete your current work. New operations are blocked.', {
        timeout: 6000,
      })
    } else {
      toast.error('This operation is blocked during maintenance mode. Please try again later.', {
        timeout: 5000,
      })
    }
  }

  return {
    // State
    isActive,
    isReadOnly,
    message,
    endAt,
    startAt,
    isPreWarning,
    startsInMinutes,
    isGraceful,
    isAffected,
    isPolling,
    lastChecked,
    // Getters
    formattedEndTime,
    formattedStartTime,
    status,
    canWrite,
    // Actions
    setMaintenance,
    clearMaintenance,
    checkMaintenanceStatus,
    startPolling,
    stopPolling,
    showBlockedOperationToast,
  }
})
