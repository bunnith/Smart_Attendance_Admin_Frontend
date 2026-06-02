import api from '@/api/axios'

// ── Types ──────────────────────────────────────────────────────────

export interface SubscriptionData {
  id: number
  company_id: number
  plan: 'free' | 'pro' | 'enterprise'
  price: number
  currency: string
  billing_cycle: 'monthly' | 'annual' | 'lifetime'
  status: 'active' | 'past_due' | 'cancelled' | 'trialing' | 'expired'
  trial_ends_at?: string | null
  current_period_start?: string | null
  current_period_end?: string | null
  cancelled_at?: string | null
  cancellation_reason?: string | null
  notes?: string | null
  created_at: string
  company?: { id: number; name: string; plan: string; status: string }
}

export interface InvoiceData {
  id: number
  company_id: number
  subscription_id?: number | null
  invoice_number: string
  amount: number
  currency: string
  status: 'draft' | 'pending' | 'paid' | 'overdue' | 'cancelled' | 'refunded'
  description?: string | null
  issued_at?: string | null
  due_at?: string | null
  paid_at?: string | null
  payment_method?: string | null
  created_at: string
  company?: { id: number; name: string }
}

export interface RegistrationData {
  id: number
  company_name: string
  company_address?: string | null
  contact_email: string
  contact_phone?: string | null
  admin_name: string
  admin_email: string
  plan: string
  status: 'pending' | 'approved' | 'rejected'
  rejection_reason?: string | null
  reviewed_at?: string | null
  timezone: string
  business_description?: string | null
  estimated_employees?: number | null
  created_at: string
  reviewer?: { id: number; name: string }
}

export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
}

// ── API ────────────────────────────────────────────────────────────

export const subscriptionsAPI = {
  // Subscriptions
  list: (params?: Record<string, unknown>) =>
    api.get<PaginatedResponse<SubscriptionData>>('/superadmin/subscriptions', { params }),

  create: (payload: {
    company_id: number
    plan: string
    price?: number
    currency?: string
    billing_cycle?: string
    period_months?: number
    notes?: string
  }) => api.post<{ message: string; subscription: SubscriptionData }>('/superadmin/subscriptions', payload),

  renew: (id: number, payload?: { period_months?: number; price?: number }) =>
    api.put<{ message: string; subscription: SubscriptionData }>(`/superadmin/subscriptions/${id}/renew`, payload),

  cancel: (id: number, reason?: string) =>
    api.put<{ message: string }>(`/superadmin/subscriptions/${id}/cancel`, { reason }),

  // Invoices
  listInvoices: (params?: Record<string, unknown>) =>
    api.get<PaginatedResponse<InvoiceData>>('/superadmin/invoices', { params }),

  createInvoice: (payload: {
    company_id: number
    subscription_id?: number
    amount: number
    currency?: string
    description?: string
    due_at?: string
  }) => api.post<{ message: string; invoice: InvoiceData }>('/superadmin/invoices', payload),

  markInvoicePaid: (id: number, payload?: { payment_method?: string; payment_notes?: string }) =>
    api.post<{ message: string; invoice: InvoiceData }>(`/superadmin/invoices/${id}/mark-paid`, payload),

  // Registrations
  listRegistrations: (params?: { status?: string; search?: string }) =>
    api.get<{ registrations: PaginatedResponse<RegistrationData>; pending_count: number }>(
      '/superadmin/registrations',
      { params },
    ),

  showRegistration: (id: number) => api.get<RegistrationData>(`/superadmin/registrations/${id}`),

  approveRegistration: (
    id: number,
    payload?: { plan?: string; max_employees?: number; max_locations?: number; trial_days?: number },
  ) =>
    api.post<{ message: string; company: unknown }>(`/superadmin/registrations/${id}/approve`, payload),

  rejectRegistration: (id: number, reason: string) =>
    api.post<{ message: string }>(`/superadmin/registrations/${id}/reject`, { reason }),
}
