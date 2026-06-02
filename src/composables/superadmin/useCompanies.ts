import { ref, reactive } from 'vue'
import { companiesAPI } from '@/api/superadmin/companies.api'
import type { Company, CompanyListParams, CompanyStatus, CompanyPlan } from '@/api/superadmin/companies.api'

export function useCompanies() {
  const companies = ref<Company[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const totalPages = ref(1)
  const total = ref(0)

  const filters = reactive<CompanyListParams>({
    search: '',
    status: undefined,
    plan: undefined,
    page: 1,
  })

  async function fetchCompanies() {
    loading.value = true
    error.value = null
    try {
      const params: CompanyListParams = {
        page: filters.page,
        ...(filters.search ? { search: filters.search } : {}),
        ...(filters.status ? { status: filters.status as CompanyStatus } : {}),
        ...(filters.plan ? { plan: filters.plan as CompanyPlan } : {}),
      }
      const res = await companiesAPI.list(params)
      companies.value = res.data.data
      totalPages.value = res.data.last_page
      total.value = res.data.total
    } catch (err: unknown) {
      error.value = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed to load companies'
    } finally {
      loading.value = false
    }
  }

  async function suspendCompany(id: number) {
    await companiesAPI.suspend(id)
    await fetchCompanies()
  }

  async function activateCompany(id: number) {
    await companiesAPI.activate(id)
    await fetchCompanies()
  }

  async function deleteCompany(id: number) {
    await companiesAPI.destroy(id)
    await fetchCompanies()
  }

  function setPage(page: number) {
    filters.page = page
    fetchCompanies()
  }

  return {
    companies,
    loading,
    error,
    filters,
    totalPages,
    total,
    fetchCompanies,
    suspendCompany,
    activateCompany,
    deleteCompany,
    setPage,
  }
}
