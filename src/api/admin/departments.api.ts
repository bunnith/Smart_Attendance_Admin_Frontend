import api from '@/api/axios'

export interface Department {
  id: number
  name: string
  employees_count: number
  created_at: string
  updated_at: string
}

export const departmentAPI = {
  getAll: () =>
    api.get('/admin/departments'),
  create: (payload: { name: string }) =>
    api.post('/admin/departments', payload),
  getById: (id: number) =>
    api.get(`/admin/departments/${id}`),
  update: (id: number, payload: { name: string }) =>
    api.put(`/admin/departments/${id}`, payload),
  delete: (id: number) =>
    api.delete(`/admin/departments/${id}`),
}
