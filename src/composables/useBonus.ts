import { ref, reactive } from 'vue'
import { bonusAPI } from '@/api/admin/payroll.api'
import type { BonusRecord, BonusPayload } from '@/types/payroll.types'

export function useBonus() {
  const records = ref<BonusRecord[]>([])
  const loading = ref(false)
  const saving = ref(false)
  const error = ref<string | null>(null)
  const currentPage = ref(1)
  const lastPage = ref(1)
  const totalCount = ref(0)

  const filters = reactive({
    search: '', from_date: '', to_date: '', department_id: '' as number | '', location_id: '' as number | '', user_id: '' as number | '',
    per_page: 20, page: 1,
  })

  async function load() {
    loading.value = true; error.value = null
    try {
      const res = await bonusAPI.getAll({
        search: filters.search || undefined,
        from_date: filters.from_date || undefined,
        to_date: filters.to_date || undefined,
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
      error.value = e?.response?.data?.message ?? 'Failed to load bonuses'
    } finally { loading.value = false }
  }

  async function create(payload: BonusPayload) {
    saving.value = true; error.value = null
    try { await bonusAPI.create(payload); await load() }
    catch (e: any) { error.value = e?.response?.data?.message ?? 'Failed to save'; throw e }
    finally { saving.value = false }
  }

  async function update(id: number, payload: Partial<BonusPayload>) {
    saving.value = true
    try { await bonusAPI.update(id, payload); await load() }
    finally { saving.value = false }
  }

  async function remove(id: number) {
    await bonusAPI.delete(id); await load()
  }

  return { records, loading, saving, error, filters, currentPage, lastPage, totalCount, load, create, update, remove }
}
