<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl font-bold">Performance</h1>
        <p class="text-sm opacity-50 mt-1">Evaluate, track and compare employee performance</p>
      </div>
    </div>

    <!-- Tabs -->
    <div class="flex gap-2 flex-wrap">
      <button
        v-for="t in tabs"
        :key="t"
        @click="tab = t"
        :class="tab === t ? 'bg-white/20 border-indigo-500' : 'bg-white/5 border-transparent'"
        class="px-4 py-2 rounded-xl border text-sm font-medium transition"
      >
        {{ t }}
      </button>
    </div>

    <!-- Summary Tab -->
    <div v-if="tab === 'Summary'" class="space-y-6">
      <div class="glass-card rounded-2xl p-5">
        <h3 class="font-semibold mb-3">Company Performance Summary</h3>
        <div class="flex gap-3 flex-wrap mb-4">
          <input
            type="date"
            v-model="summaryForm.start_date"
            class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
          <input
            type="date"
            v-model="summaryForm.end_date"
            class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
          <select
            v-model="summaryForm.period"
            class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
          >
            <option value="weekly" class="bg-gray-900">Weekly</option>
            <option value="monthly" class="bg-gray-900">Monthly</option>
            <option value="quarterly" class="bg-gray-900">Quarterly</option>
          </select>
          <button
            @click="loadSummary"
            class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition"
          >
            Load
          </button>
        </div>
        <div v-if="summaryData" class="p-4 rounded-xl bg-white/5 text-sm">
          <pre class="whitespace-pre-wrap opacity-70">{{
            JSON.stringify(summaryData, null, 2)
          }}</pre>
        </div>
      </div>

      <!-- KPI Categories -->
      <div class="glass-card rounded-2xl p-5">
        <h3 class="font-semibold mb-3">KPI Categories</h3>
        <div
          v-if="kpiCategories.length"
          class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
        >
          <div
            v-for="cat in kpiCategories"
            :key="cat"
            class="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-center"
          >
            {{ cat }}
          </div>
        </div>
        <p v-else class="text-sm opacity-40">No KPI categories found.</p>
      </div>
    </div>

    <!-- Top Performers Tab -->
    <div v-if="tab === 'Top Performers'" class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-4">#</th>
              <th class="text-left p-4">Employee</th>
              <th class="text-left p-4">Score</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(emp, i) in topPerformers"
              :key="i"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-4 font-bold text-yellow-400">{{ i + 1 }}</td>
              <td class="p-4 font-medium">
                {{ emp.name || emp.user?.name || `User #${emp.user_id}` }}
              </td>
              <td class="p-4 font-bold text-green-400">
                {{ emp.score ?? emp.average_score ?? '—' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!topPerformers.length" class="text-center text-sm opacity-40 py-8">No data.</p>
    </div>

    <!-- Needs Improvement Tab -->
    <div v-if="tab === 'Needs Improvement'" class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-4">Employee</th>
              <th class="text-left p-4">Score</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="emp in needsImprovement"
              :key="emp.user_id || emp.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-4 font-medium">
                {{ emp.name || emp.user?.name || `User #${emp.user_id}` }}
              </td>
              <td class="p-4 font-bold text-red-400">
                {{ emp.score ?? emp.average_score ?? '—' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!needsImprovement.length" class="text-center text-sm opacity-40 py-8">No data.</p>
    </div>

    <!-- Evaluate Tab -->
    <div v-if="tab === 'Evaluate'" class="glass-card rounded-2xl p-6">
      <h3 class="font-semibold mb-4">Create Evaluation</h3>
      <form @submit.prevent="submitEvaluation" class="space-y-3 max-w-md">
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
            <option value="weekly" class="bg-gray-900">Weekly</option>
            <option value="monthly" class="bg-gray-900">Monthly</option>
            <option value="quarterly" class="bg-gray-900">Quarterly</option>
          </select>
        </div>
        <button
          type="submit"
          class="px-6 py-2.5 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-500 transition shadow-lg"
        >
          Evaluate
        </button>
      </form>
      <div v-if="evalResult" class="mt-4 p-4 rounded-xl bg-white/5 text-sm">
        <pre class="whitespace-pre-wrap opacity-70">{{ JSON.stringify(evalResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- Employee History Tab -->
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
          @click="loadHistory"
          class="px-6 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-500 transition"
        >
          Lookup
        </button>
      </div>
      <div v-if="historyData" class="p-4 rounded-xl bg-white/5 text-sm">
        <pre class="whitespace-pre-wrap opacity-70">{{ JSON.stringify(historyData, null, 2) }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { performanceAPI } from '@/api/admin/performance.api'

const tabs = ['Summary', 'Top Performers', 'Needs Improvement', 'Evaluate', 'Employee History']
const tab = ref('Summary')

const summaryForm = reactive({ start_date: '', end_date: '', period: 'monthly' })
const summaryData = ref<any>(null)
const kpiCategories = ref<any[]>([])
const topPerformers = ref<any[]>([])
const needsImprovement = ref<any[]>([])
const evalForm = reactive({
  user_id: null as number | null,
  start_date: '',
  end_date: '',
  evaluation_period: 'monthly',
})
const evalResult = ref<any>(null)
const historyUserId = ref<number | null>(null)
const historyData = ref<any>(null)

async function loadSummary() {
  if (!summaryForm.start_date || !summaryForm.end_date) return
  try {
    const res = await performanceAPI.getSummary(summaryForm)
    summaryData.value = res.data?.data || res.data
  } catch {
    /* handled */
  }
}

async function loadKpi() {
  try {
    const res = await performanceAPI.getKpiCategories()
    kpiCategories.value = res.data?.data || res.data || []
  } catch {
    /* handled */
  }
}

async function loadTop() {
  try {
    const res = await performanceAPI.getTopPerformers()
    topPerformers.value = res.data?.data || res.data || []
  } catch {
    /* handled */
  }
}

async function loadNeedsImprovement() {
  try {
    const res = await performanceAPI.getNeedsImprovement()
    needsImprovement.value = res.data?.data || res.data || []
  } catch {
    /* handled */
  }
}

async function submitEvaluation() {
  if (!evalForm.user_id) return
  try {
    const res = await performanceAPI.evaluate(evalForm as any)
    evalResult.value = res.data?.data || res.data
  } catch {
    /* handled */
  }
}

async function loadHistory() {
  if (!historyUserId.value) return
  try {
    const res = await performanceAPI.getEmployeeHistory(historyUserId.value)
    historyData.value = res.data?.data || res.data
  } catch {
    /* handled */
  }
}

onMounted(() => {
  loadKpi()
  loadTop()
  loadNeedsImprovement()
})
</script>
