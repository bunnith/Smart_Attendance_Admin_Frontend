import api from '@/api/axios'

export interface LeaveRequest {
  id: number
  user: { id: number; name: string; email: string; department: { name: string } }
  type: 'annual' | 'sick' | 'emergency' | 'unpaid'
  start_date: string
  end_date: string
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  approved_by?: { name: string }
  created_at: string
}

export const leaveAPI = {
  getAll: (params?: Record<string, any>) =>
    api.get('/admin/leaves', { params }),
  approve: (id: number) =>
    api.put(`/admin/leaves/${id}/approve`),
  reject: (id: number, reason: string) =>
    api.put(`/admin/leaves/${id}/reject`, { reason }),
}
