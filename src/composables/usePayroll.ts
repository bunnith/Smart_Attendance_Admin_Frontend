import { ref, computed } from 'vue'
import { payrollAPI } from '@/api/admin/payroll.api'
import type { PayrollRecord, PayrollTotals } from '@/types/payroll.types'

export function usePayroll() {
  const records = ref<PayrollRecord[]>([])
  const totals = ref<PayrollTotals | null>(null)
  const period = ref('')
  const loading = ref(false)
  const calculating = ref(false)
  const saving = ref(false)
  const error = ref<string | null>(null)
  const currentPage = ref(1)
  const lastPage = ref(1)
  const totalCount = ref(0)

  const hasDraft = computed(() => records.value.some(r => r.status === 'draft'))
  const hasApproved = computed(() => records.value.some(r => r.status === 'approved'))

  async function load(params: Record<string, any>) {
    loading.value = true; error.value = null
    try {
      const res = await payrollAPI.getAll(params)
      const data = res.data
      if (data.records && 'data' in data.records) {
        records.value = data.records.data
        currentPage.value = data.records.current_page
        lastPage.value = data.records.last_page
        totalCount.value = data.records.total
      } else {
        records.value = data.records as unknown as PayrollRecord[]
      }
      totals.value = data.totals
      period.value = data.period
    } catch (e: any) {
      error.value = e?.response?.data?.message ?? 'Failed to load payroll'
    } finally { loading.value = false }
  }

  async function calculate(year: number, month: number) {
    calculating.value = true; error.value = null
    try {
      await payrollAPI.calculate({ year, month })
    } catch (e: any) {
      error.value = e?.response?.data?.message ?? 'Calculation failed'
      throw e
    } finally { calculating.value = false }
  }

  async function approve(payload: { ids?: number[]; year?: number; month?: number }) {
    saving.value = true
    try { await payrollAPI.approve(payload) }
    finally { saving.value = false }
  }

  async function markPaid(payload: { ids?: number[]; year?: number; month?: number }) {
    saving.value = true
    try { await payrollAPI.markPaid(payload) }
    finally { saving.value = false }
  }

  return {
    records, totals, period, loading, calculating, saving, error,
    currentPage, lastPage, totalCount, hasDraft, hasApproved,
    load, calculate, approve, markPaid,
  }
}
