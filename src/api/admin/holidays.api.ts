import api from '@/api/axios'

export interface Holiday {
  id: number
  name: string
  date: string
  holiday_type: 'national' | 'observance' | 'company'
  description?: string
  is_generated: boolean
  is_confirmed: boolean
  is_locked: boolean
  is_active: boolean
  status: 'generated' | 'confirmed' | 'locked' | 'active' | 'inactive'
  created_at: string
}

export interface HolidayFilters {
  from_date?: string
  to_date?: string
  status?: string
  type?: string
  search?: string
  page?: number
}

export const holidayAPI = {
  // CRUD
  getAll: (params?: HolidayFilters) =>
    api.get('/admin/holidays', { params }),

  create: (payload: Record<string, any>) =>
    api.post('/admin/holidays', payload),

  getById: (id: number) =>
    api.get(`/admin/holidays/${id}`),

  update: (id: number, payload: Record<string, any>) =>
    api.put(`/admin/holidays/${id}`, payload),

  delete: (id: number) =>
    api.delete(`/admin/holidays/${id}`),

  // SaaS Workflow
  generate: (year: number) =>
    api.post('/admin/holidays/generate', { year }),

  confirmYear: (year: number) =>
    api.post('/admin/holidays/confirm-year', { year }),

  lockYear: (year: number) =>
    api.post('/admin/holidays/lock-year', { year }),

  confirmOne: (id: number) =>
    api.post(`/admin/holidays/${id}/confirm`),

  lockOne: (id: number) =>
    api.post(`/admin/holidays/${id}/lock`),

  unlockYear: (year: number) =>
    api.post('/admin/holidays/unlock-year', { year }),

  unlockOne: (id: number) =>
    api.post(`/admin/holidays/${id}/unlock`),

  // Utilities
  getUpcoming: (months = 12) =>
    api.get('/admin/holidays/upcoming', { params: { months } }),

  checkDate: (date: string) =>
    api.post('/admin/holidays/check', { date }),

  countPeriod: (params: { start_date: string; end_date: string; type?: string }) =>
    api.get('/admin/holidays/count-period', { params }),
}
