import api from '@/api/axios'

export interface DayOverride {
  is_work_day: boolean
  start_time: string | null
  end_time: string | null
}

export interface DayScheduleResult {
  source: 'override' | 'template' | 'none'
  is_work_day: boolean
  start_time: string | null
  end_time: string | null
  time_range: string | null
}

export interface EmployeeScheduleOverrideResponse {
  employee: {
    id: number
    name: string
    department: string | null
    position: string | null
    profile_photo: string | null
  }
  template: {
    id: number
    name: string
    start_time: string
    end_time: string
    working_days: string[]
  } | null
  days: Record<string, DayScheduleResult>
}

export const scheduleOverrideAPI = {
  // Get employee's current schedule (template + overrides merged)
  get: (userId: number) =>
    api.get<EmployeeScheduleOverrideResponse>(
      `/admin/employees/${userId}/schedule-override`
    ),

  // Save per-day overrides for an employee
  save: (userId: number, days: Record<string, DayOverride>) =>
    api.post(`/admin/employees/${userId}/schedule-override`, { days }),

  // Clear all overrides — revert to template
  clearOverrides: (userId: number) =>
    api.post(`/admin/employees/${userId}/schedule-override`, { use_template: true, days: {} }),
}
