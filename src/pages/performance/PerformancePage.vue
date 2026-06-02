<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl font-bold">Performance</h1>
        <p class="text-sm opacity-50 mt-1">Evaluate, track and compare employee performance</p>
      </div>
    </div>

    <div class="flex gap-2 flex-wrap">
      <button
        v-for="t in tabs"
        :key="t"
        :class="tab === t ? 'bg-white/20 border-indigo-500' : 'bg-white/5 border-transparent'"
        class="px-4 py-2 rounded-xl border text-sm font-medium transition"
        @click="tab = t"
      >
        {{ t }}
      </button>
    </div>

    <div
      v-if="errorMessage"
      class="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-100"
    >
      {{ errorMessage }}
    </div>

    <div v-if="tab === 'Summary'" class="space-y-6">
      <div class="glass-card rounded-2xl p-5">
        <h3 class="font-semibold mb-3">Company Performance Summary</h3>
        <div class="flex gap-3 flex-wrap mb-4">
          <input
            v-model="summaryForm.start_date"
            type="date"
            class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
          <input
            v-model="summaryForm.end_date"
            type="date"
            class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
          <select
            v-model="summaryForm.period"
            class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
          >
            <option value="daily" class="bg-gray-900">Daily</option>
            <option value="weekly" class="bg-gray-900">Weekly</option>
            <option value="monthly" class="bg-gray-900">Monthly</option>
            <option value="quarterly" class="bg-gray-900">Quarterly</option>
            <option value="yearly" class="bg-gray-900">Yearly</option>
          </select>
          <button
            class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition disabled:opacity-60"
            :disabled="summaryLoading"
            @click="loadSummary"
          >
            {{ summaryLoading ? 'Loading...' : 'Load' }}
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3">
          <div class="rounded-xl border border-white/10 bg-white/5 p-4">
            <p class="text-xs uppercase tracking-wide opacity-50">Evaluations</p>
            <p class="mt-1 text-2xl font-semibold">
              {{ summaryData?.total_employees_evaluated ?? 0 }}
            </p>
          </div>
          <div class="rounded-xl border border-white/10 bg-white/5 p-4">
            <p class="text-xs uppercase tracking-wide opacity-50">Overall Avg</p>
            <p class="mt-1 text-2xl font-semibold text-indigo-200">
              {{ formatScore(summaryData?.average_overall_score) }}
            </p>
          </div>
          <div class="rounded-xl border border-white/10 bg-white/5 p-4">
            <p class="text-xs uppercase tracking-wide opacity-50">Attendance</p>
            <p class="mt-1 text-2xl font-semibold text-emerald-200">
              {{ formatScore(summaryData?.average_attendance_score) }}
            </p>
          </div>
          <div class="rounded-xl border border-white/10 bg-white/5 p-4">
            <p class="text-xs uppercase tracking-wide opacity-50">Punctuality</p>
            <p class="mt-1 text-2xl font-semibold text-sky-200">
              {{ formatScore(summaryData?.average_punctuality_score) }}
            </p>
          </div>
          <div class="rounded-xl border border-white/10 bg-white/5 p-4">
            <p class="text-xs uppercase tracking-wide opacity-50">Overtime</p>
            <p class="mt-1 text-2xl font-semibold text-amber-200">
              {{ formatScore(summaryData?.average_overtime_score) }}
            </p>
          </div>
        </div>
      </div>

      <div class="glass-card rounded-2xl p-5">
        <h3 class="font-semibold mb-3">KPI Categories</h3>
        <div v-if="kpiCategories.length" class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div
            v-for="cat in kpiCategories"
            :key="cat"
            class="rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <p class="text-sm font-semibold capitalize">{{ cat.replace('_', ' ') }}</p>
            <p class="mt-1 text-xs opacity-60">{{ kpiDescriptions[cat] ?? '-' }}</p>
          </div>
        </div>
        <p v-else class="text-sm opacity-40">No KPI categories found.</p>
      </div>
    </div>

    <div v-if="tab === 'Top Performers'" class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-4">#</th>
              <th class="text-left p-4">Employee</th>
              <th class="text-left p-4">Department</th>
              <th class="text-left p-4">Score</th>
              <th class="text-left p-4">Rating</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(emp, i) in topPerformers"
              :key="emp.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-4 font-bold text-yellow-400">{{ emp.rank || i + 1 }}</td>
              <td class="p-4 font-medium">{{ emp.name || `User #${emp.user_id}` }}</td>
              <td class="p-4">{{ emp.department || '-' }}</td>
              <td class="p-4 font-bold text-green-400">{{ formatScore(emp.score) }}</td>
              <td class="p-4">{{ emp.rating }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!topPerformers.length" class="text-center text-sm opacity-40 py-8">No data.</p>
    </div>

    <div v-if="tab === 'Needs Improvement'" class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-4">Employee</th>
              <th class="text-left p-4">Department</th>
              <th class="text-left p-4">Score</th>
              <th class="text-left p-4">Attendance</th>
              <th class="text-left p-4">Punctuality</th>
              <th class="text-left p-4">Overtime</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="emp in needsImprovement"
              :key="emp.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-4 font-medium">{{ emp.name || `User #${emp.user_id}` }}</td>
              <td class="p-4">{{ emp.department || '-' }}</td>
              <td class="p-4 font-bold text-red-400">{{ formatScore(emp.score) }}</td>
              <td class="p-4">{{ formatScore(emp.attendance_score) }}</td>
              <td class="p-4">{{ formatScore(emp.punctuality_score) }}</td>
              <td class="p-4">{{ formatScore(emp.overtime_score) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!needsImprovement.length" class="text-center text-sm opacity-40 py-8">No data.</p>
    </div>

    <div v-if="tab === 'Evaluate'" class="glass-card rounded-2xl p-6">
      <h3 class="font-semibold mb-4">Create Evaluation</h3>
      <form class="space-y-3 max-w-md" @submit.prevent="submitEvaluation">
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Employee ID</label>
          <input
            v-model.number="evalForm.user_id"
            type="number"
            min="1"
            required
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium mb-1 opacity-60">Start Date</label>
            <input
              v-model="evalForm.start_date"
              type="date"
              required
              class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
            />
          </div>
          <div>
            <label class="block text-xs font-medium mb-1 opacity-60">End Date</label>
            <input
              v-model="evalForm.end_date"
              type="date"
              required
              class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
            />
          </div>
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Evaluation Period</label>
          <select
            v-model="evalForm.evaluation_period"
            required
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
          >
            <option value="daily" class="bg-gray-900">Daily</option>
            <option value="weekly" class="bg-gray-900">Weekly</option>
            <option value="monthly" class="bg-gray-900">Monthly</option>
            <option value="quarterly" class="bg-gray-900">Quarterly</option>
            <option value="yearly" class="bg-gray-900">Yearly</option>
          </select>
        </div>
        <button
          type="submit"
          :disabled="evalLoading"
          class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition shadow-lg disabled:opacity-60"
        >
          {{ evalLoading ? 'Evaluating...' : 'Evaluate' }}
        </button>
      </form>
      <div v-if="evalResult" class="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
        <p class="font-semibold">Latest Evaluation</p>
        <div class="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs opacity-80">
          <p>
            <span class="opacity-60">Employee:</span>
            {{ evalResult.name || `User #${evalResult.user_id}` }}
          </p>
          <p><span class="opacity-60">Score:</span> {{ formatScore(evalResult.score) }}</p>
          <p><span class="opacity-60">Rating:</span> {{ evalResult.rating }}</p>
          <p><span class="opacity-60">Period:</span> {{ evalResult.period }}</p>
        </div>
      </div>
    </div>

    <div v-if="tab === 'Employee History'" class="glass-card rounded-2xl p-6">
      <h3 class="font-semibold mb-4">Employee Performance History</h3>
      <div class="flex gap-3 mb-4">
        <input
          v-model.number="historyUserId"
          type="number"
          min="1"
          placeholder="Employee ID"
          class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm placeholder-white/30"
        />
        <button
          class="px-6 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-500 transition disabled:opacity-60"
          :disabled="historyLoading"
          @click="loadHistory"
        >
          {{ historyLoading ? 'Loading...' : 'Lookup' }}
        </button>
      </div>
      <div v-if="historyRows.length" class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-4">Period</th>
              <th class="text-left p-4">Range</th>
              <th class="text-left p-4">Score</th>
              <th class="text-left p-4">Rating</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in historyRows" :key="row.id" class="border-b border-white/5">
              <td class="p-4">{{ row.period }}</td>
              <td class="p-4">{{ row.period_start_date }} - {{ row.period_end_date }}</td>
              <td class="p-4 font-semibold">{{ formatScore(row.score) }}</td>
              <td class="p-4">{{ row.rating }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else class="text-sm opacity-40">No history loaded.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import {
  performanceAPI,
  type PerformanceKpiResponse,
  type PerformanceListResponse,
  type PerformanceSummaryResponse,
} from '@/api/admin/performance.api'
import type {
  PerformanceEvaluationPayload,
  PerformanceKpiPayload,
  PerformancePeriod,
  PerformanceRow,
  PerformanceSummary,
  PerformanceSummaryParams,
} from '@/types/performance.types'

const tabs = ['Summary', 'Top Performers', 'Needs Improvement', 'Evaluate', 'Employee History']
const tab = ref('Summary')

const summaryForm = reactive<PerformanceSummaryParams>({
  start_date: '',
  end_date: '',
  period: 'monthly',
})

const evalForm = reactive<PerformanceEvaluationPayload>({
  user_id: 0,
  start_date: '',
  end_date: '',
  evaluation_period: 'monthly',
})

const summaryData = ref<PerformanceSummary | null>(null)
const kpiCategories = ref<string[]>([])
const kpiDescriptions = ref<Record<string, string>>({})
const topPerformers = ref<PerformanceRow[]>([])
const needsImprovement = ref<PerformanceRow[]>([])
const evalResult = ref<PerformanceRow | null>(null)
const historyRows = ref<PerformanceRow[]>([])
const historyUserId = ref<number | null>(null)

const errorMessage = ref('')
const summaryLoading = ref(false)
const evalLoading = ref(false)
const historyLoading = ref(false)

function setDefaultDateRange() {
  const now = new Date()
  const start = new Date(now.getFullYear(), now.getMonth(), 1)
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0)

  summaryForm.start_date = toDateInput(start)
  summaryForm.end_date = toDateInput(end)
  evalForm.start_date = summaryForm.start_date
  evalForm.end_date = summaryForm.end_date
}

function toDateInput(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function normalizeRows(payload: unknown): PerformanceRow[] {
  if (!Array.isArray(payload)) {
    return []
  }

  return payload
    .map((item) => normalizeRow(item))
    .filter((row): row is PerformanceRow => row !== null)
}

function normalizeRow(item: unknown): PerformanceRow | null {
  if (!item || typeof item !== 'object') {
    return null
  }

  const row = item as Record<string, unknown>
  const user =
    row.user && typeof row.user === 'object' ? (row.user as Record<string, unknown>) : null
  const department =
    user?.department && typeof user.department === 'object'
      ? (user.department as Record<string, unknown>)
      : null

  const id = Number(row.id)
  const userId = Number(row.user_id)

  if (!Number.isFinite(id) || !Number.isFinite(userId)) {
    return null
  }

  const overall = numberOrZero(row.score ?? row.overall_score)
  const period = normalizePeriod(row.period ?? row.evaluation_period)

  return {
    rank: Number(row.rank) || 0,
    id,
    user_id: userId,
    name: stringOrNull(row.name ?? row.user_name ?? user?.name),
    user_name: stringOrNull(row.user_name ?? row.name ?? user?.name),
    email: stringOrNull(row.email ?? user?.email),
    department: stringOrNull(row.department ?? department?.name),
    score: overall,
    overall_score: numberOrZero(row.overall_score ?? row.score),
    attendance_score: numberOrZero(row.attendance_score),
    punctuality_score: numberOrZero(row.punctuality_score),
    overtime_score: numberOrZero(row.overtime_score),
    rating: String(row.rating ?? computeRating(overall)),
    grade: String(row.grade ?? computeGrade(overall)),
    period,
    period_start_date: stringOrNull(row.period_start_date),
    period_end_date: stringOrNull(row.period_end_date),
    evaluated_at: stringOrNull(row.evaluated_at ?? row.created_at),
  }
}

function normalizePeriod(value: unknown): PerformancePeriod {
  const raw = String(value ?? 'monthly')
  if (
    raw === 'daily' ||
    raw === 'weekly' ||
    raw === 'monthly' ||
    raw === 'quarterly' ||
    raw === 'yearly'
  ) {
    return raw
  }

  return 'monthly'
}

function numberOrZero(value: unknown): number {
  const n = Number(value)
  return Number.isFinite(n) ? n : 0
}

function stringOrNull(value: unknown): string | null {
  return typeof value === 'string' && value.trim().length > 0 ? value : null
}

function parseApiError(error: unknown, fallback: string): string {
  if (error && typeof error === 'object') {
    const maybeResponse = (error as { response?: { data?: { message?: string } } }).response
    if (maybeResponse?.data?.message) {
      return maybeResponse.data.message
    }
  }
  return fallback
}

function formatScore(value: number | undefined): string {
  const n = Number(value ?? 0)
  return Number.isFinite(n) ? n.toFixed(2) : '0.00'
}

function computeRating(score: number): string {
  if (score >= 90) return 'Excellent'
  if (score >= 80) return 'Good'
  if (score >= 70) return 'Average'
  if (score >= 60) return 'Needs Improvement'
  return 'Poor'
}

function computeGrade(score: number): string {
  if (score >= 90) return 'A'
  if (score >= 80) return 'B'
  if (score >= 70) return 'C'
  if (score >= 60) return 'D'
  return 'F'
}

async function loadSummary() {
  if (!summaryForm.start_date || !summaryForm.end_date) {
    errorMessage.value = 'Please select start and end dates first.'
    return
  }

  summaryLoading.value = true
  errorMessage.value = ''

  try {
    const res = await performanceAPI.getSummary(summaryForm)
    const body = res.data as PerformanceSummaryResponse
    summaryData.value = body.data ?? body
  } catch (error) {
    errorMessage.value = parseApiError(error, 'Failed to load performance summary.')
  } finally {
    summaryLoading.value = false
  }
}

async function loadKpi() {
  errorMessage.value = ''

  try {
    const res = await performanceAPI.getKpiCategories()
    const body = res.data as PerformanceKpiResponse
    const payload: PerformanceKpiPayload = body.data ?? {
      categories: body.categories ?? [],
      descriptions: body.descriptions ?? {},
    }

    kpiCategories.value = Array.isArray(payload.categories) ? payload.categories : []
    kpiDescriptions.value = payload.descriptions ?? {}
  } catch (error) {
    errorMessage.value = parseApiError(error, 'Failed to load KPI categories.')
  }
}

async function loadTop() {
  errorMessage.value = ''

  try {
    const res = await performanceAPI.getTopPerformers({ period: summaryForm.period })
    const body = res.data as PerformanceListResponse
    topPerformers.value = normalizeRows(body.data ?? body.top_performers)
  } catch (error) {
    errorMessage.value = parseApiError(error, 'Failed to load top performers.')
  }
}

async function loadNeedsImprovement() {
  errorMessage.value = ''

  try {
    const res = await performanceAPI.getNeedsImprovement({ period: summaryForm.period })
    const body = res.data as PerformanceListResponse
    needsImprovement.value = normalizeRows(body.data ?? body.needs_improvement)
  } catch (error) {
    errorMessage.value = parseApiError(error, 'Failed to load needs improvement list.')
  }
}

async function submitEvaluation() {
  if (!evalForm.user_id) {
    errorMessage.value = 'Employee ID is required for evaluation.'
    return
  }

  evalLoading.value = true
  errorMessage.value = ''

  try {
    const res = await performanceAPI.evaluate(evalForm)
    const body = res.data as {
      data?: {
        id?: number
        user_id?: number
        overall_score?: number
        rating?: string
        evaluation_period?: PerformancePeriod
      }
      performance?: {
        id?: number
        user_id?: number
        overall_score?: number
        rating?: string
        evaluation_period?: PerformancePeriod
      }
    }
    const raw = body.data ?? body.performance
    const normalized = normalizeRow(raw)
    if (normalized) {
      evalResult.value = normalized
    }

    await Promise.all([loadSummary(), loadTop(), loadNeedsImprovement()])
  } catch (error) {
    errorMessage.value = parseApiError(error, 'Failed to evaluate employee performance.')
  } finally {
    evalLoading.value = false
  }
}

async function loadHistory() {
  if (!historyUserId.value) {
    errorMessage.value = 'Please enter an employee ID to load history.'
    return
  }

  historyLoading.value = true
  errorMessage.value = ''

  try {
    const res = await performanceAPI.getEmployeeHistory(historyUserId.value, {
      period: summaryForm.period,
    })
    const body = res.data as { data?: unknown }
    historyRows.value = normalizeRows(body.data)
  } catch (error) {
    errorMessage.value = parseApiError(error, 'Failed to load employee history.')
  } finally {
    historyLoading.value = false
  }
}

onMounted(async () => {
  setDefaultDateRange()
  await Promise.all([loadSummary(), loadKpi(), loadTop(), loadNeedsImprovement()])
})
</script>
