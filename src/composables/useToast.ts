import { ref, readonly } from 'vue'

export type ToastType = 'info' | 'success' | 'warning' | 'error'

export interface Toast {
  id: number
  type: ToastType
  message: string
  /** Auto-dismiss delay in ms (default 4000). Set to 0 for manual dismiss. */
  duration: number
}

const MAX_VISIBLE = 5
let nextId = 1

const toasts = ref<Toast[]>([])

function addToast(type: ToastType, message: string, duration = 4000) {
  const id = nextId++
  const toast: Toast = { id, type, message, duration }

  toasts.value.push(toast)

  // Limit visible toasts
  if (toasts.value.length > MAX_VISIBLE) {
    toasts.value = toasts.value.slice(-MAX_VISIBLE)
  }

  // Auto-dismiss
  if (duration > 0) {
    setTimeout(() => {
      dismiss(id)
    }, duration)
  }
}

function dismiss(id: number) {
  toasts.value = toasts.value.filter((t) => t.id !== id)
}

function clearAll() {
  toasts.value = []
}

export function useToast() {
  return {
    toasts: readonly(toasts),
    info: (msg: string, duration?: number) => addToast('info', msg, duration),
    success: (msg: string, duration?: number) => addToast('success', msg, duration),
    warning: (msg: string, duration?: number) => addToast('warning', msg, duration),
    error: (msg: string, duration?: number) => addToast('error', msg, duration),
    dismiss,
    clearAll,
  }
}
