import api from '@/api/axios'

export const performanceAPI = {
  evaluate: (payload: { user_id: number; start_date: string; end_date: string; evaluation_period: string }) =>
    api.post('/admin/performance/evaluate', payload),
  getSummary: (params: { start_date: string; end_date: string; period: string }) =>
    api.get('/admin/performance/summary', { params }),
  getKpiCategories: () =>
    api.get('/admin/performance/kpi/categories'),
  getTopPerformers: (params?: Record<string, any>) =>
    api.get('/admin/performance/top-performers', { params }),
  getNeedsImprovement: (params?: Record<string, any>) =>
    api.get('/admin/performance/needs-improvement', { params }),
  getEmployeeHistory: (userId: number, params?: Record<string, any>) =>
    api.get(`/admin/performance/employee/${userId}/history`, { params }),
  getDepartment: (deptId: number, params?: Record<string, any>) =>
    api.get(`/admin/performance/department/${deptId}`, { params }),
  getById: (id: number) =>
    api.get(`/admin/performance/${id}`),
  updateNotes: (id: number, notes: string) =>
    api.put(`/admin/performance/${id}/notes`, { notes }),
  delete: (id: number) =>
    api.delete(`/admin/performance/${id}`),
}
