import api from '@/api/axios'

export interface ExportParams {
  from_date: string
  to_date: string
  tab?: 'all' | 'checkin_early' | 'checkin_late' | 'checkout_early' | 'end_overtime'
  checkin_status?: 'early' | 'fine' | 'late'
  checkout_status?: 'early' | 'fine' | 'over'
  department_id?: number | ''
  employee_id?: number | ''
  search?: string
  show_resign?: boolean
  report_type?: 'detail' | 'summary'
}

export const reportAPI = {

  /**
   * GET /admin/attendance/report
   * Used by ReportingTab.vue "Generate Report" button.
   *
   * Backend validates: start_date, end_date (both nullable)
   * Returns: { start_date, end_date, summary, data: [...per-employee rows] }
   */
  attendanceReport: (params: { start_date?: string; end_date?: string;[key: string]: any }) =>
    api.get('/admin/attendance/report', { params }),

  /**
   * GET /admin/reports/attendance/export/csv
   * Backend requires: from_date, to_date (required fields).
   *
   * NOTE: If you have callers that send start_date/end_date instead, the updated
   * backend will auto-remap them, but it's cleaner to always send from_date/to_date.
   */
  exportAttendanceCSV: (params: ExportParams) =>
    api.get('/admin/reports/attendance/export/csv', { params, responseType: 'blob' }),

  /**
   * Opens the printable HTML report in a new browser tab.
   * Backend requires: from_date, to_date.
   */
  printAttendance: (params: ExportParams) => {
    const query = new URLSearchParams(
      Object.entries(params)
        .filter(([, v]) => v !== '' && v !== undefined && v !== null)
        .map(([k, v]) => [k, String(v)])
    ).toString()
    window.open(
      `${import.meta.env.VITE_API_URL || 'http://localhost:8000/api'}/admin/reports/attendance/export/html?${query}`,
      '_blank'
    )
  },

  /**
   * GET /admin/reports/attendance/export/html
   * Backend requires: from_date, to_date.
   *
   * Accepts both from_date/to_date and start_date/end_date (remaps automatically).
   */
  exportAttendanceHTML: (params: {
    start_date?: string
    end_date?: string
    from_date?: string
    to_date?: string
    [key: string]: any
  }) =>
    api.get('/admin/reports/attendance/export/html', {
      params: {
        ...params,
        // Remap start_date/end_date → from_date/to_date for backend
        from_date: params.from_date ?? params.start_date,
        to_date: params.to_date ?? params.end_date,
      },
      responseType: 'blob',
    }),

  exportPerformanceCSV: (params?: Record<string, any>) =>
    api.get('/admin/reports/performance/export/csv', { params, responseType: 'blob' }),

  exportPerformanceHTML: (params?: Record<string, any>) =>
    api.get('/admin/reports/performance/export/html', { params, responseType: 'blob' }),
}

export default reportAPI
