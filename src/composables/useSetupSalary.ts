import { ref } from 'vue'
import { setupSalaryAPI } from '@/api/admin/payroll.api'
import type { SetupSalaryRecord } from '@/types/payroll.types'

export function useSetupSalary() {
  const records = ref<SetupSalaryRecord[]>([])
  const loading = ref(false)
  const saving = ref(false)
  const error = ref<string | null>(null)
  const search = ref('')
  const deptId = ref<number | ''>('')
  const locationId = ref<number | ''>('')

  async function load() {
    loading.value = true; error.value = null
    try {
      const res = await setupSalaryAPI.getAll({
        search: search.value || undefined,
        department_id: deptId.value || undefined,
        location_id: locationId.value || undefined,
      })
      const d = res.data
      records.value = Array.isArray(d) ? d : (d as any).data ?? []
    } catch (e: any) {
      error.value = e?.response?.data?.message ?? 'Failed to load'
    } finally { loading.value = false }
  }

  async function save(userId: number, payload: Partial<any>) {
    saving.value = true
    try {
      await setupSalaryAPI.update(userId, payload)
      await load()
    } finally { saving.value = false }
  }

  async function bulkSave(rows: any[]) {
    saving.value = true
    try {
      await setupSalaryAPI.bulkUpdate(rows)
      await load()
    } finally { saving.value = false }
  }

  return { records, loading, saving, error, search, deptId, locationId, load, save, bulkSave }
}
