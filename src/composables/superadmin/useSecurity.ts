// ─── useSecurity.ts ──────────────────────────────────────────────────────────
import { ref, reactive } from 'vue'
import { securityAPI } from '@/api/superadmin/security.api'
import type { LoginLog, SuspiciousActivity, SecurityStats, LoginLogParams } from '@/api/superadmin/security.api'

export function useSecurity() {
  const loginLogs = ref<LoginLog[]>([])
  const suspiciousActivity = ref<SuspiciousActivity | null>(null)
  const stats = ref<SecurityStats | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const totalPages = ref(1)
  const total = ref(0)

  const filters = reactive<LoginLogParams>({
    status: undefined,
    company_id: undefined,
    user_id: undefined,
    suspicious: undefined,
    ip_address: '',
    start_date: '',
    end_date: '',
    page: 1,
  })

  async function fetchLoginLogs() {
    loading.value = true
    error.value = null
    try {
      const params: LoginLogParams = { page: filters.page }
      if (filters.status) params.status = filters.status
      if (filters.company_id) params.company_id = filters.company_id
      if (filters.user_id) params.user_id = filters.user_id
      if (filters.suspicious) params.suspicious = filters.suspicious
      if (filters.ip_address) params.ip_address = filters.ip_address
      if (filters.start_date) params.start_date = filters.start_date
      if (filters.end_date) params.end_date = filters.end_date

      const res = await securityAPI.loginLogs(params)
      loginLogs.value = res.data.data
      totalPages.value = res.data.last_page
      total.value = res.data.total
    } catch (e: unknown) {
      error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed to load login logs'
    } finally {
      loading.value = false
    }
  }

  async function fetchSuspiciousActivity() {
    loading.value = true
    error.value = null
    try {
      const res = await securityAPI.suspiciousActivity()
      suspiciousActivity.value = res.data
    } catch (e: unknown) {
      error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
    } finally {
      loading.value = false
    }
  }

  async function fetchStats() {
    loading.value = true
    try {
      const res = await securityAPI.stats()
      stats.value = res.data
    } catch (e: unknown) {
      error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
    } finally {
      loading.value = false
    }
  }

  async function forceLogout(userId: number) {
    const res = await securityAPI.forceLogout(userId)
    return res.data.message
  }

  async function forceLogoutCompany(companyId: number) {
    const res = await securityAPI.forceLogoutCompany(companyId)
    return res.data.message
  }

  function setPage(page: number) {
    filters.page = page
    fetchLoginLogs()
  }

  return {
    loginLogs,
    suspiciousActivity,
    stats,
    loading,
    error,
    filters,
    totalPages,
    total,
    fetchLoginLogs,
    fetchSuspiciousActivity,
    fetchStats,
    forceLogout,
    forceLogoutCompany,
    setPage,
  }
}
