import { ref, onMounted, onUnmounted, type Ref } from 'vue'

/**
 * usePollingManager — Central polling composable with:
 *   - Visibility detection (pause when tab hidden)
 *   - Idle detection (slow down when user inactive)
 *   - In-flight deduplication (no double-fetch)
 *   - Last sync timestamp for UI display
 *
 * @example
 * const { lastSyncAt, isPolling, pause, resume } = usePollingManager({
 *   fetchFn: () => fetchDashboardStats(),
 *   intervalMs: 10_000,
 *   pauseOnHidden: true,
 *   idleSlowdownMs: 300_000, // 5 min idle -> slower polling
 *   idleMultiplier: 4,
 * })
 */

export interface PollingManagerOptions {
  /** The async function to call on each poll tick */
  fetchFn: () => void | Promise<void>
  /** Base polling interval in milliseconds (minimum 3000) */
  intervalMs?: number
  /** Pause polling when the browser tab is hidden (default: true) */
  pauseOnHidden?: boolean
  /** Milliseconds of user inactivity before slowing the poll (0 = disabled) */
  idleSlowdownMs?: number
  /** Multiplier to apply to intervalMs when user is idle (default: 4) */
  idleMultiplier?: number
  /** Start polling immediately on mount (default: true) */
  immediate?: boolean
  /** Fire fetchFn immediately before waiting for the first interval (default: false) */
  fetchOnStart?: boolean
}

export function usePollingManager(options: PollingManagerOptions) {
  const {
    fetchFn,
    intervalMs: rawInterval = 10_000,
    pauseOnHidden = true,
    idleSlowdownMs = 0,
    idleMultiplier = 4,
    immediate = true,
    fetchOnStart = false,
  } = options

  const intervalMs = Math.max(rawInterval, 3000)

  // ── Reactive state ──────────────────────────────────────────────
  const lastSyncAt: Ref<Date | null> = ref(null)
  const isPolling = ref(false)
  const isPaused = ref(false)
  const isIdle = ref(false)

  // ── Internal state ──────────────────────────────────────────────
  let timer: ReturnType<typeof setInterval> | null = null
  let inFlight = false
  let destroyed = false
  let idleTimer: ReturnType<typeof setTimeout> | null = null

  // ── Core tick ───────────────────────────────────────────────────
  async function tick() {
    if (inFlight || destroyed || isPaused.value) return

    inFlight = true
    try {
      await fetchFn()
      lastSyncAt.value = new Date()
    } catch (err) {
      console.warn('[PollingManager] Fetch error:', err)
    } finally {
      inFlight = false
    }
  }

  // ── Timer management ────────────────────────────────────────────
  function getEffectiveInterval(): number {
    return isIdle.value ? intervalMs * idleMultiplier : intervalMs
  }

  function startTimer() {
    stopTimer()
    if (destroyed) return
    isPolling.value = true
    timer = setInterval(() => {
      void tick()
    }, getEffectiveInterval())
  }

  function stopTimer() {
    if (timer) {
      clearInterval(timer)
      timer = null
    }
    isPolling.value = false
  }

  // ── Visibility detection ────────────────────────────────────────
  function handleVisibilityChange() {
    if (!pauseOnHidden) return

    if (document.hidden) {
      stopTimer()
      isPaused.value = true
    } else {
      isPaused.value = false
      // Immediately fetch on tab return, then restart timer
      void tick()
      startTimer()
    }
  }

  // ── Idle detection ──────────────────────────────────────────────
  const IDLE_EVENTS = ['mousemove', 'keydown', 'scroll', 'touchstart', 'click'] as const

  function resetIdleTimer() {
    if (idleSlowdownMs <= 0) return

    if (isIdle.value) {
      // User came back from idle — restart timer with normal interval
      isIdle.value = false
      if (!isPaused.value) {
        startTimer()
      }
    }

    if (idleTimer) clearTimeout(idleTimer)

    idleTimer = setTimeout(() => {
      isIdle.value = true
      // Restart timer with slower interval
      if (!isPaused.value) {
        startTimer()
      }
    }, idleSlowdownMs)
  }

  // ── Public API ──────────────────────────────────────────────────
  function pause() {
    isPaused.value = true
    stopTimer()
  }

  function resume() {
    if (destroyed) return
    isPaused.value = false
    void tick()
    startTimer()
  }

  /** Manually trigger a fetch outside the regular interval */
  function fetchNow() {
    void tick()
  }

  // ── Lifecycle ───────────────────────────────────────────────────
  onMounted(() => {
    // Visibility listener
    if (pauseOnHidden) {
      document.addEventListener('visibilitychange', handleVisibilityChange)
    }

    // Idle listeners
    if (idleSlowdownMs > 0) {
      for (const event of IDLE_EVENTS) {
        document.addEventListener(event, resetIdleTimer, { passive: true })
      }
      resetIdleTimer()
    }

    if (immediate) {
      if (fetchOnStart) {
        void tick()
      }
      startTimer()
    }
  })

  onUnmounted(() => {
    destroyed = true
    stopTimer()

    if (pauseOnHidden) {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }

    if (idleSlowdownMs > 0) {
      for (const event of IDLE_EVENTS) {
        document.removeEventListener(event, resetIdleTimer)
      }
      if (idleTimer) {
        clearTimeout(idleTimer)
        idleTimer = null
      }
    }
  })

  return {
    /** Timestamp of last successful fetch */
    lastSyncAt,
    /** Whether the polling timer is currently active */
    isPolling,
    /** Whether polling is paused (tab hidden or manual pause) */
    isPaused,
    /** Whether the user is idle (polling is slowed) */
    isIdle,
    /** Manually pause polling */
    pause,
    /** Manually resume polling */
    resume,
    /** Trigger an immediate fetch */
    fetchNow,
  }
}
