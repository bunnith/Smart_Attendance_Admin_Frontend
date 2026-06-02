import api from '@/api/axios'

// ─── Types ────────────────────────────────────────────────────────────────

export interface SystemSetting {
  key: string
  value: string | number | boolean | null
  type: 'boolean' | 'integer' | 'string' | 'encrypted' | 'json'
  label?: string
  description?: string
}

// Backend returns settings grouped by their 'group' column:
// { "general": [{ key, value, type, label, description }, ...], "mail": [...] }
export type GroupedSettings = Record<string, SystemSetting[]>

export interface MailSettings {
  mail_driver: 'smtp' | 'mailgun' | 'ses' | 'log'
  mail_host?: string
  mail_port?: number
  mail_username?: string
  mail_password?: string
  mail_from_address?: string
  mail_from_name?: string
  mail_encryption?: 'tls' | 'ssl' | null
}

export interface AttendanceDefaults {
  default_grace_minutes: number
  default_late_minutes: number
  default_timezone: string
  default_work_hours?: number
  default_check_in_time?: string
  default_check_out_time?: string
}

export interface SecuritySettings {
  max_login_attempts: number
  login_lockout_minutes: number
  session_timeout_minutes: number
  enforce_2fa_admins: boolean
  password_min_length: number
}

export interface MaintenanceStatus {
  maintenance_mode: boolean
  maintenance_message: string
  maintenance_scope: 'all' | 'selected'
  maintenance_companies: number[]
  maintenance_start: string | null
  maintenance_end: string | null
  is_pre_warning: boolean
  is_graceful: boolean
  warning_minutes: number
  graceful_duration: number
}

export interface EnableMaintenancePayload {
  message: string
  scope: 'all' | 'selected'
  companies?: number[]
  start_at?: string | null
  end_at?: string | null
  warning_minutes?: number
  graceful_duration?: number
}

// ─── Plan Management Types ────────────────────────────────────────────────

export interface PlanFeatureMatrix {
  max_employees: number
  max_locations: number
  max_departments: number
  payroll: boolean
  performance: boolean
  gps_wifi: boolean
  qr_attendance: boolean
  auto_geofence: boolean
  overtime_management: boolean
  leave_management: boolean
  reports_export: boolean
  api_rate_limit: number
  custom_branding: boolean
  priority_support: boolean
  [key: string]: number | boolean
}

export type PlanTier = 'free' | 'pro' | 'enterprise'

export interface PlanWithStats {
  plan: PlanTier
  features: PlanFeatureMatrix
  company_count: number
  is_default: boolean
}

// ─── API ──────────────────────────────────────────────────────────────────

export const settingsAPI = {
  // Returns grouped object: { group: [{ key, value, type, label }] }
  list: () =>
    api.get<GroupedSettings>('/superadmin/settings'),

  update: (settings: Record<string, unknown>) =>
    api.put<{ message: string }>('/superadmin/settings', { settings }),

  updateAttendanceDefaults: (payload: AttendanceDefaults) =>
    api.put<{ message: string }>('/superadmin/settings/attendance-defaults', payload),

  updateSecuritySettings: (payload: SecuritySettings) =>
    api.put<{ message: string }>('/superadmin/settings/security', payload),

  updateMailSettings: (payload: MailSettings) =>
    api.put<{ message: string }>('/superadmin/settings/mail', payload),

  testMailSettings: (to: string) =>
    api.post<{ message: string; config_used?: object }>('/superadmin/settings/mail/test', { to }),

  enableMaintenance: (payload: EnableMaintenancePayload) =>
    api.post<{ message: string; data: MaintenanceStatus }>('/superadmin/settings/maintenance/enable', payload),

  disableMaintenance: () =>
    api.post<{ message: string }>('/superadmin/settings/maintenance/disable'),

  maintenanceStatus: () =>
    api.get<MaintenanceStatus>('/superadmin/settings/maintenance/status'),

  clearCache: () =>
    api.post<{ message: string }>('/superadmin/settings/cache/clear'),
}

// ─── Plan Management API ──────────────────────────────────────────────────

export const plansAPI = {
  list: () =>
    api.get<{ plans: PlanWithStats[] }>('/superadmin/plans'),

  update: (plan: PlanTier, features: Partial<PlanFeatureMatrix>) =>
    api.put<{ message: string }>(`/superadmin/plans/${plan}`, { features }),

  resetToDefaults: (plan: PlanTier) =>
    api.post<{ message: string }>(`/superadmin/plans/${plan}/reset`),
}

