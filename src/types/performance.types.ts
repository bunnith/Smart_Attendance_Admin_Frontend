export type PerformancePeriod = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly'

export interface PerformanceSummaryParams {
  start_date: string
  end_date: string
  period: PerformancePeriod
}

export interface PerformanceListParams {
  limit?: number
  period?: PerformancePeriod
}

export interface PerformanceEvaluationPayload {
  user_id: number
  start_date: string
  end_date: string
  evaluation_period: PerformancePeriod
}

export interface PerformanceRow {
  rank: number
  id: number
  user_id: number
  name: string | null
  user_name: string | null
  email: string | null
  department: string | null
  score: number
  overall_score: number
  attendance_score: number
  punctuality_score: number
  overtime_score: number
  rating: string
  grade: string
  period: PerformancePeriod
  period_start_date: string | null
  period_end_date: string | null
  evaluated_at: string | null
}

export interface PerformanceSummary {
  total_employees_evaluated: number
  average_overall_score: number
  average_attendance_score: number
  average_punctuality_score: number
  average_overtime_score: number
  top_performers: PerformanceRow[]
  needs_improvement: PerformanceRow[]
}

export interface PerformanceKpiPayload {
  categories: string[]
  descriptions: Record<string, string>
}
