import { ref } from 'vue'
import { adminsAPI } from '@/api/superadmin/admins.api'
import type { AdminDetail } from '@/api/superadmin/admins.api'

export function useAdminDetail() {
  const detail = ref<AdminDetail | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchAdmin(id: number) {
    loading.value = true
    error.value = null
    try {
      const res = await adminsAPI.show(id)
      detail.value = res.data
    } catch (err: unknown) {
      error.value = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed to load admin'
    } finally {
      loading.value = false
    }
  }

  return { detail, loading, error, fetchAdmin }
}
