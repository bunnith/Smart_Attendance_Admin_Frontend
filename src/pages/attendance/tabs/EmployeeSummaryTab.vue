<template>
  <div class="space-y-4">
    <!-- Lookup Form -->
    <div class="glass-card rounded-2xl p-5">
      <div class="flex flex-wrap gap-3 items-end">
        <!-- Employee dropdown -->
        <div class="flex-1 min-w-[200px]">
          <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
            >Employee</label
          >
          <div class="relative">
            <select
              v-model="selectedEmployeeId"
              class="w-full px-3 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm appearance-none pr-8 focus:border-white/40 transition"
            >
              <option value="" class="bg-gray-900">Select Employee</option>
              <option v-for="e in employees" :key="e.id" :value="e.id" class="bg-gray-900">
                {{ e.name }} — {{ e.department?.name ?? 'No dept' }}
              </option>
            </select>
            <svg
              class="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-40 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2.5"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
        </div>

        <!-- Month picker -->
        <div>
          <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
            >Month</label
          >
          <input
            v-model="selectedMonth"
            type="month"
            class="px-3 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm focus:border-white/40 transition"
          />
        </div>

        <!-- Lookup button -->
        <button
          @click="loadSummary"
          :disabled="!selectedEmployeeId || loading"
          class="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white text-sm font-medium transition shadow-lg shadow-teal-600/20"
        >
          <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <svg
            v-else
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
          Lookup
        </button>
      </div>
    </div>

    <!-- Results -->
    <template v-if="summary">
      <!-- Employee Info + Stats -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div class="glass-card rounded-2xl p-4 col-span-2 sm:col-span-1">
          <p class="text-xs opacity-50 uppercase tracking-wider mb-2">Employee</p>
          <p class="font-semibold leading-tight">{{ summary.employee.name }}</p>
          <p class="text-xs opacity-50 mt-0.5">{{ summary.employee.department ?? '—' }}</p>
          <p class="text-xs opacity-40 mt-1">{{ summary.month }}</p>
        </div>
        <div class="glass-card rounded-2xl p-4">
          <p class="text-xs opacity-50 uppercase tracking-wider mb-1">Working Days</p>
          <p class="text-2xl font-bold">{{ summary.working_days }}</p>
        </div>
        <div class="glass-card rounded-2xl p-4">
          <p class="text-xs opacity-50 uppercase tracking-wider mb-1">Present</p>
          <p class="text-2xl font-bold text-emerald-400">{{ summary.present_days }}</p>
        </div>
        <div class="glass-card rounded-2xl p-4">
          <p class="text-xs opacity-50 uppercase tracking-wider mb-1">Late</p>
          <p class="text-2xl font-bold text-amber-400">{{ summary.late_days }}</p>
        </div>
        <div class="glass-card rounded-2xl p-4">
          <p class="text-xs opacity-50 uppercase tracking-wider mb-1">Absent</p>
          <p class="text-2xl font-bold text-red-400">{{ summary.absent_days }}</p>
        </div>
      </div>

      <!-- Daily Records Table -->
      <div class="glass-card rounded-2xl overflow-hidden">
        <div
          class="px-4 py-3 border-b border-white/8 text-xs font-semibold uppercase tracking-wider opacity-50"
        >
          Daily Records — {{ summary.month }}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-white/10 text-[11px] uppercase tracking-wider opacity-50">
                <th class="text-left px-4 py-3">#</th>
                <th class="text-left px-4 py-3">Date</th>
                <th class="text-left px-4 py-3">Check In</th>
                <th class="text-left px-4 py-3">Check Out</th>
                <th class="text-left px-4 py-3">Hours</th>
                <th class="text-left px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="!summary.records.length">
                <td colspan="6" class="text-center py-10 text-sm opacity-40">
                  No records for this month.
                </td>
              </tr>
              <tr
                v-else
                v-for="(rec, i) in summary.records"
                :key="rec.date"
                class="border-b border-white/5 hover:bg-white/5 transition"
              >
                <td class="px-4 py-3 opacity-40 text-xs">{{ i + 1 }}</td>
                <td class="px-4 py-3 font-mono text-xs">{{ rec.date }}</td>
                <td class="px-4 py-3 font-mono text-xs">{{ rec.check_in_time ?? '—' }}</td>
                <td class="px-4 py-3 font-mono text-xs">{{ rec.check_out_time ?? '—' }}</td>
                <td class="px-4 py-3 opacity-60 text-xs">{{ rec.hours_worked ?? '—' }}</td>
                <td class="px-4 py-3">
                  <span
                    class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wide"
                    :class="{
                      'bg-emerald-500/20 text-emerald-400': rec.status === 'present',
                      'bg-amber-500/20 text-amber-400': rec.status === 'late',
                      'bg-red-500/20 text-red-400': rec.status === 'absent',
                    }"
                    >{{ rec.status }}</span
                  >
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>

    <!-- Empty state before lookup -->
    <div v-else-if="!loading" class="glass-card rounded-2xl py-14 text-center">
      <svg
        class="w-10 h-10 mx-auto mb-3 opacity-20"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
        />
      </svg>
      <p class="text-sm opacity-40">Select an employee and month, then click Lookup</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { attendanceAPI } from '@/api/admin/attendance.api'
import type { Employee } from '@/api/admin/employees.api'
import { getCachedEmployees } from '@/composables/useCachedAdminOptions'

const employees = ref<Employee[]>([])
const selectedEmployeeId = ref<number | ''>('')
const selectedMonth = ref(new Date().toISOString().slice(0, 7)) // YYYY-MM
const loading = ref(false)
const summary = ref<any>(null)

onMounted(async () => {
  try {
    employees.value = await getCachedEmployees()
  } catch {
    employees.value = []
  }
})

async function loadSummary() {
  if (!selectedEmployeeId.value) return
  loading.value = true
  summary.value = null
  try {
    // const res = await attendanceAPI.getEmployeeSummary(Number(selectedEmployeeId.value), {
    //   month: selectedMonth.value,
    // })
    // If backend expects from_date/to_date, compute them:
    const [year, month] = selectedMonth.value.split('-')
    const fromDate = `${year}-${month}-01`
    const lastDay = new Date(Number(year), Number(month), 0).getDate()
    const toDate = `${year}-${month}-${String(lastDay).padStart(2, '0')}`
    const res = await attendanceAPI.getEmployeeSummary(Number(selectedEmployeeId.value), {
      from_date: fromDate,
      to_date: toDate,
    })
    summary.value = res.data?.data ?? res.data
  } catch {
    summary.value = null
  } finally {
    loading.value = false
  }
}
</script>
