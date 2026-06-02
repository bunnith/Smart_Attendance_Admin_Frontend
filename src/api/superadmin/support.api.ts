import api from '@/api/axios'
import type { PaginatedResponse } from './companies.api'

// Types

export interface SearchUserResult {
  id: number
  name: string
  email: string
  role: string
  is_active: boolean
  company?: { id: number; name: string }
}

export interface ImpersonationResult {
  message: string
  token: string
  impersonated: {
    id: number
    name: string
    email: string
    company: string
    role: string
  }
  expires_at: string
  warning: string
}

export interface ImpersonationLog {
  id: number
  impersonator_id: number
  impersonated_id: number
  company_id: number
  reason: string | null
  ip_address: string | null
  started_at: string
  ended_at: string | null
  impersonator?: { id: number; name: string; email: string }
  impersonated?: { id: number; name: string; email: string }
  company?: { id: number; name: string }
}

export interface FixAttendancePayload {
  attendance_id: number
  check_in_time?: string
  check_out_time?: string
  status?: string
  notes?: string
  reason: string
}

// API

export const supportAPI = {
  searchUser: (query: string) =>
    api.get<SearchUserResult[]>('/superadmin/support/search-user', { params: { query } }),

  impersonate: (adminId: number, reason: string) =>
    api.post<ImpersonationResult>(`/superadmin/support/impersonate/${adminId}`, { reason }),

  endImpersonation: (adminId: number) =>
    api.post<{ message: string }>(`/superadmin/support/impersonate/${adminId}/end`),

  impersonationLogs: (params?: { company_id?: number; page?: number }) =>
    api.get<PaginatedResponse<ImpersonationLog>>('/superadmin/support/impersonation-logs', { params }),

  fixAttendance: (payload: FixAttendancePayload) =>
    api.post<{ message: string }>('/superadmin/support/fix-attendance', payload),
}
