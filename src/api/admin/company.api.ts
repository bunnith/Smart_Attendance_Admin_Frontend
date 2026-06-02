import api from '@/api/axios'

export interface CompanySettings {
  name: string
  address: string
  grace_period_minutes: number
  geofence_radius: number
}

export interface CompanyPlanFeatures {
  plan: string
  features: {
    max_employees: number
    max_locations: number
    max_departments: number
    auto_geofence: boolean
    gps_wifi: boolean
    qr_attendance: boolean
    payroll: boolean
    performance: boolean
    overtime_management: boolean
    leave_management: boolean
    reports_export: boolean
    custom_branding: boolean
    priority_support: boolean
    api_rate_limit: number
    [key: string]: number | boolean
  }
}

export const companyAPI = {
  getSettings: () =>
    api.get('/admin/company/settings'),
  updateSettings: (payload: Partial<CompanySettings>) =>
    api.put('/admin/company/settings', payload),
  getPlanFeatures: () =>
    api.get<CompanyPlanFeatures>('/admin/company/plan-features'),
}
