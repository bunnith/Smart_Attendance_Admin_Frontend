import { ref, onMounted, onUnmounted } from 'vue'
import { attendanceAPI } from '@/api/admin/attendance.api'
import reportAPI from '@/api/admin/reports.api'
import { useAuthStore } from '@/stores/auth.store'
import { startAttendanceRealtime } from '@/services/attendanceRealtime'
import { useToast } from '@/composables/useToast'
import type { AttendanceRecord, RecordsParams } from '@/api/admin/attendance.api'
import type { FilterState } from '@/components/attendance/AttendanceFilterBar.vue'

type Tab = 'all' | 'checkin_early' | 'checkin_late' | 'checkout_early' | 'end_overtime'

type AttendanceTabCacheEntry = {
  records: AttendanceRecord[]
  total: number
  page: number
  lastPage: number
}

const attendanceTabCache = new Map<string, AttendanceTabCacheEntry>()

function todayString() {
  return new Date().toISOString().slice(0, 10)
}

function firstOfMonthString() {
  const d = new Date()
  return new Date(d.getFullYear(), d.getMonth(), 1).toISOString().slice(0, 10)
}

export function useAttendanceTab(tab: Tab) {
  const authStore = useAuthStore()

  const records = ref<AttendanceRecord[]>([])
  const loading = ref(false)
  const exporting = ref(false)
  const total = ref(0)
  const page = ref(1)
  const lastPage = ref(1)
  const isRealtimeConnected = ref(false)

  let stopRealtime: (() => void) | null = null
  let refreshTimer: ReturnType<typeof setTimeout> | null = null

  const filters = ref<FilterState>({
    from_date: firstOfMonthString(),
    to_date: todayString(),
    checkin_status: '',
    checkout_status: '',
    department_id: '',
    employee_id: '',
    search: '',
    per_page: 10,
    show_resign: false,
  })

  function buildParams(newPage: number): RecordsParams {
    const f = filters.value

    const params: RecordsParams = {
      tab,
      from_date: f.from_date || undefined,
      to_date: f.to_date || undefined,
      department_id: f.department_id !== '' ? f.department_id : undefined,
      employee_id: f.employee_id !== '' ? f.employee_id : undefined,
      search: f.search || undefined,
      per_page: f.per_page,
      page: newPage,
      show_resign: f.show_resign || undefined,
    }

    if (tab === 'all') {
      if (f.checkin_status) params.checkin_status = f.checkin_status as any
      if (f.checkout_status) params.checkout_status = f.checkout_status as any
    }

    return params
  }

  function cacheKey(params: RecordsParams) {
    return JSON.stringify(params)
  }

  function applyCachedData(cached: AttendanceTabCacheEntry) {
    records.value = cached.records
    total.value = cached.total
    page.value = cached.page
    lastPage.value = cached.lastPage
  }

  async function fetchRecords(newPage = 1, options: { preferCache?: boolean; background?: boolean } = {}) {
    if (loading.value) {
      return
    }

    page.value = newPage
    const params = buildParams(newPage)
    const key = cacheKey(params)
    const cached = attendanceTabCache.get(key)

    if (cached && (options.preferCache || options.background)) {
      applyCachedData(cached)
    }

    const showLoading = !options.background && !cached
    if (showLoading) {
      loading.value = true
    }

    try {
      const res = await attendanceAPI.getRecords(params)
      const data = res.data
      records.value = data.data ?? data.records ?? []
      total.value = data.total ?? 0
      page.value = data.current_page ?? data.page ?? 1
      lastPage.value = data.last_page ?? 1
      attendanceTabCache.set(key, {
        records: records.value,
        total: total.value,
        page: page.value,
        lastPage: lastPage.value,
      })
    } catch {
      if (!cached) {
        records.value = []
      }
    } finally {
      if (showLoading) {
        loading.value = false
      }
    }
  }

  function queueRefresh() {
    if (refreshTimer) {
      clearTimeout(refreshTimer)
    }

    refreshTimer = setTimeout(() => {
      void fetchRecords(page.value, { background: true })
    }, 250)
  }

  function applyFilter() {
    fetchRecords(1)
  }

  function clearFilter() {
    filters.value = {
      from_date: filters.value.from_date,
      to_date: filters.value.to_date,
      checkin_status: '',
      checkout_status: '',
      department_id: '',
      employee_id: '',
      search: '',
      per_page: 10,
      show_resign: false,
    }
    fetchRecords(1)
  }

  function buildExportParams() {
    const f = filters.value
    return {
      from_date: f.from_date || todayString(),
      to_date: f.to_date || todayString(),
      tab,
      checkin_status: tab === 'all' && f.checkin_status ? f.checkin_status : undefined,
      checkout_status: tab === 'all' && f.checkout_status ? f.checkout_status : undefined,
      department_id: f.department_id !== '' ? f.department_id : undefined,
      employee_id: f.employee_id !== '' ? f.employee_id : undefined,
      search: f.search || undefined,
      show_resign: f.show_resign || undefined,
    }
  }

  async function handleExport() {
    exporting.value = true
    try {
      const res = await reportAPI.exportAttendanceCSV(buildExportParams() as any)
      const blob = new Blob([res.data], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `attendance-${tab}-${Date.now()}.csv`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
    } finally {
      exporting.value = false
    }
  }

  function handlePrint() {
    reportAPI.printAttendance(buildExportParams() as any)
  }

  /**
   * Smart polling: only poll if the selected date range includes today.
   */
  function isDateRangeIncludesToday(): boolean {
    const today = todayString()
    const from = filters.value.from_date || ''
    const to = filters.value.to_date || ''
    if (!from && !to) return true
    if (from && to) return from <= today && to >= today
    if (from) return from <= today
    if (to) return to >= today
    return true
  }

  // Track known record IDs so we can detect new check-ins/outs via polling
  let knownRecordIds = new Set<number>()
  let knownCheckoutIds = new Set<number>()
  let isFirstFetch = true

  /**
   * Polling-aware fetch: detects new records and shows toasts
   * even without WebSocket connection.
   */
  async function fetchRecordsWithDetection() {
    if (!isDateRangeIncludesToday()) return

    await fetchRecords(page.value, { background: true })

    // Skip toast on the very first load
    if (isFirstFetch) {
      knownRecordIds = new Set(records.value.map((r: any) => r.id))
      knownCheckoutIds = new Set(
        records.value.filter((r: any) => r.check_out_time).map((r: any) => r.id),
      )
      isFirstFetch = false
      return
    }

    const toast = useToast()

    // Detect new check-ins (records that didn't exist before)
    for (const record of records.value as any[]) {
      if (!knownRecordIds.has(record.id)) {
        const name = record.user?.name || record.employee_name || ''
        if (name) {
          toast.success(`${name} checked in`)
        }
      }
      // Detect new check-outs (record existed but now has checkout)
      if (record.check_out_time && !knownCheckoutIds.has(record.id)) {
        const name = record.user?.name || record.employee_name || ''
        if (name) {
          toast.info(`${name} checked out`)
        }
      }
    }

    // Update tracking sets
    knownRecordIds = new Set(records.value.map((r: any) => r.id))
    knownCheckoutIds = new Set(
      records.value.filter((r: any) => r.check_out_time).map((r: any) => r.id),
    )
  }

  onMounted(async () => {
    const toast = useToast()

    await fetchRecords(1, { preferCache: true })

    // Initialize tracking sets from first load
    knownRecordIds = new Set(records.value.map((r: any) => r.id))
    knownCheckoutIds = new Set(
      records.value.filter((r: any) => r.check_out_time).map((r: any) => r.id),
    )
    isFirstFetch = false

    stopRealtime = startAttendanceRealtime({
      companyId: authStore.user?.company_id,
      onCheckIn: (payload) => {
        queueRefresh()
        if (payload.name) {
          toast.success(`${payload.name} checked in`)
        }
      },
      onCheckOut: (payload) => {
        queueRefresh()
        if (payload.name) {
          toast.info(`${payload.name} checked out`)
        }
      },
      onFallbackTick: fetchRecordsWithDetection,
      onConnectionChange: (connected) => {
        isRealtimeConnected.value = connected
      },
      runFallbackImmediately: false,
    })
  })

  onUnmounted(() => {
    stopRealtime?.()
    stopRealtime = null

    if (refreshTimer) {
      clearTimeout(refreshTimer)
      refreshTimer = null
    }
  })

  return {
    filters,
    records,
    loading,
    exporting,
    isRealtimeConnected,
    total,
    page,
    lastPage,
    fetchRecords,
    applyFilter,
    clearFilter,
    handleExport,
    handlePrint,
  }
}
