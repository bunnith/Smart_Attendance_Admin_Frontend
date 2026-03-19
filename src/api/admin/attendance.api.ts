import api from '@/api/axios'

export interface AttendanceRecord {
  id: number
  date: string
  employee: {
    id: number
    name: string
    is_active: boolean
    department: string | null
  }
  check_in_time: string | null
  check_in_method: string
  checkin_label: 'early' | 'fine' | 'late' | null
  check_out_time: string | null
  checkout_label: 'early' | 'fine' | 'over' | null
  status: 'present' | 'late' | 'absent'
  hours_worked: string | null
  notes: string | null
  scheduled_start: string | null
  scheduled_end: string | null
}

export interface RecordsParams {
  tab?: 'all' | 'checkin_early' | 'checkin_late' | 'checkout_early' | 'end_overtime'
  from_date?: string
  to_date?: string
  checkin_status?: 'early' | 'fine' | 'late'
  checkout_status?: 'early' | 'fine' | 'over'
  department_id?: number | ''
  employee_id?: number | ''
  search?: string
  per_page?: number
  page?: number
  show_resign?: boolean
}

export const attendanceAPI = {
  // Used by TodaysAttendanceTab, AttendanceDashboardPage
  // Returns: { date, summary: { total, present, late, absent }, employees: [...] }
  getToday: () =>
    api.get('/admin/attendance/today'),

  //  FIX: AttendanceDashboard.vue calls getTodayAll() — was missing, caused crash
  // It is an alias for getToday(), both hit the same backend endpoint
  getTodayAll: () =>
    api.get('/admin/attendance/today'),

  // Used by ReportingTab "Generate Report"
  getReport: (params?: Record<string, any>) =>
    api.get('/admin/attendance/report', { params }),

  // Used by EmployeeSummaryTab
  getEmployeeSummary: (userId: number, params?: Record<string, any>) =>
    api.get(`/admin/attendance/employee/${userId}`, { params }),

  // Used by all 5 tab components via useAttendanceTab composable
  // Returns: { tab, from_date, to_date, total, per_page, page, last_page, records[] }
  getRecords: (params?: RecordsParams) =>
    api.get('/admin/attendance/records', { params }),

  // Admin manually records a check-in for an employee
  manualCheckIn: (payload: {
    user_id: number
    check_in_time: string    // "HH:mm"
    check_out_time?: string  // "HH:mm"
    date?: string            // "YYYY-MM-DD"
    notes?: string
  }) => api.post('/admin/check-in/manual', payload),

  // Admin immediately checks out an employee
  manualCheckOut: (payload: {
    user_id: number
    notes?: string
  }) => api.post('/admin/check-out/manual', payload),
}
