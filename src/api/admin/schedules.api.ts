import api from '@/api/axios'

export type DayAbbr = 'Sun' | 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat'

export interface Schedule {
  id: number
  name: string
  description: string | null
  start_time: string
  end_time: string
  time_range: string
  late_after_minutes: number
  early_go_minutes: number
  working_days: DayAbbr[]
  respect_holidays: boolean
  active_employees_count: number
  created_at: string
}

export interface SchedulePayload {
  name: string
  description?: string
  start_time: string
  end_time: string
  late_after_minutes: number
  early_go_minutes?: number
  working_days: DayAbbr[]
  respect_holidays?: boolean
}

export interface AssignPayload {
  user_id: number
  schedule_id: number
  start_date: string
  end_date?: string
}

export type DayType = 'workday' | 'holiday' | 'off'

export interface DayCell {
  type: DayType
  time_range: string | null
  start_time: string | null
  end_time: string | null
  holiday_name: string | null
}

export interface DayHeader {
  abbr: DayAbbr
  label: string
  date: string
  is_weekend: boolean
  is_today: boolean
  is_holiday: boolean
  holiday_name: string | null
}

export interface DashboardEmployee {
  employee_id: number
  employee_name: string
  staff_id: string | null
  gender: string | null
  position: string | null
  department: string | null
  profile_photo: string | null
  schedule_name: string | null
  days: Record<DayAbbr, DayCell>
}

export interface DashboardResponse {
  week_start: string
  week_end: string
  day_headers: DayHeader[]
  employees: {
    data: DashboardEmployee[]
    current_page: number
    last_page: number
    total: number
    per_page: number
  }
}

export interface DashboardParams {
  week_start?: string
  department_id?: number | ''
  position_id?: number | ''
  search?: string
  per_page?: number
  page?: number
}

export const scheduleAPI = {
  // CRUD
  getAll: () =>
    api.get<Schedule[]>('/admin/schedules'),

  create: (payload: SchedulePayload) =>
    api.post<{ message: string; schedule: Schedule }>('/admin/schedules', payload),

  getById: (id: number) =>
    api.get(`/admin/schedules/${id}`),

  update: (id: number, payload: Partial<SchedulePayload>) =>
    api.put<{ message: string; schedule: Schedule }>(`/admin/schedules/${id}`, payload),

  delete: (id: number) =>
    api.delete(`/admin/schedules/${id}`),

  assign: (payload: AssignPayload) =>
    api.post('/admin/employee-schedules', payload),

  getDashboard: (params?: DashboardParams) =>
    api.get<DashboardResponse>('/admin/schedules/dashboard', { params }),

  getEmployeeHistory: (userId: number) =>
    api.get(`/admin/schedules/employee/${userId}/history`),
}
