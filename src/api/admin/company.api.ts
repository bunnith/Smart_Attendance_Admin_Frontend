import api from '@/api/axios'

export interface CompanySettings {
  name: string
  address: string
  grace_period_minutes: number
  geofence_radius: number
}

export const companyAPI = {
  getSettings: () =>
    api.get('/admin/company/settings'),
  updateSettings: (payload: Partial<CompanySettings>) =>
    api.put('/admin/company/settings', payload),
}
