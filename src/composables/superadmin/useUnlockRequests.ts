import { ref, reactive } from 'vue'
import { holidaysAPI } from '@/api/superadmin/holidays.api'
import type { UnlockRequest, UnlockRequestParams } from '@/api/superadmin/holidays.api'

export function useUnlockRequests() {
  const requests = ref<UnlockRequest[]>([])
  const detail = ref<UnlockRequest | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const successMsg = ref<string | null>(null)
  const totalPages = ref(1)
  const total = ref(0)

  const filters = reactive<UnlockRequestParams>({
    status: undefined,
    company_id: undefined,
    year: undefined,
    page: 1,
  })

  async function fetchRequests() {
    loading.value = true
    error.value = null
    try {
      const params: UnlockRequestParams = { page: filters.page }
      if (filters.status) params.status = filters.status
      if (filters.company_id) params.company_id = filters.company_id
      if (filters.year) params.year = filters.year

      const res = await holidaysAPI.listRequests(params)
      requests.value = res.data.data
      totalPages.value = res.data.last_page
      total.value = res.data.total
    } catch (e: unknown) {
      error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
    } finally {
      loading.value = false
    }
  }

  async function fetchDetail(id: number) {
    loading.value = true
    error.value = null
    try {
      const res = await holidaysAPI.showRequest(id)
      detail.value = res.data
    } catch (e: unknown) {
      error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
    } finally {
      loading.value = false
    }
  }

  async function approve(id: number, note?: string) {
    loading.value = true
    successMsg.value = null
    error.value = null
    try {
      const res = await holidaysAPI.approve(id, note)
      successMsg.value = res.data.message
      await fetchRequests()
    } catch (e: unknown) {
      error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function reject(id: number, note: string) {
    loading.value = true
    successMsg.value = null
    error.value = null
    try {
      const res = await holidaysAPI.reject(id, note)
      successMsg.value = res.data.message
      await fetchRequests()
    } catch (e: unknown) {
      error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  function setPage(page: number) {
    filters.page = page
    fetchRequests()
  }

  return {
    requests,
    detail,
    loading,
    error,
    successMsg,
    filters,
    totalPages,
    total,
    fetchRequests,
    fetchDetail,
    approve,
    reject,
    setPage,
  }
}
