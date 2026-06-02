<template>
  <div class="p-6 space-y-6">
    <div>
      <h1 class="text-2xl font-bold">Attendance Report</h1>
      <p class="text-sm opacity-40 mt-0.5">Platform-wide attendance grouped by day</p>
    </div>

    <!-- Filters -->
    <div class="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-3">
      <input
        v-model="params.start_date"
        @change="fetch"
        type="date"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      />
      <input
        v-model="params.end_date"
        @change="fetch"
        type="date"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      />
      <input
        v-model.number="params.company_id"
        @change="fetch"
        type="number"
        placeholder="Filter by Company ID…"
        class="flex-1 min-w-[180px] bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition placeholder:opacity-30"
      />
    </div>

    <!-- Totals -->
    <div class="grid grid-cols-3 gap-4">
      <StatCard
        label="Total Records"
        :value="report?.totals.total_records ?? 0"
        :loading="loading"
        icon-path="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
        icon-bg="bg-violet-500/20"
        icon-color="text-violet-400"
      />
      <StatCard
        label="Total Present"
        :value="report?.totals.total_present ?? 0"
        :loading="loading"
        icon-path="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        icon-bg="bg-emerald-500/20"
        icon-color="text-emerald-400"
      />
      <StatCard
        label="Total Late"
        :value="report?.totals.total_late ?? 0"
        :loading="loading"
        icon-path="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        icon-bg="bg-amber-500/20"
        icon-color="text-amber-400"
      />
    </div>

    <!-- Line Chart -->
    <div class="glass-card rounded-2xl p-5">
      <h3 class="font-semibold mb-4">Daily Attendance Trend</h3>
      <div v-if="loading" class="h-64 flex items-center justify-center">
        <div
          class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
        ></div>
      </div>
      <apexchart
        v-else
        type="line"
        height="260"
        :options="lineChart.options"
        :series="lineChart.series"
      />
    </div>

    <!-- Day Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10">
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Date
              </th>
              <th
                class="text-right px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Total
              </th>
              <th
                class="text-right px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Present
              </th>
              <th
                class="text-right px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Late
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            <tr v-if="loading">
              <td colspan="4" class="px-4 py-8 text-center opacity-40 text-sm">
                <div class="flex items-center justify-center gap-2">
                  <div
                    class="w-4 h-4 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
                  ></div>
                  Loading…
                </div>
              </td>
            </tr>
            <tr v-else-if="!report?.by_day.length">
              <td colspan="4" class="px-4 py-8 text-center opacity-40 text-sm">
                No data for this period.
              </td>
            </tr>
            <tr
              v-else
              v-for="day in report.by_day"
              :key="day.date"
              class="hover:bg-white/[0.03] transition"
            >
              <td class="px-4 py-2.5 font-medium">{{ day.date }}</td>
              <td class="px-4 py-2.5 text-right opacity-60">{{ day.total }}</td>
              <td class="px-4 py-2.5 text-right text-emerald-400">{{ day.present }}</td>
              <td class="px-4 py-2.5 text-right text-amber-400">{{ day.late }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { reportsAPI } from '@/api/superadmin/reports.api'
import type { AttendanceReport } from '@/api/superadmin/reports.api'
import StatCard from '@/components/superadmin/shared/StatCard.vue'

const report = ref<AttendanceReport | null>(null)
const loading = ref(false)
const params = reactive({
  start_date: '',
  end_date: '',
  company_id: undefined as number | undefined,
})

async function fetch() {
  loading.value = true
  try {
    const p: Record<string, unknown> = {}
    if (params.start_date) p.start_date = params.start_date
    if (params.end_date) p.end_date = params.end_date
    if (params.company_id) p.company_id = params.company_id
    const res = await reportsAPI.attendance(p as any)
    report.value = res.data
  } finally {
    loading.value = false
  }
}

const lineChart = computed(() => {
  const days = report.value?.by_day ?? []
  return {
    series: [
      { name: 'Total', data: days.map((d) => d.total) },
      { name: 'Present', data: days.map((d) => d.present) },
      { name: 'Late', data: days.map((d) => d.late) },
    ],
    options: {
      chart: {
        background: 'transparent',
        foreColor: 'rgba(255,255,255,0.5)',
        type: 'line',
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      colors: ['#8b5cf6', '#34d399', '#fbbf24'],
      stroke: { curve: 'smooth', width: 2.5 },
      xaxis: {
        categories: days.map((d) => d.date),
        labels: {
          style: { colors: 'rgba(255,255,255,0.4)' },
          rotate: -45,
          rotateAlways: days.length > 14,
        },
      },
      yaxis: { labels: { style: { colors: 'rgba(255,255,255,0.4)' } } },
      grid: { borderColor: 'rgba(255,255,255,0.05)' },
      legend: { labels: { colors: 'rgba(255,255,255,0.5)' } },
      tooltip: { theme: 'dark' },
      markers: { size: days.length <= 10 ? 4 : 0 },
    },
  }
})

onMounted(fetch)
</script>
