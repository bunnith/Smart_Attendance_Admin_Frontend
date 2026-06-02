import { ref } from 'vue'
import { supportAPI } from '@/api/superadmin/support.api'
import type { SearchUserResult, ImpersonationResult, ImpersonationLog, FixAttendancePayload } from '@/api/superadmin/support.api'

export function useSupport() {
  const searchResults = ref<SearchUserResult[]>([])
  const impersonationToken = ref<ImpersonationResult | null>(null)
  const impersonationLogs = ref<ImpersonationLog[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const successMsg = ref<string | null>(null)
  const totalPages = ref(1)

  async function searchUser(query: string) {
    if (!query.trim()) { searchResults.value = []; return }
    loading.value = true
    error.value = null
    try {
      const res = await supportAPI.searchUser(query)
      searchResults.value = res.data
    } catch (e: unknown) {
      error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Search failed'
    } finally {
      loading.value = false
    }
  }

  async function impersonate(adminId: number, reason: string) {
    loading.value = true
    error.value = null
    try {
      const res = await supportAPI.impersonate(adminId, reason)
      impersonationToken.value = res.data
    } catch (e: unknown) {
      error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Impersonation failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function endImpersonation(adminId: number) {
    loading.value = true
    try {
      const res = await supportAPI.endImpersonation(adminId)
      successMsg.value = res.data.message
      impersonationToken.value = null
      await fetchImpersonationLogs()
    } catch (e: unknown) {
      error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
    } finally {
      loading.value = false
    }
  }

  async function fetchImpersonationLogs(page = 1) {
    loading.value = true
    error.value = null
    try {
      const res = await supportAPI.impersonationLogs({ page })
      impersonationLogs.value = res.data.data
      totalPages.value = res.data.last_page
    } catch (e: unknown) {
      error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
    } finally {
      loading.value = false
    }
  }

  async function fixAttendance(payload: FixAttendancePayload) {
    loading.value = true
    error.value = null
    successMsg.value = null
    try {
      const res = await supportAPI.fixAttendance(payload)
      successMsg.value = res.data.message
    } catch (e: unknown) {
      error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Fix failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  return {
    searchResults,
    impersonationToken,
    impersonationLogs,
    loading,
    error,
    successMsg,
    totalPages,
    searchUser,
    impersonate,
    endImpersonation,
    fetchImpersonationLogs,
    fixAttendance,
  }
}
