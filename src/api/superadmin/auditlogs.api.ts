import api from '@/api/axios'
import type { PaginatedResponse } from './companies.api'

// Types

export interface AuditLog {
  id: number
  action: string
  user_id: number | null
  company_id: number | null
  subject_type: string | null
  subject_id: number | null
  old_values: Record<string, unknown> | null
  new_values: Record<string, unknown> | null
  ip_address: string | null
  created_at: string
  user?: { id: number; name: string; email: string } | null
  company?: { id: number; name: string } | null
}

export interface AuditLogParams {
  action?: string
  category?: string
  search?: string
  company_id?: number
  user_id?: number
  start_date?: string
  end_date?: string
  page?: number
}

// Category definitions
export type AuditCategory =
  | 'all'
  | 'system'
  | 'user'
  | 'company'
  | 'attendance'
  | 'leave'
  | 'security'
  | 'location'
  | 'schedule'
  | 'holiday'

export interface CategoryConfig {
  label: string
  icon: string
  color: string
  bgColor: string
  borderColor: string
  filter: string[]
}

export const AUDIT_CATEGORIES: Record<AuditCategory, CategoryConfig> = {
  all: {
    label: 'All',
    icon: 'M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 0 1 0 3.75H5.625a1.875 1.875 0 0 1 0-3.75Z',
    color: 'text-white/60',
    bgColor: 'bg-white/10',
    borderColor: 'border-white/20',
    filter: [],
  },
  system: {
    label: 'System',
    icon: 'M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/20',
    filter: ['system.'],
  },
  user: {
    label: 'Users',
    icon: 'M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
    filter: ['employee.', 'admin.'],
  },
  company: {
    label: 'Companies',
    icon: 'M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/20',
    filter: ['company.', 'department.', 'position.'],
  },
  attendance: {
    label: 'Attendance',
    icon: 'M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/20',
    filter: ['attendance.', 'auto_checkout'],
  },
  leave: {
    label: 'Leave',
    icon: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/20',
    filter: ['leave.', 'overtime.'],
  },
  security: {
    label: 'Security',
    icon: 'M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z',
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/20',
    filter: ['security.', 'support.'],
  },
  location: {
    label: 'Locations',
    icon: 'M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z',
    color: 'text-teal-400',
    bgColor: 'bg-teal-500/10',
    borderColor: 'border-teal-500/20',
    filter: ['location.'],
  },
  schedule: {
    label: 'Schedules',
    icon: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z',
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/20',
    filter: ['schedule.'],
  },
  holiday: {
    label: 'Holidays',
    icon: 'M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/20',
    filter: ['holiday.'],
  },
}

