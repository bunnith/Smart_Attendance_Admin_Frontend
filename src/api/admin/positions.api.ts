import api from '@/api/axios'

export interface Position {
  id: number
  name: string
  description: string | null
  employees_count: number
  created_at: string
}

export const positionAPI = {
  getAll: () =>
    api.get('/admin/positions'),
  create: (payload: { name: string; description?: string }) =>
    api.post('/admin/positions', payload),
  getById: (id: number) =>
    api.get(`/admin/positions/${id}`),
  update: (id: number, payload: { name?: string; description?: string }) =>
    api.put(`/admin/positions/${id}`, payload),
  delete: (id: number) =>
    api.delete(`/admin/positions/${id}`),
}
