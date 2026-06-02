import api from '@/api/axios'
import type {
  PayrollRecord, PayrollTotals, PayrollSettings,
  SetupSalaryRecord, SetupSalaryPayload,
  BonusRecord, BonusPayload,
  AllowanceRecord, AllowancePayload,
  DeductRecord, DeductPayload,
} from '@/types/payroll.types'

// Shared response wrappers
export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  total: number
  per_page: number
}

export interface PayrollListResponse {
  records: PaginatedResponse<PayrollRecord>
  totals: PayrollTotals
  period: string
}

// Main Payroll
export const payrollAPI = {
  getAll: (params: {
    year: number; month: number
    department_id?: number | ''
    location_id?: number | ''
    search?: string
    status?: string
    per_page?: number
    page?: number
  }) => api.get<PayrollListResponse>('/admin/payroll', { params }),

  getById: (id: number) =>
    api.get<PayrollRecord>(`/admin/payroll/${id}`),

  calculate: (payload: { year: number; month: number; user_id?: number }) =>
    api.post<{ message: string; count?: number; record?: PayrollRecord }>(
      '/admin/payroll/calculate', payload
    ),

  adjust: (id: number, payload: { allowances?: number; notes?: string }) =>
    api.put<{ message: string; record: PayrollRecord }>(
      `/admin/payroll/${id}/adjust`, payload
    ),

  approve: (payload: { ids?: number[]; year?: number; month?: number }) =>
    api.post<{ message: string }>('/admin/payroll/approve', payload),

  markPaid: (payload: { ids?: number[]; year?: number; month?: number }) =>
    api.post<{ message: string }>('/admin/payroll/mark-paid', payload),

  getSettings: () =>
    api.get<PayrollSettings>('/admin/payroll/settings'),

  updateSettings: (payload: Partial<PayrollSettings>) =>
    api.put<{ message: string; settings: PayrollSettings }>(
      '/admin/payroll/settings', payload
    ),

  exportCSV: (year: number, month: number) => {
    const baseUrl = api.defaults.baseURL || '/api'
    const token = localStorage.getItem('token') || ''
    window.open(
      `${baseUrl}/admin/payroll/export?year=${year}&month=${month}&token=${token}`,
      '_blank',
    )
  },
}

// Setup Salary
export const setupSalaryAPI = {
  getAll: (params?: { search?: string; department_id?: number | ''; location_id?: number | ''; per_page?: number; page?: number }) =>
    api.get<{ data: SetupSalaryRecord[] } | SetupSalaryRecord[]>('/admin/payroll/setup-salary', { params }),

  update: (userId: number, payload: Partial<SetupSalaryPayload>) =>
    api.put<{ message: string; record: SetupSalaryRecord }>(
      `/admin/payroll/setup-salary/${userId}`, payload
    ),

  bulkUpdate: (payload: SetupSalaryPayload[]) =>
    api.post<{ message: string }>('/admin/payroll/setup-salary/bulk', { records: payload }),
}

// Bonus / Incentive
export const bonusAPI = {
  getAll: (params?: {
    search?: string
    from_date?: string
    to_date?: string
    department_id?: number | ''
    location_id?: number | ''
    user_id?: number | ''
    per_page?: number
    page?: number
  }) => api.get<PaginatedResponse<BonusRecord>>('/admin/payroll/bonuses', { params }),

  create: (payload: BonusPayload) =>
    api.post<{ message: string; records: BonusRecord[] }>('/admin/payroll/bonuses', payload),

  update: (id: number, payload: Partial<BonusPayload>) =>
    api.put<{ message: string; record: BonusRecord }>(`/admin/payroll/bonuses/${id}`, payload),

  delete: (id: number) =>
    api.delete<{ message: string }>(`/admin/payroll/bonuses/${id}`),
}

// Allowance
export const allowanceAPI = {
  getAll: (params?: {
    search?: string
    department_id?: number | ''
    location_id?: number | ''
    user_id?: number | ''
    is_active?: boolean
    per_page?: number
    page?: number
  }) => api.get<PaginatedResponse<AllowanceRecord>>('/admin/payroll/allowances', { params }),

  create: (payload: AllowancePayload) =>
    api.post<{ message: string; records: AllowanceRecord[] }>('/admin/payroll/allowances', payload),

  update: (id: number, payload: Partial<AllowancePayload>) =>
    api.put<{ message: string; record: AllowanceRecord }>(`/admin/payroll/allowances/${id}`, payload),

  delete: (id: number) =>
    api.delete<{ message: string }>(`/admin/payroll/allowances/${id}`),

  toggleActive: (id: number) =>
    api.patch<{ message: string; record: AllowanceRecord }>(`/admin/payroll/allowances/${id}/toggle`),
}

// Deduct Salary
export const deductAPI = {
  getAll: (params?: {
    search?: string
    from_date?: string
    to_date?: string
    department_id?: number | ''
    location_id?: number | ''
    user_id?: number | ''
    per_page?: number
    page?: number
  }) => api.get<PaginatedResponse<DeductRecord>>('/admin/payroll/deductions', { params }),

  create: (payload: DeductPayload) =>
    api.post<{ message: string; records: DeductRecord[] }>('/admin/payroll/deductions', payload),

  update: (id: number, payload: Partial<DeductPayload>) =>
    api.put<{ message: string; record: DeductRecord }>(`/admin/payroll/deductions/${id}`, payload),

  delete: (id: number) =>
    api.delete<{ message: string }>(`/admin/payroll/deductions/${id}`),
}

// History
export const payrollHistoryAPI = {
  getAll: (params?: {
    year?: number
    month?: number
    department_id?: number | ''
    user_id?: number | ''
    status?: string
    per_page?: number
    page?: number
  }) => api.get<PaginatedResponse<PayrollRecord>>('/admin/payroll/history', { params }),

  rollback: (year: number, month: number) =>
    api.post<{ message: string }>('/admin/payroll/rollback', { year, month }),
}
