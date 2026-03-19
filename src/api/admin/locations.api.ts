import api from '@/api/axios'

export interface OfficeLocation {
  id: number
  name: string
  latitude: number
  longitude: number
  radius: number
  address: string
  is_active: boolean
  created_at: string
}

export const locationAPI = {
  getAll: () =>
    api.get('/admin/locations'),
  create: (payload: Record<string, any>) =>
    api.post('/admin/locations', payload),
  getById: (id: number) =>
    api.get(`/admin/locations/${id}`),
  update: (id: number, payload: Record<string, any>) =>
    api.put(`/admin/locations/${id}`, payload),
  delete: (id: number) =>
    api.delete(`/admin/locations/${id}`),
}
