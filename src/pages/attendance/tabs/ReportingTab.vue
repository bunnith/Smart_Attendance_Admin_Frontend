<template>
  <div class="space-y-6">
    <!-- Filter Form -->
    <div class="glass-card rounded-2xl p-5">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">From Date</label>
          <input
            v-model="filters.from"
            type="date"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">To Date</label>
          <input
            v-model="filters.to"
            type="date"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Department</label>
          <input
            v-model="filters.department"
            type="text"
            placeholder="All departments..."
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm placeholder:opacity-40"
          />
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Employee</label>
          <input
            v-model="filters.employee"
            type="text"
            placeholder="Search employee..."
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm placeholder:opacity-40"
          />
        </div>
      </div>

      <!-- Actions -->
      <div class="flex flex-wrap gap-2 justify-end mt-4">
        <button
          @click="generateReport"
          :disabled="loading"
          class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium shadow-lg hover:shadow-indigo-600/30 transition-all disabled:opacity-60"
        >
          {{ loading ? 'Loading...' : 'Generate Report' }}
        </button>
        <button
          @click="exportCSV"
          :disabled="exporting || !reportData.length"
          class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition disabled:opacity-60"
        >
          {{ exporting ? 'Exporting…' : 'Export CSV' }}
        </button>
        <button
          @click="printReport"
          :disabled="!reportData.length"
          class="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white/80 text-sm font-medium transition disabled:opacity-60"
        >
          Print
        </button>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="(stat, i) in summaryStats"
        :key="i"
        class="glass-card rounded-2xl p-4 text-center"
      >
        <p class="text-xs opacity-50 uppercase tracking-wider mb-1">{{ stat.label }}</p>
        <p class="text-2xl font-bold">{{ stat.value }}</p>
      </div>
    </div>

    <!-- Report Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-4">Employee</th>
              <th class="text-left p-4">Department</th>
              <th class="text-left p-4">Days Present</th>
              <th class="text-left p-4">Days Absent</th>
              <th class="text-left p-4">Late Count</th>
              <th class="text-left p-4">Avg Work Hours</th>
              <th class="text-left p-4">Overtime Hours</th>
              <th class="text-left p-4">Leaves Taken</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in reportData"
              :key="row.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-4 font-medium">{{ row.name }}</td>
              <td class="p-4 opacity-70">{{ row.department ?? '—' }}</td>
              <td class="p-4">
                <span class="text-green-400">{{ row.present }}</span>
              </td>
              <td class="p-4">
                <span class="text-red-400">{{ row.absent }}</span>
              </td>
              <td class="p-4">
                <span class="text-yellow-400">{{ row.late }}</span>
              </td>
              <td class="p-4">{{ row.avgHours }}h</td>
              <td class="p-4">{{ row.overtime }}h</td>
              <td class="p-4">{{ row.leaves }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!reportData.length" class="text-center text-sm opacity-40 py-8">
        {{ loading ? 'Loading...' : 'Generate a report to see data here.' }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import reportAPI from '@/api/admin/reports.api'

const loading = ref(false)
const exporting = ref(false)

const filters = reactive({
  from: '',
  to: '',
  department: '',
  employee: '',
})

const summaryStats = ref([
  { label: 'Total Present', value: '–' },
  { label: 'Total Absent', value: '–' },
  { label: 'Total Late', value: '–' },
  { label: 'Avg Hours', value: '–' },
])

const reportData = ref<any[]>([])

//  Generate Report
// Backend: GET /admin/attendance/report
// Validates: start_date, end_date (both nullable)
// Returns: { start_date, end_date, summary: { total_records, present, late, manual }, data: [...] }
async function generateReport() {
  loading.value = true
  reportData.value = []
  try {
    const res = await reportAPI.attendanceReport({
      start_date: filters.from || undefined,
      end_date: filters.to || undefined,
    })

    const data = res.data

    // Populate the per-employee table
    if (Array.isArray(data?.data)) {
      reportData.value = data.data.map((r: any) => ({
        id: r.id ?? r.user_id,
        name: r.name ?? r.employee_name,
        department: r.department ?? null,
        present: r.present_days ?? r.present ?? 0,
        absent: r.absent_days ?? r.absent ?? 0,
        late: r.late_count ?? r.late ?? 0,
        avgHours: r.avg_hours ?? r.avgHours ?? 0,
        overtime: r.overtime_hours ?? r.overtime ?? 0,
        leaves: r.leaves_taken ?? r.leaves ?? 0,
      }))
    }

    // Populate summary cards from res.data.summary
    const s = data?.summary
    if (s) {
      const totalAbsent = reportData.value.reduce((acc: number, r: any) => acc + (r.absent ?? 0), 0)
      const totalAvgHrs = reportData.value.length
        ? (
            reportData.value.reduce((acc: number, r: any) => acc + (r.avgHours ?? 0), 0) /
            reportData.value.length
          ).toFixed(1)
        : '0'

      summaryStats.value = [
        { label: 'Total Present', value: String(s.present ?? 0) },
        { label: 'Total Absent', value: String(totalAbsent) },
        { label: 'Total Late', value: String(s.late ?? 0) },
        { label: 'Avg Hours', value: totalAvgHrs + 'h' },
      ]
    }
  } catch {
    /* handled by interceptor */
  } finally {
    loading.value = false
  }
}

// Export CSV
// Backend exportAttendanceCSV requires from_date / to_date (not start_date / end_date)
async function exportCSV() {
  exporting.value = true
  try {
    const res = await reportAPI.exportAttendanceCSV({
      from_date: filters.from || new Date().toISOString().slice(0, 10),
      to_date: filters.to || new Date().toISOString().slice(0, 10),
    })
    const blob = new Blob([res.data], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `attendance-report-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  } catch {
    /* handled by interceptor */
  } finally {
    exporting.value = false
  }
}

// Print HTML
// Opens HTML export in new tab.
// Backend exportAttendanceHTML requires from_date / to_date.
function printReport() {
  reportAPI.printAttendance({
    from_date: filters.from || new Date().toISOString().slice(0, 10),
    to_date: filters.to || new Date().toISOString().slice(0, 10),
  })
}
</script>
