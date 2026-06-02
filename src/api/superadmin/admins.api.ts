import api from '@/api/axios'
import type { PaginatedResponse } from './companies.api'

// Types

export interface AdminUser {
  id: number
  name: string
  email: string
  role: 'admin' | 'hr'
  is_active: boolean
  company_id: number
  company?: { id: number; name: string; status: string }
  created_at: string
  updated_at: string
}

export interface LoginHistory {
  status: 'success' | 'failed' | 'locked'
  ip_address: string | null
  device_uuid: string | null
  os: string | null
  failure_reason: string | null
  logged_at: string
}

export interface ActivityLog {
  action: string
  subject_type: string
  subject_id: number | null
  created_at: string
  ip_address: string | null
}

export interface AdminDetail {
  admin: AdminUser
  role: string
  recent_activity: ActivityLog[]
  login_history: LoginHistory[]
}

export interface AdminListParams {
  company_id?: number
  search?: string
  is_active?: boolean
  page?: number
}

export interface CreateAdminPayload {
  company_id: number
  name: string
  email: string
  password: string
  role: 'admin' | 'hr'
}

export interface UpdateAdminPayload {
  name?: string
  email?: string
  company_id?: number
  role?: 'admin' | 'hr'
  is_active?: boolean
}

// API

export const adminsAPI = {
  list: (params?: AdminListParams) =>
    api.get<PaginatedResponse<AdminUser>>('/superadmin/admins', { params }),

  show: (id: number) =>
    api.get<AdminDetail>(`/superadmin/admins/${id}`),

  create: (payload: CreateAdminPayload) =>
    api.post<{ message: string; admin: AdminUser }>('/superadmin/admins', payload),

  update: (id: number, payload: UpdateAdminPayload) =>
    api.put<{ message: string; admin: AdminUser }>(`/superadmin/admins/${id}`, payload),

  resetPassword: (id: number, new_password: string, new_password_confirmation: string) =>
    api.post<{ message: string }>(`/superadmin/admins/${id}/reset-password`, {
      new_password,
      new_password_confirmation,
    }),

  disable: (id: number) =>
    api.post<{ message: string }>(`/superadmin/admins/${id}/disable`),

  enable: (id: number) =>
    api.post<{ message: string }>(`/superadmin/admins/${id}/enable`),

  activity: (id: number, page?: number) =>
    api.get(`/superadmin/admins/${id}/activity`, { params: { page } }),
}
