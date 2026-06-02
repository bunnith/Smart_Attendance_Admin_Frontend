import api from '@/api/axios'
import type { PaginatedResponse } from './companies.api'

// Types

export interface UnlockRequest {
  id: number
  company_id: number
  requested_by: number
  year: number
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  reviewed_by: number | null
  reviewer_note: string | null
  reviewed_at: string | null
  created_at: string
  updated_at: string
  company?: { id: number; name: string }
  // Laravel serializes the Eloquent relationships using their method name (camelCase → snake_case in JSON)
  requestedBy?: { id: number; name: string; email: string }
  reviewedBy?: { id: number; name: string; email: string }
}

export interface UnlockRequestParams {
  status?: 'pending' | 'approved' | 'rejected'
  company_id?: number
  year?: number
  page?: number
}

// API

export const holidaysAPI = {
  listRequests: (params?: UnlockRequestParams) =>
    api.get<PaginatedResponse<UnlockRequest>>('/superadmin/holidays/unlock-requests', { params }),

  showRequest: (id: number) =>
    api.get<UnlockRequest>(`/superadmin/holidays/unlock-requests/${id}`),

  approve: (id: number, reviewer_note?: string) =>
    api.post<{ message: string }>(`/superadmin/holidays/unlock-requests/${id}/approve`, { reviewer_note }),

  reject: (id: number, reviewer_note: string) =>
    api.post<{ message: string }>(`/superadmin/holidays/unlock-requests/${id}/reject`, { reviewer_note }),
}
