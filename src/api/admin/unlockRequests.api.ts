import api from '@/api/axios'

export interface UnlockRequest {
  id: number
  company_id: number
  requested_by: number
  year: number
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  reviewer_note?: string
  reviewed_at?: string
  reviewed_by?: number
  requestedBy?: { id: number; name: string; email: string }
  reviewedBy?: { id: number; name: string; email: string }
  created_at: string
}

export const unlockRequestAPI = {
  // Company Admin
  getAll: () => api.get('/admin/holidays/unlock-requests'),

  submit: (payload: { year: number; reason: string }) =>
    api.post('/admin/holidays/unlock-requests', payload),

  getById: (id: number) => api.get(`/admin/holidays/unlock-requests/${id}`),

  cancel: (id: number) => api.delete(`/admin/holidays/unlock-requests/${id}`),
}
