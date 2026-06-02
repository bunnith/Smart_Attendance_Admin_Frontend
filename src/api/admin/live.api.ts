import api from '@/api/axios'

export const liveAPI = {
  getToday: () =>
    api.get('/admin/live/today'),
  getInside: () =>
    api.get('/admin/live/inside'),
  getFeed: (limit = 20) =>
    api.get('/admin/live/feed', { params: { limit } }),
  getInsights: (params?: Record<string, any>) =>
    api.get('/admin/insights', { params }),
  getDashboardSummary: () =>
    api.get('/admin/dashboard/summary'),
}
