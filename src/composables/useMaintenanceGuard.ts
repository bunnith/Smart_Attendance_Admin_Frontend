import { computed } from 'vue'
import { useMaintenanceStore } from '@/stores/maintenance.store'
import { useToast } from 'vue-toastification'

/**
 * Composable for handling maintenance mode UI guards
 * 
 * Usage:
 * ```ts
 * import { useMaintenanceGuard } from '@/composables/useMaintenanceGuard'
 * 
 * const { canWrite, wrapAction, isMaintenanceActive } = useMaintenanceGuard()
 * 
 * // Disable button
 * <button :disabled="!canWrite">Save</button>
 * 
 * // Wrap action
 * const handleSubmit = wrapAction(async () => {
 *   await saveData()
 * })
 * ```
 */
export function useMaintenanceGuard() {
  const maintenanceStore = useMaintenanceStore()
  const toast = useToast()

  /**
   * Whether write operations are allowed
   * - Super Admin: always true
   * - Other users: false during maintenance
   */
  const canWrite = computed(() => {
    return maintenanceStore.canWrite
  })

  /**
   * Whether maintenance mode is currently active
   */
  const isMaintenanceActive = computed(() => {
    return maintenanceStore.isActive
  })

  /**
   * Whether user is affected by maintenance
   * - Super Admin: false (never affected)
   * - Other users: true during maintenance
   */
  const isAffected = computed(() => {
    return maintenanceStore.isAffected
  })

  /**
   * Whether system is in read-only mode
   */
  const isReadOnly = computed(() => {
    return maintenanceStore.isReadOnly
  })

  /**
   * Whether pre-warning is active
   */
  const isPreWarning = computed(() => {
    return maintenanceStore.isPreWarning
  })

  /**
   * Whether graceful period is active
   */
  const isGraceful = computed(() => {
    return maintenanceStore.isGraceful
  })

  /**
   * Maintenance status: 'normal' | 'pre-warning' | 'active'
   */
  const status = computed(() => {
    return maintenanceStore.status
  })

  /**
   * Wraps an action function to check maintenance mode before execution
   * Shows toast notification if action is blocked
   * 
   * @param action - The function to wrap
   * @param options - Optional configuration
   * @returns Wrapped function
   */
  function wrapAction<T extends (...args: any[]) => any>(
    action: T,
    options?: {
      /** Show toast notification when blocked (default: true) */
      showToast?: boolean
      /** Custom toast message */
      toastMessage?: string
      /** Whether to check write permissions (default: true) */
      checkWrite?: boolean
    }
  ): T {
    const {
      showToast = true,
      toastMessage = 'This action is not allowed during maintenance mode',
      checkWrite = true,
    } = options || {}

    return ((...args: any[]) => {
      // Check if write operations are allowed
      if (checkWrite && !canWrite.value) {
        if (showToast) {
          toast.warning(toastMessage, {
            timeout: 4000,
          })
        }
        return Promise.resolve()
      }

      // Execute the action
      return action(...args)
    }) as T
  }

  /**
   * Shows a toast notification about blocked operation
   * Useful for manual checks
   * 
   * @param message - Custom message (optional)
   */
  function showBlockedToast(message?: string) {
    maintenanceStore.showBlockedOperationToast(message)
  }

  return {
    // Computed properties
    canWrite,
    isMaintenanceActive,
    isAffected,
    isReadOnly,
    isPreWarning,
    isGraceful,
    status,

    // Methods
    wrapAction,
    showBlockedToast,
  }
}
