import { ref } from 'vue'
import { settingsAPI, plansAPI } from '@/api/superadmin/settings.api'
import type {
  SystemSetting, GroupedSettings, MailSettings, AttendanceDefaults,
  SecuritySettings, MaintenanceStatus, EnableMaintenancePayload,
  PlanWithStats, PlanTier, PlanFeatureMatrix,
} from '@/api/superadmin/settings.api'

function flattenSettings(grouped: GroupedSettings): SystemSetting[] {
  return Object.values(grouped).flat()
}

function getSetting(flat: SystemSetting[], key: string, fallback: unknown = null): unknown {
  return flat.find((s) => s.key === key)?.value ?? fallback
}

type ErrShape = { response?: { data?: { message?: string } } }
function errMsg(e: unknown, fallback = 'Failed'): string {
  return (e as ErrShape)?.response?.data?.message ?? fallback
}

export function useSettings() {
  const settings = ref<SystemSetting[]>([])
  const groupedSettings = ref<GroupedSettings>({})
  const mailSettings = ref<MailSettings | null>(null)
  const attendanceDefaults = ref<AttendanceDefaults | null>(null)
  const securitySettings = ref<SecuritySettings | null>(null)
  const maintenanceStatus = ref<MaintenanceStatus | null>(null)
  const plans = ref<PlanWithStats[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const successMsg = ref<string | null>(null)

  function clearMessages() { error.value = null; successMsg.value = null }

  // ─── General Settings ───────────────────────────────────────────────────

  async function fetchSettings() {
    loading.value = true
    error.value = null
    try {
      const res = await settingsAPI.list()
      const grouped = res.data as GroupedSettings
      groupedSettings.value = grouped
      settings.value = flattenSettings(grouped)
    } catch (e) {
      error.value = errMsg(e)
    } finally {
      loading.value = false
    }
  }

  async function saveSettings(payload: Record<string, unknown>) {
    loading.value = true
    clearMessages()
    try {
      const res = await settingsAPI.update(payload)
      successMsg.value = res.data.message
    } catch (e) {
      error.value = errMsg(e)
      throw e
    } finally {
      loading.value = false
    }
  }

  // ─── Mail Settings ──────────────────────────────────────────────────────

  async function fetchMailSettings() {
    loading.value = true
    try {
      const res = await settingsAPI.list()
      const flat = flattenSettings(res.data as GroupedSettings)
      mailSettings.value = {
        mail_driver: getSetting(flat, 'mail_driver', 'smtp') as MailSettings['mail_driver'],
        mail_host: getSetting(flat, 'mail_host', '') as string,
        mail_port: getSetting(flat, 'mail_port', 587) as number,
        mail_username: getSetting(flat, 'mail_username', '') as string,
        mail_password: '••••••••',
        mail_from_address: getSetting(flat, 'mail_from_address', '') as string,
        mail_from_name: getSetting(flat, 'mail_from_name', '') as string,
        mail_encryption: getSetting(flat, 'mail_encryption', 'tls') as MailSettings['mail_encryption'],
      }
    } catch (e) {
      error.value = errMsg(e)
    } finally {
      loading.value = false
    }
  }

  async function saveMailSettings(payload: MailSettings) {
    loading.value = true
    clearMessages()
    try {
      const res = await settingsAPI.updateMailSettings(payload)
      successMsg.value = res.data.message
    } catch (e) {
      error.value = errMsg(e)
      throw e
    } finally {
      loading.value = false
    }
  }

  async function sendTestEmail(to: string) {
    loading.value = true
    clearMessages()
    try {
      const res = await settingsAPI.testMailSettings(to)
      successMsg.value = res.data.message
    } catch (e) {
      error.value = errMsg(e, 'Test email failed')
      throw e
    } finally {
      loading.value = false
    }
  }

  // ─── Attendance Defaults ────────────────────────────────────────────────

  async function fetchAttendanceDefaults() {
    loading.value = true
    try {
      const res = await settingsAPI.list()
      const flat = flattenSettings(res.data as GroupedSettings)
      attendanceDefaults.value = {
        default_grace_minutes: getSetting(flat, 'default_grace_minutes', 10) as number,
        default_late_minutes: getSetting(flat, 'default_late_minutes', 30) as number,
        default_timezone: getSetting(flat, 'default_timezone', 'Asia/Phnom_Penh') as string,
        default_work_hours: getSetting(flat, 'default_work_hours', 8) as number,
        default_check_in_time: getSetting(flat, 'default_check_in_time', '08:00') as string,
        default_check_out_time: getSetting(flat, 'default_check_out_time', '17:00') as string,
      }
    } catch (e) {
      error.value = errMsg(e)
    } finally {
      loading.value = false
    }
  }

  async function saveAttendanceDefaults(payload: AttendanceDefaults) {
    loading.value = true
    clearMessages()
    try {
      const res = await settingsAPI.updateAttendanceDefaults(payload)
      successMsg.value = res.data.message
    } catch (e) {
      error.value = errMsg(e)
      throw e
    } finally {
      loading.value = false
    }
  }

  // ─── Security Settings ──────────────────────────────────────────────────

  async function fetchSecuritySettings() {
    loading.value = true
    try {
      const res = await settingsAPI.list()
      const flat = flattenSettings(res.data as GroupedSettings)
      securitySettings.value = {
        max_login_attempts: getSetting(flat, 'max_login_attempts', 5) as number,
        login_lockout_minutes: getSetting(flat, 'login_lockout_minutes', 15) as number,
        session_timeout_minutes: getSetting(flat, 'session_timeout_minutes', 480) as number,
        enforce_2fa_admins: !!getSetting(flat, 'enforce_2fa_admins', false),
        password_min_length: getSetting(flat, 'password_min_length', 8) as number,
      }
    } catch (e) {
      error.value = errMsg(e)
    } finally {
      loading.value = false
    }
  }

  async function saveSecuritySettings(payload: SecuritySettings) {
    loading.value = true
    clearMessages()
    try {
      const res = await settingsAPI.updateSecuritySettings(payload)
      successMsg.value = res.data.message
    } catch (e) {
      error.value = errMsg(e)
      throw e
    } finally {
      loading.value = false
    }
  }

  // ─── Maintenance ────────────────────────────────────────────────────────

  async function fetchMaintenanceStatus() {
    try {
      const res = await settingsAPI.maintenanceStatus()
      maintenanceStatus.value = res.data
    } catch (e) {
      error.value = errMsg(e)
    }
  }

  async function enableMaintenance(payload: EnableMaintenancePayload) {
    loading.value = true
    clearMessages()
    try {
      const res = await settingsAPI.enableMaintenance(payload)
      successMsg.value = res.data.message
      await fetchMaintenanceStatus()
    } catch (e) {
      error.value = errMsg(e)
      throw e
    } finally {
      loading.value = false
    }
  }

  async function disableMaintenance() {
    loading.value = true
    clearMessages()
    try {
      const res = await settingsAPI.disableMaintenance()
      successMsg.value = res.data.message
      await fetchMaintenanceStatus()
    } catch (e) {
      error.value = errMsg(e)
      throw e
    } finally {
      loading.value = false
    }
  }

  // ─── Plan Management ───────────────────────────────────────────────────

  async function fetchPlans() {
    loading.value = true
    error.value = null
    try {
      const res = await plansAPI.list()
      plans.value = res.data.plans
    } catch (e) {
      error.value = errMsg(e)
    } finally {
      loading.value = false
    }
  }

  async function updatePlan(plan: PlanTier, features: Partial<PlanFeatureMatrix>) {
    loading.value = true
    clearMessages()
    try {
      const res = await plansAPI.update(plan, features)
      successMsg.value = res.data.message
      await fetchPlans()
    } catch (e) {
      error.value = errMsg(e)
      throw e
    } finally {
      loading.value = false
    }
  }

  async function resetPlanToDefaults(plan: PlanTier) {
    loading.value = true
    clearMessages()
    try {
      const res = await plansAPI.resetToDefaults(plan)
      successMsg.value = res.data.message
      await fetchPlans()
    } catch (e) {
      error.value = errMsg(e)
      throw e
    } finally {
      loading.value = false
    }
  }

  // ─── Cache ──────────────────────────────────────────────────────────────

  async function clearCache() {
    loading.value = true
    clearMessages()
    try {
      const res = await settingsAPI.clearCache()
      successMsg.value = res.data.message
    } catch (e) {
      error.value = errMsg(e)
      throw e
    } finally {
      loading.value = false
    }
  }

  return {
    settings, groupedSettings, mailSettings, attendanceDefaults,
    securitySettings, maintenanceStatus, plans,
    loading, error, successMsg,
    fetchSettings, saveSettings,
    fetchMailSettings, saveMailSettings, sendTestEmail,
    fetchAttendanceDefaults, saveAttendanceDefaults,
    fetchSecuritySettings, saveSecuritySettings,
    fetchMaintenanceStatus, enableMaintenance, disableMaintenance,
    fetchPlans, updatePlan, resetPlanToDefaults,
    clearCache,
  }
}