// Human-readable action messages
// Pattern: WHO + ACTION + TARGET
const ACTION_MESSAGES: Record<string, (log: AuditLog) => string> = {
  // System / Maintenance
  'system.maintenance_enabled': (log) => `${log.user?.name || 'System'} enabled Maintenance Mode`,
  'system.maintenance_disabled': (log) => `${log.user?.name || 'System'} disabled Maintenance Mode`,
  'system.maintenance_auto_disabled': () => `Maintenance Mode was automatically disabled`,
  'system.settings_updated': (log) => `${log.user?.name || 'System'} updated system settings`,
  'system.attendance_defaults_updated': (log) =>
    `${log.user?.name || 'System'} updated attendance defaults`,
  'system.mail_settings_updated': (log) => `${log.user?.name || 'System'} updated mail settings`,
  'system.cache_cleared': (log) => `${log.user?.name || 'System'} cleared application cache`,

  // Company
  'company.created': (log) => `${log.user?.name || 'System'} created a new company`,
  'company.updated': (log) => `${log.user?.name || 'System'} updated company details`,
  'company.deleted': (log) => `${log.user?.name || 'System'} deleted a company`,
  'company.suspended': (log) => `${log.user?.name || 'System'} suspended the company`,
  'company.activated': (log) => `${log.user?.name || 'System'} activated the company`,
  'company.plan_updated': (log) => `${log.user?.name || 'System'} updated company plan`,

  // Admin
  'admin.created': (log) => `${log.user?.name || 'System'} created a new admin account`,
  'admin.updated': (log) => `${log.user?.name || 'System'} updated admin details`,
  'admin.password_reset': (log) => `${log.user?.name || 'System'} reset admin password`,
  'admin.disabled': (log) => `${log.user?.name || 'System'} disabled admin account`,
  'admin.enabled': (log) => `${log.user?.name || 'System'} enabled admin account`,

  // Employee
  'employee.created': (log) => `${log.user?.name || 'System'} added a new employee`,
  'employee.updated': (log) => `${log.user?.name || 'System'} updated employee details`,
  'employee.deactivated': (log) => `${log.user?.name || 'System'} deactivated an employee`,
  'employee.reactivated': (log) => `${log.user?.name || 'System'} reactivated an employee`,
  'employee.device_reset': (log) => `${log.user?.name || 'System'} reset employee device binding`,
  'employee.section.important.updated': (log) =>
    `${log.user?.name || 'System'} updated employee important info`,
  'employee.section.general.updated': (log) =>
    `${log.user?.name || 'System'} updated employee general info`,
  'employee.section.payslip.updated': (log) =>
    `${log.user?.name || 'System'} updated employee payslip info`,

  // Attendance
  'attendance.manual_checkin': (log) => `${log.user?.name || 'System'} performed manual check-in`,
  'attendance.manual_checkout': (log) => `${log.user?.name || 'System'} performed manual check-out`,
  'attendance.corrected': (log) => `${log.user?.name || 'System'} corrected attendance record`,
  'attendance.deleted': (log) => `${log.user?.name || 'System'} deleted attendance record`,
  auto_checkout: () => `System performed automatic check-out`,

  // Leave
  'leave.approved': (log) => `${log.user?.name || 'System'} approved a leave request`,
  'leave.rejected': (log) => `${log.user?.name || 'System'} rejected a leave request`,

  // Overtime
  'overtime.assigned': (log) => `${log.user?.name || 'System'} assigned overtime`,
  'overtime.approved': (log) => `${log.user?.name || 'System'} approved overtime request`,
  'overtime.rejected': (log) => `${log.user?.name || 'System'} rejected overtime request`,
  'overtime.deleted': (log) => `${log.user?.name || 'System'} deleted overtime record`,

  // Schedule
  'schedule.created': (log) => `${log.user?.name || 'System'} created a new schedule`,
  'schedule.updated': (log) => `${log.user?.name || 'System'} updated a schedule`,
  'schedule.deleted': (log) => `${log.user?.name || 'System'} deleted a schedule`,
  'schedule.assigned': (log) => `${log.user?.name || 'System'} assigned schedule to employee`,

  // Location
  'location.created': (log) => `${log.user?.name || 'System'} created a new location`,
  'location.updated': (log) => `${log.user?.name || 'System'} updated location details`,
  'location.deleted': (log) => `${log.user?.name || 'System'} deleted a location`,
  'location.methods_updated': (log) => `${log.user?.name || 'System'} updated attendance methods`,
  'location.wifi_updated': (log) => `${log.user?.name || 'System'} updated WiFi networks`,
  'location.qr_generated': (log) => `${log.user?.name || 'System'} generated new QR code`,
  'location.qr_revoked': (log) => `${log.user?.name || 'System'} revoked QR code`,

  // Department & Position
  'department.created': (log) => `${log.user?.name || 'System'} created a new department`,
  'department.updated': (log) => `${log.user?.name || 'System'} updated department details`,
  'department.deleted': (log) => `${log.user?.name || 'System'} deleted a department`,
  'position.created': (log) => `${log.user?.name || 'System'} created a new position`,
  'position.updated': (log) => `${log.user?.name || 'System'} updated position details`,
  'position.deleted': (log) => `${log.user?.name || 'System'} deleted a position`,

  // Holiday Unlock
  'holiday.unlock_requested': (log) => `${log.user?.name || 'System'} requested holiday unlock`,
  'holiday.unlock_request_cancelled': (log) =>
    `${log.user?.name || 'System'} cancelled unlock request`,
  'holiday.unlock_approved': (log) => `${log.user?.name || 'System'} approved holiday unlock`,
  'holiday.unlock_rejected': (log) => `${log.user?.name || 'System'} rejected holiday unlock`,

  // Security
  'security.force_logout': (log) => `${log.user?.name || 'System'} force logged out a user`,
  'security.company_force_logout': (log) =>
    `${log.user?.name || 'System'} logged out all company users`,

  // Support
  'support.impersonation_started': (log) =>
    `${log.user?.name || 'System'} started impersonating a user`,
  'support.impersonation_ended': (log) => `${log.user?.name || 'System'} ended impersonation`,
  'support.attendance_fixed': (log) => `${log.user?.name || 'System'} fixed attendance record`,
}

