import { ref, reactive } from 'vue'
import { adminsAPI } from '@/api/superadmin/admins.api'
import type { AdminUser, AdminListParams } from '@/api/superadmin/admins.api'

export function useAdmins() {
  const admins = ref<AdminUser[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const totalPages = ref(1)
  const total = ref(0)

  const filters = reactive<AdminListParams>({
    search: '',
    company_id: undefined,
    is_active: undefined,
    page: 1,
  })

  async function fetchAdmins() {
    loading.value = true
    error.value = null
    try {
      const params: AdminListParams = {
        page: filters.page,
        ...(filters.search ? { search: filters.search } : {}),
        ...(filters.company_id ? { company_id: filters.company_id } : {}),
        ...(filters.is_active !== undefined ? { is_active: filters.is_active } : {}),
      }
      const res = await adminsAPI.list(params)
      admins.value = res.data.data
      totalPages.value = res.data.last_page
      total.value = res.data.total
    } catch (err: unknown) {
      error.value = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed to load admins'
    } finally {
      loading.value = false
    }
  }

  async function disableAdmin(id: number) {
    await adminsAPI.disable(id)
    await fetchAdmins()
  }

  async function enableAdmin(id: number) {
    await adminsAPI.enable(id)
    await fetchAdmins()
  }

  function setPage(page: number) {
    filters.page = page
    fetchAdmins()
  }

  return {
    admins,
    loading,
    error,
    filters,
    totalPages,
    total,
    fetchAdmins,
    disableAdmin,
    enableAdmin,
    setPage,
  }
}
