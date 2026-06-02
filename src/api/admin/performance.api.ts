import api from '@/api/axios'
import type {
  PerformanceEvaluationPayload,
  PerformanceKpiPayload,
  PerformanceListParams,
  PerformanceRow,
  PerformanceSummary,
  PerformanceSummaryParams,
} from '@/types/performance.types'

export const performanceAPI = {
  evaluate: (payload: PerformanceEvaluationPayload) =>
    api.post('/admin/performance/evaluate', payload),
  getSummary: (params: PerformanceSummaryParams) =>
    api.get('/admin/performance/summary', { params }),
  getKpiCategories: () =>
    api.get('/admin/performance/kpi/categories'),
  getTopPerformers: (params?: PerformanceListParams) =>
    api.get('/admin/performance/top-performers', { params }),
  getNeedsImprovement: (params?: PerformanceListParams) =>
    api.get('/admin/performance/needs-improvement', { params }),
  getEmployeeHistory: (userId: number, params?: { period?: PerformanceSummaryParams['period']; page?: number }) =>
    api.get(`/admin/performance/employee/${userId}/history`, { params }),
  getDepartment: (deptId: number, params?: { start_date: string; end_date: string }) =>
    api.get(`/admin/performance/department/${deptId}`, { params }),
  getById: (id: number) =>
    api.get(`/admin/performance/${id}`),
  updateNotes: (id: number, notes: string) =>
    api.put(`/admin/performance/${id}/notes`, { notes }),
  delete: (id: number) =>
    api.delete(`/admin/performance/${id}`),
}

export type PerformanceSummaryResponse = PerformanceSummary & { data?: PerformanceSummary }
export type PerformanceListResponse = { data?: PerformanceRow[]; top_performers?: PerformanceRow[]; needs_improvement?: PerformanceRow[] }
export type PerformanceKpiResponse = { categories?: string[]; descriptions?: Record<string, string>; data?: PerformanceKpiPayload }
