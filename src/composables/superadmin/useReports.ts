import { ref } from 'vue'
import { reportsAPI } from '@/api/superadmin/reports.api'
import type { PlatformOverview, AttendanceReport, SystemUsage, CompanyReportParams, AttendanceReportParams } from '@/api/superadmin/reports.api'

export function useReports() {
  const overview = ref<PlatformOverview | null>(null)
  const companiesReport = ref<unknown>(null)
  const attendanceReport = ref<AttendanceReport | null>(null)
  const systemUsage = ref<SystemUsage | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchOverview() {
    loading.value = true
    try {
      const res = await reportsAPI.overview()
      overview.value = res.data
    } catch (err: unknown) {
      error.value = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Error'
    } finally {
      loading.value = false
    }
  }

  async function fetchCompaniesReport(params?: CompanyReportParams) {
    loading.value = true
    try {
      const res = await reportsAPI.companies(params)
      companiesReport.value = res.data
    } catch (err: unknown) {
      error.value = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Error'
    } finally {
      loading.value = false
    }
  }

  async function fetchAttendanceReport(params?: AttendanceReportParams) {
    loading.value = true
    try {
      const res = await reportsAPI.attendance(params)
      attendanceReport.value = res.data
    } catch (err: unknown) {
      error.value = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Error'
    } finally {
      loading.value = false
    }
  }

  async function fetchSystemUsage() {
    loading.value = true
    try {
      const res = await reportsAPI.systemUsage()
      systemUsage.value = res.data
    } catch (err: unknown) {
      error.value = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Error'
    } finally {
      loading.value = false
    }
  }

  return {
    overview,
    companiesReport,
    attendanceReport,
    systemUsage,
    loading,
    error,
    fetchOverview,
    fetchCompaniesReport,
    fetchAttendanceReport,
    fetchSystemUsage,
  }
}
