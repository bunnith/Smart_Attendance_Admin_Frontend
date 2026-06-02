import api from '@/api/axios'

// Types

export interface PlatformOverview {
  totals: {
    companies: number
    active_companies: number
    suspended_companies: number
    trial_companies: number
    expired_companies: number
    total_employees: number
    active_employees: number
    checkins_today: number
    late_today: number
  }
  this_month: {
    new_companies: number
    total_attendance_records: number
    total_leave_requests: number
  }
  by_plan: Record<string, number>
  by_status: {
    active: number
    trial: number
    suspended: number
    expired: number
  }
}

export interface CompanyReportRow {
  id: number
  name: string
  plan: string
  status: string
  total_employees: number
  attendance_count: number
  attendance_rate: string
  created_at: string
}

export interface AttendanceByDay {
  date: string
  total: number
  present: number
  late: number
}

export interface AttendanceReport {
  period: { start: string; end: string }
  totals: { total_records: number; total_present: number; total_late: number }
  by_day: AttendanceByDay[]
}

export interface SystemUsage {
  database_records: {
    total_attendance: number
    total_leave: number
    total_overtime: number
    total_audit_logs: number
  }
  recent_activity: {
    audit_logs_today: number
    logins_today: number
    attendance_today: number
  }
  top_active_companies: Array<{
    id: number
    name: string
    plan: string
    attendance_records_count: number
  }>
}

export interface CompanyReportParams {
  start_date?: string
  end_date?: string
  status?: string
  plan?: string
  search?: string
  page?: number
}

export interface AttendanceReportParams {
  start_date?: string
  end_date?: string
  company_id?: number
}

// API

export const reportsAPI = {
  overview: () => api.get<PlatformOverview>('/superadmin/reports/overview'),

  companies: (params?: CompanyReportParams) => api.get('/superadmin/reports/companies', { params }),

  attendance: (params?: AttendanceReportParams) =>
    api.get<AttendanceReport>('/superadmin/reports/attendance', { params }),

  systemUsage: () => api.get<SystemUsage>('/superadmin/reports/system-usage'),
}
