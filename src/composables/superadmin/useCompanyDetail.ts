import { ref } from 'vue'
import { companiesAPI } from '@/api/superadmin/companies.api'
import type { Company } from '@/api/superadmin/companies.api'

export function useCompanyDetail() {
  const company = ref<Company | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchCompany(id: number) {
    loading.value = true
    error.value = null
    try {
      const res = await companiesAPI.show(id)
      company.value = res.data
    } catch (err: unknown) {
      error.value = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed to load company'
    } finally {
      loading.value = false
    }
  }

  return { company, loading, error, fetchCompany }
}
