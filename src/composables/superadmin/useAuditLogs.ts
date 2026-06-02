import { ref, reactive, computed } from 'vue'
import { auditLogsAPI, groupLogsByDate, AUDIT_CATEGORIES } from '@/api/superadmin/auditlogs.api'
import type { AuditLog, AuditLogParams, AuditCategory } from '@/api/superadmin/auditlogs.api'

export function useAuditLogs() {
  const logs = ref<AuditLog[]>([])
  const detail = ref<AuditLog | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const totalPages = ref(1)
  const total = ref(0)
  const activeCategory = ref<AuditCategory>('all')

  const filters = reactive<AuditLogParams>({
    action: '',
    search: '',
    category: '',
    company_id: undefined,
    user_id: undefined,
    start_date: '',
    end_date: '',
    page: 1,
  })

  // Grouped logs by date
  const groupedLogs = computed(() => groupLogsByDate(logs.value))

  // Build action filter based on category
  function getCategoryActionFilter(category: AuditCategory): string {
    if (category === 'all') return ''
    const config = AUDIT_CATEGORIES[category]
    // Return first filter prefix for the category
    return config.filter[0] || ''
  }

  async function fetchLogs() {
    loading.value = true
    error.value = null
    try {
      const params: AuditLogParams = { page: filters.page }

      // Apply search filter
      if (filters.search) {
        params.search = filters.search
      }

      // Apply category filter (converts to action prefix)
      if (activeCategory.value !== 'all') {
        const categoryConfig = AUDIT_CATEGORIES[activeCategory.value]
        // Join all filter prefixes with comma for backend to handle
        params.category = categoryConfig.filter.join(',')
      }

      // Apply direct action filter if specified
      if (filters.action) params.action = filters.action
      if (filters.company_id) params.company_id = filters.company_id
      if (filters.user_id) params.user_id = filters.user_id
      if (filters.start_date) params.start_date = filters.start_date
      if (filters.end_date) params.end_date = filters.end_date

      const res = await auditLogsAPI.list(params)
      logs.value = res.data.data
      totalPages.value = res.data.last_page
      total.value = res.data.total
    } catch (e: unknown) {
      error.value =
        (e as { response?: { data?: { message?: string } } })?.response?.data?.message ??
        'Failed to load audit logs'
    } finally {
      loading.value = false
    }
  }

  async function fetchDetail(id: number) {
    loading.value = true
    error.value = null
    try {
      const res = await auditLogsAPI.show(id)
      detail.value = res.data
    } catch (e: unknown) {
      error.value =
        (e as { response?: { data?: { message?: string } } })?.response?.data?.message ??
        'Failed to load details'
    } finally {
      loading.value = false
    }
  }

  function setPage(page: number) {
    filters.page = page
    fetchLogs()
  }

  function setCategory(category: AuditCategory) {
    activeCategory.value = category
    filters.page = 1
    fetchLogs()
  }

  function resetFilters() {
    filters.action = ''
    filters.search = ''
    filters.category = ''
    filters.company_id = undefined
    filters.user_id = undefined
    filters.start_date = ''
    filters.end_date = ''
    filters.page = 1
    activeCategory.value = 'all'
    fetchLogs()
  }

  return {
    logs,
    groupedLogs,
    detail,
    loading,
    error,
    filters,
    totalPages,
    total,
    activeCategory,
    fetchLogs,
    fetchDetail,
    setPage,
    setCategory,
    resetFilters,
  }
}
