import api from '@/api/axios'

export const overtimeAPI = {
  assign: (payload: { user_id: number; date: string; start_time: string; end_time: string; notes?: string }) =>
    api.post('/admin/overtime/assign', payload),
  getPending: (params?: Record<string, any>) =>
    api.get('/admin/overtime/pending', { params }),
  approve: (id: number) =>
    api.post(`/admin/overtime/${id}/approve`),
  reject: (id: number, reason: string) =>
    api.delete(`/admin/overtime/${id}/reject`, { data: { reason } }),
  getApproved: (params?: Record<string, any>) =>
    api.get('/admin/overtime/approved', { params }),
  getSummary: (params?: Record<string, any>) =>
    api.get('/admin/overtime/summary', { params }),
  getEmployeeHours: (userId: number, params?: Record<string, any>) =>
    api.get(`/admin/overtime/employee/${userId}/hours`, { params }),
  delete: (id: number) =>
    api.delete(`/admin/overtime/${id}`),
}
