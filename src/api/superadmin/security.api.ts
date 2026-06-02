import api from '@/api/axios'
import type { PaginatedResponse } from './companies.api'

// Types

export interface LoginLog {
  id: number
  user_id: number | null
  company_id: number | null
  email: string
  status: 'success' | 'failed' | 'locked'
  ip_address: string | null
  user_agent: string | null
  device_uuid: string | null
  os: string | null
  failure_reason: string | null
  is_suspicious: boolean
  logged_at: string
  user?: { id: number; name: string; email: string } | null
  company?: { id: number; name: string } | null
}

export interface SuspiciousIP {
  ip_address: string
  failure_count: number
  last_attempt: string
}

export interface SuspiciousActivity {
  suspicious_ips: SuspiciousIP[]
  suspicious_logs: LoginLog[]
  summary: {
    suspicious_ips_count: number
    suspicious_logs_count: number
    period: string
  }
}

export interface SecurityStats {
  today: {
    total_logins: number
    successful: number
    failed: number
    locked: number
    suspicious: number
  }
  total_active_tokens: number
}

export interface LoginLogParams {
  status?: 'success' | 'failed' | 'locked'
  company_id?: number
  user_id?: number
  suspicious?: boolean
  start_date?: string
  end_date?: string
  ip_address?: string
  page?: number
}

// API

export const securityAPI = {
  loginLogs: (params?: LoginLogParams) =>
    api.get<PaginatedResponse<LoginLog>>('/superadmin/security/login-logs', { params }),

  suspiciousActivity: () =>
    api.get<SuspiciousActivity>('/superadmin/security/suspicious'),

  stats: () =>
    api.get<SecurityStats>('/superadmin/security/stats'),

  forceLogout: (userId: number) =>
    api.delete<{ message: string; tokens_revoked: number }>(`/superadmin/security/force-logout/${userId}`),

  forceLogoutCompany: (companyId: number) =>
    api.delete<{ message: string; tokens_revoked: number }>(`/superadmin/security/force-logout-company/${companyId}`),
}
