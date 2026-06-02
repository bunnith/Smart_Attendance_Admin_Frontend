import api from '@/api/axios'

export interface Employee {
  id: number
  name: string
  name_in_khmer: string | null
  staff_id: string | null
  email: string
  phone: string
  telegram_username: string | null
  other_phone: string | null
  gender: 'male' | 'female' | 'other' | null
  birthday: string | null
  address: string | null
  identity_card_number: string | null
  nssf_number: string | null
  department: { id: number; name: string } | null
  position: { id: number; name: string } | null
  line_manager: { id: number; name: string } | null
  role: string
  is_active: boolean
  join_date: string | null
  end_probation_date: string | null
  end_contract_date: string | null
  resign_date: string | null
  employment_type: string | null
  checkin_mode: string[] | null
  work_start_time: string | null
  work_end_time: string | null
  late_come_minutes: number | null
  early_go_minutes: number | null
  working_days: string[] | null
  age: number | null
  seniority: string | null
  profile_photo_path: string | null
  identity_card_photo_1: string | null
  identity_card_photo_2: string | null
  // URL versions of image fields (full URLs from backend)
  profile_photo_url: string | null
  identity_card_photo_1_url: string | null
  identity_card_photo_2_url: string | null
  khqr_image_url: string | null
  bank_account_number: string | null
  bank_account_name: string | null
  bank_name: string | null
  salary: number | null
  khqr_image: string | null
  created_at: string
}

export interface EmployeeListParams {
  page?: number
  per_page?: number
  search?: string
  department_id?: number | ''
  position_id?: number | ''
  role?: string
  is_active?: boolean | ''
  show_resign?: boolean
  from_date?: string
  to_date?: string
}

export const employeeAPI = {
  getAll: (params?: EmployeeListParams) =>
    api.get('/admin/employees', { params: { ...params, _t: Date.now() } }),

  // Full create — sends multipart/form-data for photo uploads
  createFull: (payload: FormData) => api.post('/admin/employees?mode=full', payload),

  // Quick create — accepts JSON or multipart (for profile photo)
  createQuick: (payload: FormData | Record<string, unknown>) => {
    if (payload instanceof FormData) {
      return api.post('/admin/employees?mode=quick', payload)
    }
    return api.post('/admin/employees?mode=quick', payload)
  },

  getById: (id: number) => api.get(`/admin/employees/${id}`, { params: { _t: Date.now() } }),

  // Update a specific section of an employee (important | general | payslip)
  // Falls back to the standard update endpoint when section routes are not available.
  updateSection: async (
    id: number,
    section: 'important' | 'general' | 'payslip',
    payload: FormData | Record<string, unknown>,
  ) => {
    if (payload instanceof FormData) {
      payload.set('section', section)
      try {
        return await api.post(`/admin/employees/${id}/section?_method=PATCH`, payload)
      } catch (err: unknown) {
        if ((err as { response?: { status?: number } })?.response?.status !== 404) throw err
        payload.delete('section')
        return api.post(`/admin/employees/${id}?_method=PUT`, payload)
      }
    }

    try {
      return await api.patch(`/admin/employees/${id}/section`, { ...payload, section })
    } catch (err: unknown) {
      if ((err as { response?: { status?: number } })?.response?.status !== 404) throw err
      return api.put(`/admin/employees/${id}`, payload)
    }
  },

  // Update — sends multipart/form-data to support photo re-upload
  update: (id: number, payload: FormData | Record<string, unknown>) => {
    if (payload instanceof FormData) {
      return api.post(`/admin/employees/${id}?_method=PUT`, payload)
    }
    return api.put(`/admin/employees/${id}`, payload)
  },

  delete: (id: number) => api.delete(`/admin/employees/${id}`),

  resetDevice: (id: number) => api.post(`/admin/employees/${id}/reset-device`),

  generateLoginQr: (id: number) => api.post(`/admin/employees/${id}/generate-login-qr`),
}
