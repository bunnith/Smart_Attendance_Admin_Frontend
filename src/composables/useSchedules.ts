import { ref, reactive, computed } from 'vue'
import {
  scheduleAPI,
  type Schedule,
  type SchedulePayload,
  type DashboardParams,
  type DashboardResponse,
  type DashboardEmployee,
  type DayHeader,
  type DayAbbr,
} from '@/api/admin/schedules.api'


export function useSchedules() {
  const schedules = ref<Schedule[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function loadSchedules() {
    loading.value = true
    error.value = null
    try {
      const res = await scheduleAPI.getAll()
      schedules.value = res.data.data ?? res.data ?? []
    } catch (e: any) {
      error.value = e?.response?.data?.message ?? 'Failed to load schedules'
    } finally {
      loading.value = false
    }
  }

  async function createSchedule(payload: SchedulePayload) {
    const res = await scheduleAPI.create(payload)
    await loadSchedules()
    return res.data
  }

  async function updateSchedule(id: number, payload: Partial<SchedulePayload>) {
    const res = await scheduleAPI.update(id, payload)
    await loadSchedules()
    return res.data
  }

  async function deleteSchedule(id: number) {
    await scheduleAPI.delete(id)
    await loadSchedules()
  }

  return { schedules, loading, error, loadSchedules, createSchedule, updateSchedule, deleteSchedule }
}


export const ALL_DAYS: DayAbbr[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const DEFAULT_FORM: SchedulePayload = {
  name: '',
  description: '',
  start_time: '08:00',
  end_time: '17:00',
  late_after_minutes: 15,
  early_go_minutes: 0,
  working_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  respect_holidays: true,
}

export function useScheduleForm() {
  const form = reactive<SchedulePayload>({ ...DEFAULT_FORM })
  const errors = reactive<Record<string, string>>({})
  const saving = ref(false)

  function reset() {
    Object.assign(form, DEFAULT_FORM)
    Object.keys(errors).forEach(k => delete errors[k])
  }

  function populate(schedule: Schedule) {
    form.name = schedule.name
    form.description = schedule.description ?? ''
    form.start_time = schedule.start_time
    form.end_time = schedule.end_time
    form.late_after_minutes = schedule.late_after_minutes
    form.early_go_minutes = schedule.early_go_minutes ?? 0
    form.working_days = [...(schedule.working_days ?? [])]
    form.respect_holidays = schedule.respect_holidays ?? true
  }

  function toggleDay(day: DayAbbr) {
    const idx = form.working_days.indexOf(day)
    if (idx === -1) form.working_days.push(day)
    else form.working_days.splice(idx, 1)
  }

  function validate(): boolean {
    Object.keys(errors).forEach(k => delete errors[k])
    if (!form.name.trim()) errors.name = 'Schedule name is required.'
    if (!form.start_time) errors.start_time = 'Start time is required.'
    if (!form.end_time) errors.end_time = 'End time is required.'
    if (form.working_days.length === 0) errors.working_days = 'Select at least one working day.'
    return Object.keys(errors).length === 0
  }

  return { form, errors, saving, reset, populate, toggleDay, validate }
}


export function useScheduleDashboard() {
  const loading = ref(false)
  const error = ref<string | null>(null)
  const dashboard = ref<DashboardResponse | null>(null)
  const employees = ref<DashboardEmployee[]>([])
  const dayHeaders = ref<DayHeader[]>([])
  const currentPage = ref(1)
  const totalPages = ref(1)
  const total = ref(0)

  const filters = reactive<DashboardParams>({
    week_start: '',
    department_id: '',
    position_id: '',
    search: '',
    per_page: 10,
    page: 1,
  })

  async function loadDashboard() {
    loading.value = true
    error.value = null
    try {
      const params: DashboardParams = {
        per_page: filters.per_page,
        page: filters.page,
        search: filters.search || undefined,
        week_start: filters.week_start || undefined,
        department_id: filters.department_id || undefined,
        position_id: filters.position_id || undefined,
      }
      const res = await scheduleAPI.getDashboard(params)
      dashboard.value = res.data
      employees.value = res.data.employees.data
      dayHeaders.value = res.data.day_headers
      currentPage.value = res.data.employees.current_page
      totalPages.value = res.data.employees.last_page
      total.value = res.data.employees.total
    } catch (e: any) {
      error.value = e?.response?.data?.message ?? 'Failed to load dashboard'
    } finally {
      loading.value = false
    }
  }

  function goToPage(page: number) {
    filters.page = page
    loadDashboard()
  }

  function clearFilters() {
    filters.week_start = ''
    filters.department_id = ''
    filters.position_id = ''
    filters.search = ''
    filters.page = 1
    loadDashboard()
  }

  return {
    loading, error, dashboard, employees, dayHeaders,
    currentPage, totalPages, total, filters,
    loadDashboard, goToPage, clearFilters,
  }
}
