import type { PresenceChannel } from 'laravel-echo'
import { getEcho } from '@/services/echo'

export interface AttendanceCheckInPayload {
  user_id: number
  name: string
  department?: string
  status?: string
  check_in_time?: string
  check_in_method?: string
  company_id?: number
}

export interface AttendanceCheckOutPayload {
  user_id: number
  name: string
  department?: string
  check_out_time?: string
  company_id?: number
}

export interface AttendanceRealtimeOptions {
  companyId?: number | null
  pollIntervalMs?: number
  onCheckIn?: (payload: AttendanceCheckInPayload) => void
  onCheckOut?: (payload: AttendanceCheckOutPayload) => void
  onFallbackTick?: () => void | Promise<void>
  onConnectionChange?: (connected: boolean) => void
  /** Pause fallback polling when the browser tab is hidden (default: true) */
  pauseOnHidden?: boolean
  /** Run one fallback poll immediately after setup (default: true) */
  runFallbackImmediately?: boolean
}

function resolvePollInterval(custom?: number): number {
  if (typeof custom === 'number' && custom > 0) {
    return Math.max(custom, 3000)
  }

  const envValue = Number(import.meta.env.VITE_ATTENDANCE_POLL_INTERVAL_MS || 10000)
  if (!Number.isFinite(envValue) || envValue <= 0) {
    return 10000
  }

  return Math.max(envValue, 3000)
}

export function startAttendanceRealtime(options: AttendanceRealtimeOptions): () => void {
  const companyId = options.companyId
  if (!companyId) {
    options.onConnectionChange?.(false)
    return () => { }
  }

  const realtimeKey =
    import.meta.env.VITE_PUSHER_APP_KEY || import.meta.env.VITE_REVERB_APP_KEY || ''
  const websocketEnabled =
    realtimeKey.trim().length > 0 &&
    !realtimeKey.includes('change_this') &&
    realtimeKey !== 'attendance-local'
  const pauseOnHidden = options.pauseOnHidden !== false // default true

  const pollIntervalMs = resolvePollInterval(options.pollIntervalMs)
  let channel: PresenceChannel | null = null
  let pollingTimer: ReturnType<typeof setInterval> | null = null
  let detachConnectionListeners: (() => void) | null = null
  let destroyed = false
  let connected = false
  let fallbackBusy = false
  let paused = false

  const setConnected = (value: boolean) => {
    if (connected === value) {
      return
    }
    connected = value
    options.onConnectionChange?.(value)
  }

  const runFallbackTick = async () => {
    if (!options.onFallbackTick || destroyed || connected || fallbackBusy || paused) {
      return
    }

    fallbackBusy = true
    try {
      await options.onFallbackTick()
    } finally {
      fallbackBusy = false
    }
  }

  // ── Visibility-aware polling ────────────────────────────────────
  function startPollingTimer() {
    stopPollingTimer()
    if (destroyed) return
    pollingTimer = setInterval(() => {
      void runFallbackTick()
    }, pollIntervalMs)
  }

  function stopPollingTimer() {
    if (pollingTimer) {
      clearInterval(pollingTimer)
      pollingTimer = null
    }
  }

  function handleVisibilityChange() {
    if (!pauseOnHidden) return

    if (document.hidden) {
      paused = true
      stopPollingTimer()
    } else {
      paused = false
      // Immediately fetch on tab return, then restart interval
      void runFallbackTick()
      startPollingTimer()
    }
  }

  // Register visibility listener
  if (pauseOnHidden) {
    document.addEventListener('visibilitychange', handleVisibilityChange)
  }

  // Start the polling timer
  startPollingTimer()

  if (websocketEnabled) {
    try {
      const echo = getEcho()
      const pusherConnection = (echo.connector as any)?.pusher?.connection

      if (pusherConnection?.bind) {
        const onConnected = () => setConnected(true)
        const onDisconnected = () => setConnected(false)
        const onStateChange = (states: { current?: string } | undefined) => {
          setConnected(states?.current === 'connected')
        }

        pusherConnection.bind('connected', onConnected)
        pusherConnection.bind('disconnected', onDisconnected)
        pusherConnection.bind('state_change', onStateChange)

        detachConnectionListeners = () => {
          pusherConnection.unbind('connected', onConnected)
          pusherConnection.unbind('disconnected', onDisconnected)
          pusherConnection.unbind('state_change', onStateChange)
        }
      }

      channel = echo.join(`attendance.${companyId}`) as PresenceChannel
      channel
        .here(() => {
          setConnected(true)
        })
        .joining(() => {
          setConnected(true)
        })
        .listen('.employee.checked-in', (payload: AttendanceCheckInPayload) => {
          options.onCheckIn?.(payload)
        })
        .listen('.employee.checked-out', (payload: AttendanceCheckOutPayload) => {
          options.onCheckOut?.(payload)
        })
        .error(() => {
          setConnected(false)
        })
    } catch (error) {
      setConnected(false)
      console.error('Failed to start attendance realtime channel:', error)
    }
  } else {
    setConnected(false)
  }

  if (options.runFallbackImmediately !== false) {
    void runFallbackTick()
  }

  return () => {
    destroyed = true

    stopPollingTimer()

    // Remove visibility listener
    if (pauseOnHidden) {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }

    if (detachConnectionListeners) {
      detachConnectionListeners()
      detachConnectionListeners = null
    }

    if (channel) {
      try {
        const echo = getEcho()
        echo.leave(`attendance.${companyId}`)
      } catch (error) {
        console.warn('Failed to leave attendance channel:', error)
      }
      channel = null
    }

    setConnected(false)
  }
}