// Get human-readable message for an action
export function getActionMessage(log: AuditLog): string {
  const messageFunc = ACTION_MESSAGES[log.action]
  if (messageFunc) {
    return messageFunc(log)
  }

  // Fallback: Convert action to readable format
  const parts = log.action.split('.')
  const readableAction = parts.map((p) => p.replace(/_/g, ' ')).join(' ')
  const userName = log.user?.name || 'System'
  return `${userName} performed: ${readableAction}`
}

// Get category for an action
export function getActionCategory(action: string): AuditCategory {
  for (const [category, config] of Object.entries(AUDIT_CATEGORIES)) {
    if (category === 'all') continue
    if (config.filter.some((prefix) => action.startsWith(prefix))) {
      return category as AuditCategory
    }
  }
  return 'system' // default
}

// Get badge type based on action (for color coding)
export type BadgeType = 'success' | 'danger' | 'warning' | 'info' | 'default'

export function getActionBadgeType(action: string): BadgeType {
  // Success actions (created, approved, enabled, activated)
  if (
    action.includes('.created') ||
    action.includes('.approved') ||
    action.includes('.enabled') ||
    action.includes('.activated') ||
    action.includes('.reactivated')
  ) {
    return 'success'
  }

  // Danger actions (deleted, rejected, force, suspended)
  if (
    action.includes('.deleted') ||
    action.includes('.rejected') ||
    action.includes('force_logout') ||
    action.includes('.suspended') ||
    action.includes('.disabled') ||
    action.includes('.deactivated') ||
    action.includes('.revoked')
  ) {
    return 'danger'
  }

  // Warning actions (maintenance, cache)
  if (action.includes('maintenance') || action.includes('cache')) {
    return 'warning'
  }

  // Info actions (updated, assigned, corrected)
  if (
    action.includes('.updated') ||
    action.includes('.assigned') ||
    action.includes('.corrected') ||
    action.includes('.reset')
  ) {
    return 'info'
  }

  return 'default'
}

export const BADGE_STYLES: Record<BadgeType, { bg: string; text: string; border: string }> = {
  success: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  danger: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20' },
  warning: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
  info: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20' },
  default: { bg: 'bg-white/5', text: 'text-white/60', border: 'border-white/10' },
}

// Legacy helper (for backwards compatibility)
export function getActionColor(action: string): string {
  if (action.startsWith('company.')) return 'blue'
  if (action.startsWith('admin.')) return 'purple'
  if (action.startsWith('security.')) return 'red'
  if (action.startsWith('support.')) return 'orange'
  if (action.startsWith('system.')) return 'gray'
  if (action.startsWith('holiday.')) return 'green'
  return 'gray'
}

// Date grouping helpers
export function getDateGroup(dateStr: string): string {
  const date = new Date(dateStr)
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const yesterdayOnly = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate())

  if (dateOnly.getTime() === todayOnly.getTime()) {
    return 'Today'
  }
  if (dateOnly.getTime() === yesterdayOnly.getTime()) {
    return 'Yesterday'
  }

  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// Group logs by date
