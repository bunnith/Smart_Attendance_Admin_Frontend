import { ref, reactive, onMounted } from 'vue'
import { attendanceAPI } from '@/api/admin/attendance.api'
import reportAPI from '@/api/admin/reports.api'
import type { AttendanceRecord, RecordsParams } from '@/api/admin/attendance.api'
import type { FilterState } from '@/components/attendance/AttendanceFilterBar.vue'

type Tab = 'all' | 'checkin_early' | 'checkin_late' | 'checkout_early' | 'end_overtime'

function todayString() {
  return new Date().toISOString().slice(0, 10)
}

export function useAttendanceTab(tab: Tab) {
  const records = ref<AttendanceRecord[]>([])
  const loading = ref(false)
  const exporting = ref(false)
  const total = ref(0)
  const page = ref(1)
  const lastPage = ref(1)

  const filters = reactive<FilterState>({
    from_date: todayString(),
    to_date: todayString(),
    checkin_status: '',
    checkout_status: '',
    department_id: '',
    employee_id: '',
    search: '',
    per_page: 10,
    show_resign: false,
  })

  //  Core fetch
  async function fetchRecords(newPage = 1) {
    loading.value = true
    page.value = newPage

    const params: RecordsParams = {
      tab,
      from_date: filters.from_date || undefined,
      to_date: filters.to_date || undefined,
      department_id: filters.department_id !== '' ? filters.department_id : undefined,
      employee_id: filters.employee_id !== '' ? filters.employee_id : undefined,
      search: filters.search || undefined,
      per_page: filters.per_page,
      page: newPage,
      show_resign: filters.show_resign || undefined,
    }

    // Only send checkin/checkout_status for the "all" tab
    if (tab === 'all') {
      if (filters.checkin_status) params.checkin_status = filters.checkin_status as any
      if (filters.checkout_status) params.checkout_status = filters.checkout_status as any
    }

    try {
      const res = await attendanceAPI.getRecords(params)
      const data = res.data
      records.value = data.records ?? []
      total.value = data.total ?? 0
      page.value = data.page ?? 1
      lastPage.value = data.last_page ?? 1
    } catch {
      records.value = []
    } finally {
      loading.value = false
    }
  }

  // Filter / Clear
  function applyFilter() {
    fetchRecords(1)
  }

  function clearFilter() {
    const today = todayString()
    Object.assign(filters, {
      from_date: today,
      to_date: today,
      checkin_status: '',
      checkout_status: '',
      department_id: '',
      employee_id: '',
      search: '',
      per_page: 10,
      show_resign: false,
    })
    fetchRecords(1)
  }

  // Export helpers
  function buildExportParams() {
    return {
      // Backend requires from_date/to_date (not start_date/end_date)
      from_date: filters.from_date || todayString(),
      to_date: filters.to_date || todayString(),
      tab,
      checkin_status: tab === 'all' && filters.checkin_status ? filters.checkin_status : undefined,
      checkout_status: tab === 'all' && filters.checkout_status ? filters.checkout_status : undefined,
      department_id: filters.department_id !== '' ? filters.department_id : undefined,
      employee_id: filters.employee_id !== '' ? filters.employee_id : undefined,
      search: filters.search || undefined,
      show_resign: filters.show_resign || undefined,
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
      // silently handled by axios interceptor
    } finally {
      exporting.value = false
    }
  }

  function handlePrint() {
    reportAPI.printAttendance(buildExportParams() as any)
  }

  // ── Auto-load on mount
  onMounted(() => fetchRecords(1))

  return {
    filters,
    records,
    loading,
    exporting,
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
