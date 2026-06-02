import { ref, reactive } from 'vue'
import { allowanceAPI } from '@/api/admin/payroll.api'
import type { AllowanceRecord, AllowancePayload } from '@/types/payroll.types'

export function useAllowance() {
  const records = ref<AllowanceRecord[]>([])
  const loading = ref(false)
  const saving = ref(false)
  const error = ref<string | null>(null)
  const currentPage = ref(1)
  const lastPage = ref(1)
  const totalCount = ref(0)

  const filters = reactive({
    search: '', department_id: '' as number | '', location_id: '' as number | '', user_id: '' as number | '',
    per_page: 20, page: 1,
  })

  async function load() {
    loading.value = true; error.value = null
    try {
      const res = await allowanceAPI.getAll({
        search: filters.search || undefined,
        department_id: filters.department_id || undefined,
        location_id: filters.location_id || undefined,
        user_id: filters.user_id || undefined,
        per_page: filters.per_page,
        page: filters.page,
      })
      records.value = res.data.data
      currentPage.value = res.data.current_page
      lastPage.value = res.data.last_page
      totalCount.value = res.data.total
    } catch (e: any) {
      error.value = e?.response?.data?.message ?? 'Failed to load allowances'
    } finally { loading.value = false }
  }

  async function create(payload: AllowancePayload) {
    saving.value = true; error.value = null
    try { await allowanceAPI.create(payload); await load() }
    catch (e: any) { error.value = e?.response?.data?.message ?? 'Failed to save'; throw e }
    finally { saving.value = false }
  }

  async function update(id: number, payload: Partial<AllowancePayload>) {
    saving.value = true
    try { await allowanceAPI.update(id, payload); await load() }
    finally { saving.value = false }
  }

  async function remove(id: number) {
    await allowanceAPI.delete(id); await load()
  }

  async function toggleActive(id: number) {
    await allowanceAPI.toggleActive(id); await load()
  }

  return { records, loading, saving, error, filters, currentPage, lastPage, totalCount, load, create, update, remove, toggleActive }
}