export function groupLogsByDate(logs: AuditLog[]): Map<string, AuditLog[]> {
  const groups = new Map<string, AuditLog[]>()

  for (const log of logs) {
    const group = getDateGroup(log.created_at)
    if (!groups.has(group)) {
      groups.set(group, [])
    }
    groups.get(group)!.push(log)
  }

  return groups
}

// Format field name to human-readable
export function formatFieldName(field: string): string {
  return field
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (l) => l.toUpperCase())
}

// Fields to hide from the detail modal (internal/technical fields)
export const HIDDEN_FIELDS = [
  // Internal IDs
  'id',
  'company_id',
  'user_id',
  'line_manager_id',
  'department_id',
  'position_id',
  'schedule_id',
  'location_id',
  'subject_id',
  'created_by',
  'updated_by',
  'approved_by',
  'rejected_by',

  // Security/Technical fields
  'otp_attempts',
  'remember_token',
  'password',
  'password_hash',
  'api_token',
  'device_id',
  'device_token',
  'fcm_token',

  // Timestamps (usually not useful to show)
  'created_at',
  'updated_at',
  'deleted_at',
  'email_verified_at',
  'last_login_at',
]

// Filter out hidden fields from values object
export function filterDisplayFields(
  values: Record<string, unknown> | null,
): Record<string, unknown> | null {
  if (!values) return null

  const filtered: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(values)) {
    if (!HIDDEN_FIELDS.includes(key)) {
      filtered[key] = value
    }
  }

  return Object.keys(filtered).length > 0 ? filtered : null
}

// Smart value formatting for display
export function formatFieldValue(key: string, value: unknown): string {
  // Handle null/undefined
  if (value === null || value === undefined) {
    return '—'
  }

  // Handle booleans
  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No'
  }

  // Handle numeric booleans (0/1) for common boolean fields
  if (typeof value === 'number' && (value === 0 || value === 1)) {
    const booleanFields = [
      'is_active',
      'is_enabled',
      'is_default',
      'is_verified',
      'is_locked',
      'is_suspended',
      'active',
      'enabled',
      'verified',
      'require_face',
      'require_location',
      'allow_overtime',
      'auto_checkout',
    ]
    if (booleanFields.some((f) => key.toLowerCase().includes(f.toLowerCase()))) {
      return value === 1 ? 'Yes' : 'No'
    }
  }

  // Handle arrays (could be JSON string or actual array)
  if (Array.isArray(value)) {
    if (value.length === 0) return '—'
    return value.join(', ')
  }

  // Try to parse JSON strings (arrays stored as strings)
  if (typeof value === 'string') {
    // Check if it looks like a JSON array
    if (value.startsWith('[') && value.endsWith(']')) {
      try {
        const parsed = JSON.parse(value)
        if (Array.isArray(parsed)) {
          if (parsed.length === 0) return '—'
          return parsed.join(', ')
        }
      } catch {
        // Not valid JSON, continue with string processing
      }
    }

    // Check if it's an ISO date string
    if (/^\d{4}-\d{2}-\d{2}(T|\s)\d{2}:\d{2}/.test(value)) {
      try {
        const date = new Date(value)
        if (!isNaN(date.getTime())) {
          return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })
        }
      } catch {
        // Not a valid date, continue
      }
    }

    // Check if it's just a date (no time)
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      try {
        const date = new Date(value + 'T00:00:00')
        if (!isNaN(date.getTime())) {
          return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })
        }
      } catch {
        // Not a valid date, continue
      }
    }

    // Format snake_case enum values to Title Case
    if (value.includes('_') && !value.includes(' ') && value === value.toLowerCase()) {
      return value
        .split('_')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
    }

    // Empty string
    if (value.trim() === '') {
      return '—'
    }
  }

  // Handle objects (stringify nicely)
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value, null, 2)
    } catch {
      return String(value)
    }
  }

  // Default: return as string
  return String(value)
}

// API

export const auditLogsAPI = {
  list: (params?: AuditLogParams) =>
    api.get<PaginatedResponse<AuditLog>>('/superadmin/audit-logs', { params }),

  show: (id: number) => api.get<AuditLog>(`/superadmin/audit-logs/${id}`),
}
