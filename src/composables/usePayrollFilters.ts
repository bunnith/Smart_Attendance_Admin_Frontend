import { ref, reactive, computed } from 'vue'
import { MONTHS } from '@/types/payroll.types'

export interface StatusTab {
  key: '' | 'draft' | 'approved' | 'paid'
  label: string
  activeClass: string
}

export const STATUS_TABS: StatusTab[] = [
  { key: '', label: 'All', activeClass: 'bg-white/15 text-white' },
  { key: 'draft', label: 'Draft', activeClass: 'bg-yellow-500/20 text-yellow-400' },
  { key: 'approved', label: 'Approved', activeClass: 'bg-blue-500/20 text-blue-400' },
  { key: 'paid', label: 'Paid', activeClass: 'bg-green-500/20 text-green-400' },
]

export function usePayrollFilters() {
  const now = new Date()

  const selectedYear = ref(now.getFullYear())
  const selectedMonth = ref(now.getMonth() + 1)
  const statusFilter = ref<'' | 'draft' | 'approved' | 'paid'>('')
  const search = ref('')
  const departmentId = ref<number | ''>('')
  const perPage = ref(20)
  const page = ref(1)

  const years = Array.from({ length: 5 }, (_, i) => now.getFullYear() - i)

  const periodLabel = computed(
    () => `${MONTHS[selectedMonth.value - 1]} ${selectedYear.value}`
  )

  function setStatus(key: '' | 'draft' | 'approved' | 'paid') {
    statusFilter.value = key
    page.value = 1
  }

  function setPage(p: number) {
    page.value = p
  }

  function resetFilters() {
    statusFilter.value = ''
    search.value = ''
    departmentId.value = ''
    page.value = 1
  }

  const filtersPayload = computed(() => ({
    year: selectedYear.value,
    month: selectedMonth.value,
    status: statusFilter.value || undefined,
    search: search.value || undefined,
    department_id: departmentId.value || undefined,
    per_page: perPage.value,
    page: page.value,
  }))

  return {
    selectedYear, selectedMonth, statusFilter,
    search, departmentId, perPage, page,
    years, MONTHS, periodLabel,
    STATUS_TABS,
    setStatus, setPage, resetFilters, filtersPayload,
  }
}
