<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl font-bold">Reports</h1>
        <p class="text-sm opacity-50 mt-1">
          Generate and export attendance and performance reports
        </p>
      </div>
    </div>

    <!-- Report Types -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Attendance Report -->
      <div class="glass-card rounded-2xl p-6">
        <div class="flex items-center gap-3 mb-4">
          <div
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center"
          >
            <svg
              class="w-5 h-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z"
              />
            </svg>
          </div>
          <h2 class="text-lg font-semibold">Attendance Report</h2>
        </div>
        <div class="space-y-3 mb-4">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">From</label
              ><input
                type="date"
                v-model="attendanceFilters.start_date"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">To</label
              ><input
                type="date"
                v-model="attendanceFilters.end_date"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
          </div>
        </div>
        <div class="flex gap-2">
          <button
            @click="generateAttendance"
            class="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition"
          >
            Generate
          </button>
          <button
            @click="exportAttCSV"
            class="px-4 py-2.5 rounded-xl bg-green-600 text-white text-sm font-medium hover:bg-green-500 transition"
          >
            CSV
          </button>
          <button
            @click="exportAttHTML"
            class="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition"
          >
            HTML
          </button>
        </div>
      </div>

      <!-- Performance Report -->
      <div class="glass-card rounded-2xl p-6">
        <div class="flex items-center gap-3 mb-4">
          <div
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center"
          >
            <svg
              class="w-5 h-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
              />
            </svg>
          </div>
          <h2 class="text-lg font-semibold">Performance Report</h2>
        </div>
        <div class="space-y-3 mb-4">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">From</label
              ><input
                type="date"
                v-model="performanceFilters.start_date"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">To</label
              ><input
                type="date"
                v-model="performanceFilters.end_date"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
          </div>
        </div>
        <div class="flex gap-2">
          <button
            @click="generatePerformance"
            class="flex-1 px-4 py-2.5 rounded-xl bg-purple-600 text-white text-sm font-medium hover:bg-purple-500 transition"
          >
            Generate
          </button>
          <button
            @click="exportPerfCSV"
            class="px-4 py-2.5 rounded-xl bg-green-600 text-white text-sm font-medium hover:bg-green-500 transition"
          >
            CSV
          </button>
          <button
            @click="exportPerfHTML"
            class="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition"
          >
            HTML
          </button>
        </div>
      </div>
    </div>

    <!-- Report Results -->
    <div v-if="reportData.length" class="glass-card rounded-2xl overflow-hidden">
      <div class="p-5 border-b border-white/10">
        <h3 class="font-semibold">Report Results</h3>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th v-for="col in reportColumns" :key="col" class="text-left p-4">{{ col }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(row, i) in reportData"
              :key="i"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td v-for="col in reportColumns" :key="col" class="p-4">{{ row[col] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Employee Summary -->
    <div class="glass-card rounded-2xl p-6">
      <h3 class="font-semibold mb-4">Employee Summary Lookup</h3>
      <div class="flex gap-3">
        <input
          type="number"
          v-model.number="employeeId"
          placeholder="Employee ID"
          min="1"
          class="flex-1 max-w-[200px] px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm placeholder-white/30"
        />
        <button
          @click="getEmployeeSummary"
          class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-sm font-medium hover:shadow-teal-600/30 transition shadow-lg"
        >
          Lookup
        </button>
      </div>
      <div v-if="employeeSummary" class="mt-4 p-4 rounded-xl bg-white/5 text-sm">
        <pre class="whitespace-pre-wrap opacity-70">{{
          JSON.stringify(employeeSummary, null, 2)
        }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { reportAPI } from '@/api/admin/reports.api'
import { attendanceAPI } from '@/api/admin/attendance.api'

const attendanceFilters = reactive({ start_date: '', end_date: '' })
const performanceFilters = reactive({ start_date: '', end_date: '' })
const reportData = ref<any[]>([])
const reportColumns = ref<string[]>([])
const employeeId = ref<number | null>(null)
const employeeSummary = ref<any>(null)

function downloadBlob(data: any, filename: string, type: string) {
  const blob = new Blob([data], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

async function generateAttendance() {
  try {
    const res = await attendanceAPI.getReport(attendanceFilters)
    const data = res.data?.data || res.data || []
    reportData.value = Array.isArray(data) ? data : []
    reportColumns.value = reportData.value.length ? Object.keys(reportData.value[0]) : []
  } catch {
    /* handled */
  }
}

async function generatePerformance() {
  // Performance reports only support export (CSV/HTML), no inline data endpoint
  alert('Use CSV or HTML export buttons to download performance reports.')
}

async function exportAttCSV() {
  try {
    const res = await reportAPI.exportAttendanceCSV(attendanceFilters)
    downloadBlob(res.data, `attendance-${Date.now()}.csv`, 'text/csv')
  } catch {
    /* handled */
  }
}
async function exportAttHTML() {
  try {
    const res = await reportAPI.exportAttendanceHTML(attendanceFilters)
    downloadBlob(res.data, `attendance-${Date.now()}.html`, 'text/html')
  } catch {
    /* handled */
  }
}
async function exportPerfCSV() {
  try {
    const res = await reportAPI.exportPerformanceCSV(performanceFilters)
    downloadBlob(res.data, `performance-${Date.now()}.csv`, 'text/csv')
  } catch {
    /* handled */
  }
}
async function exportPerfHTML() {
  try {
    const res = await reportAPI.exportPerformanceHTML(performanceFilters)
    downloadBlob(res.data, `performance-${Date.now()}.html`, 'text/html')
  } catch {
    /* handled */
  }
}

async function getEmployeeSummary() {
  if (!employeeId.value) return
  try {
    const res = await attendanceAPI.getEmployeeSummary(employeeId.value, {})
    employeeSummary.value = res.data?.data || res.data
  } catch {
    /* handled */
  }
}
</script>
