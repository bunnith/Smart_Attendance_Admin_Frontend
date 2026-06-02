import api from '@/api/axios'

// Types

export type CompanyStatus = 'active' | 'suspended' | 'trial' | 'expired'
export type CompanyPlan = 'free' | 'pro' | 'enterprise'

export interface Company {
  id: number
  name: string
  address?: string | null
  contact_email?: string | null
  contact_phone?: string | null
  plan: CompanyPlan
  status: CompanyStatus
  max_employees?: number | null
  max_locations?: number | null
  max_departments?: number | null
  timezone: string
  plan_expires_at?: string | null
  employees_count?: number
  today_checkins?: number
  locations?: Location[]
  departments?: Department[]
  created_at: string
  updated_at: string
}

export interface Location {
  id: number
  name: string
  address?: string | null
  latitude?: number
  longitude?: number
  radius?: number
  is_active?: boolean
  auto_checkin_enabled?: boolean
  auto_checkout_enabled?: boolean
  minimum_stay_minutes?: number
  auto_checkout_after_hours?: number
  enabled_methods?: Array<{ method: string; is_enabled?: boolean }>
  wifi_networks?: Array<{ id?: number; ssid: string; bssid?: string | null }>
}

export interface Department {
  id: number
  name: string
}

export interface RecentActivity {
  id: number
  action: string
  subject_type: string
  user_name: string
  company_name: string
  created_at: string
}

export interface DashboardStats {
  companies: {
    total: number
    active: number
    suspended: number
    trial: number
    expired: number
  }
  employees: {
    total: number
    active: number
  }
  today: {
    checkins: number
    present: number
  }
  by_plan: Record<CompanyPlan, number>
  recent_activity: RecentActivity[]
}

export interface CreateCompanyPayload {
  name: string
  address?: string
  contact_email?: string
  contact_phone?: string
  plan: CompanyPlan
  max_employees?: number
  max_locations?: number
  max_departments?: number
  timezone?: string
  plan_expires_at?: string
  admin_name: string
  admin_email: string
  admin_password: string
  location?: {
    name?: string
    address?: string
    latitude?: number
    longitude?: number
    radius?: number
    is_active?: boolean
    auto_checkin_enabled?: boolean
    auto_checkout_enabled?: boolean
    minimum_stay_minutes?: number
    auto_checkout_after_hours?: number
    methods?: string[]
    wifi_networks?: Array<{ ssid: string; bssid?: string | null }>
  }
}

export interface UpdateCompanyPayload {
  name?: string
  address?: string
  contact_email?: string
  contact_phone?: string
  max_employees?: number
  max_locations?: number
  max_departments?: number
  timezone?: string
}

export interface UpdatePlanPayload {
  plan: CompanyPlan
  max_employees?: number
  max_locations?: number
  max_departments?: number
  plan_expires_at?: string
}

export interface LocationPolicyPayload {
  is_active?: boolean
  auto_checkin_enabled?: boolean
  auto_checkout_enabled?: boolean
  minimum_stay_minutes?: number
  auto_checkout_after_hours?: number
  methods?: string[]
  wifi_networks?: Array<{ ssid: string; bssid?: string | null }>
}

export interface CompanyListParams {
  status?: CompanyStatus
  plan?: CompanyPlan
  search?: string
  page?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number | null
  to: number | null
}

// API

export const companiesAPI = {
  dashboard: () => api.get<DashboardStats>('/superadmin/dashboard'),

  list: (params?: CompanyListParams) =>
    api.get<PaginatedResponse<Company>>('/superadmin/companies', { params }),

  show: (id: number) => api.get<Company>(`/superadmin/companies/${id}`),

  create: (payload: CreateCompanyPayload) =>
    api.post<{ message: string; company: Company; admin: unknown }>(
      '/superadmin/companies',
      payload,
    ),

  update: (id: number, payload: UpdateCompanyPayload) =>
    api.put<{ message: string; company: Company }>(`/superadmin/companies/${id}`, payload),

  updatePlan: (id: number, payload: UpdatePlanPayload) =>
    api.put<{ message: string; company: Company }>(`/superadmin/companies/${id}/plan`, payload),

  suspend: (id: number) => api.put<{ message: string }>(`/superadmin/companies/${id}/suspend`),

  activate: (id: number) => api.put<{ message: string }>(`/superadmin/companies/${id}/activate`),

  destroy: (id: number) =>
    api.delete<{ message: string }>(`/superadmin/companies/${id}`, { data: { confirm: 'DELETE' } }),

  companyReport: (id: number) => api.get(`/superadmin/companies/${id}/report`),

  listLocations: (companyId: number) =>
    api.get<Location[]>(`/superadmin/companies/${companyId}/locations`),

  updateLocationPolicy: (companyId: number, locationId: number, payload: LocationPolicyPayload) =>
    api.put<{ message: string; location: Location }>(
      `/superadmin/companies/${companyId}/locations/${locationId}/policy`,
      payload,
    ),
}
