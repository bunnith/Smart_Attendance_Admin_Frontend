<template>
  <div class="p-6 space-y-6">
    <!-- Header with Time Filter -->
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl font-bold">Platform Reports</h1>
        <p class="text-sm opacity-40 mt-0.5">Analytics and insights for the entire platform</p>
      </div>
      <div class="flex items-center gap-2">
        <label class="text-sm opacity-60">Time Period:</label>
        <select
          v-model="selectedPeriod"
          class="bg-white/10 border border-white/10 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50"
          @change="fetchOverview"
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="all">All Time</option>
        </select>
      </div>
    </div>

    <!-- Error message -->
    <div
      v-if="error"
      class="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-400 text-sm"
    >
      {{ error }}
    </div>

    <!-- Stat cards -->
    <div class="grid grid-cols-2 lg:grid-cols-3 gap-4">
      <!-- <StatCard
        label="Total Companies"
        :value="overview?.totals.companies ?? 0"
        :loading="loading"
        icon-path="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
        icon-bg="bg-violet-500/20"
        icon-color="text-violet-400"
        :sub="`${overview?.totals.active_companies ?? 0} active`"
      /> -->
      <!-- <StatCard
        label="Total Employees"
        :value="overview?.totals.total_employees ?? 0"
        :loading="loading"
        icon-path="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
        icon-bg="bg-blue-500/20"
        icon-color="text-blue-400"
        :sub="`${overview?.totals.active_employees ?? 0} active`"
      /> -->
      <StatCard
        label="Check-ins Today"
        :value="overview?.totals.checkins_today ?? 0"
        :loading="loading"
        icon-path="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        icon-bg="bg-emerald-500/20"
        icon-color="text-emerald-400"
        :sub="`${overview?.totals.late_today ?? 0} late`"
      />
      <StatCard
        label="New Companies (Month)"
        :value="overview?.this_month.new_companies ?? 0"
        :loading="loading"
        icon-path="M12 4.5v15m7.5-7.5h-15"
        icon-bg="bg-cyan-500/20"
        icon-color="text-cyan-400"
      />
      <StatCard
        label="Attendance Records (Month)"
        :value="overview?.this_month.total_attendance_records ?? 0"
        :loading="loading"
        icon-path="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
        icon-bg="bg-amber-500/20"
        icon-color="text-amber-400"
      />
      <StatCard
        label="Leave Requests (Month)"
        :value="overview?.this_month.total_leave_requests ?? 0"
        :loading="loading"
        icon-path="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
        icon-bg="bg-rose-500/20"
        icon-color="text-rose-400"
      />
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Donut: Company Status -->
      <div class="glass-card rounded-2xl p-5">
        <h3 class="font-semibold mb-4">Companies by Status</h3>
        <div v-if="loading" class="h-52 flex items-center justify-center">
          <div
            class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
          ></div>
        </div>
        <apexchart
          v-else-if="statusChartData.series.some((v) => v > 0)"
          type="donut"
          height="220"
          :options="statusChartData.options"
          :series="statusChartData.series"
        />
        <p v-else class="h-52 flex items-center justify-center text-sm opacity-40">No data yet.</p>
      </div>

      <!-- Bar: Companies by Plan -->
      <div class="glass-card rounded-2xl p-5">
        <h3 class="font-semibold mb-4">Companies by Plan</h3>
        <div v-if="loading" class="h-52 flex items-center justify-center">
          <div
            class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
          ></div>
        </div>
        <apexchart
          v-else-if="overview?.by_plan"
          type="bar"
          height="220"
          :options="planChart.options"
          :series="planChart.series"
        />
        <p v-else class="h-52 flex items-center justify-center text-sm opacity-40">No data yet.</p>
      </div>
    </div>

    <!-- Status Breakdown Cards -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <div
        v-for="item in statusBreakdown"
        :key="item.label"
        class="glass-card rounded-xl p-4 flex items-center gap-3"
      >
        <div class="w-2.5 h-2.5 rounded-full shrink-0" :class="item.dot"></div>
        <div>
          <p class="text-xs opacity-40">{{ item.label }}</p>
          <p class="font-bold text-lg leading-none mt-0.5">{{ item.count }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useReports } from '@/composables/superadmin/useReports'
import StatCard from '@/components/superadmin/shared/StatCard.vue'

const { overview, loading, error, fetchOverview } = useReports()
const selectedPeriod = ref('month')

const chartTheme = {
  background: 'transparent',
  foreColor: 'rgba(255,255,255,0.5)',
}

const statusChartData = computed(() => ({
  series: [
    overview.value?.by_status?.active ?? 0,
    overview.value?.by_status?.trial ?? 0,
    overview.value?.by_status?.suspended ?? 0,
    overview.value?.by_status?.expired ?? 0,
  ],
  options: {
    chart: { ...chartTheme, type: 'donut', toolbar: { show: false } },
    labels: ['Active', 'Trial', 'Suspended', 'Expired'],
    colors: ['#34d399', '#60a5fa', '#fbbf24', '#f87171'],
    legend: { position: 'bottom', labels: { colors: 'rgba(255,255,255,0.5)' } },
    dataLabels: { enabled: false },
    stroke: { width: 0 },
    plotOptions: { pie: { donut: { size: '65%' } } },
    tooltip: { theme: 'dark' },
  },
}))

const planChart = computed(() => {
  const byPlan = overview.value?.by_plan ?? {}
  return {
    series: [
      { name: 'Companies', data: [byPlan.free ?? 0, byPlan.pro ?? 0, byPlan.enterprise ?? 0] },
    ],
    options: {
      chart: {
        background: 'transparent',
        foreColor: 'rgba(255,255,255,0.5)',
        type: 'bar',
        toolbar: { show: false },
      },
      colors: ['#8b5cf6', '#60a5fa', '#f59e0b'],
      plotOptions: { bar: { borderRadius: 6, distributed: true } },
      dataLabels: { enabled: true, style: { colors: ['#fff'] } },
      xaxis: {
        categories: ['Free', 'Pro', 'Enterprise'],
        labels: { style: { colors: 'rgba(255,255,255,0.4)' } },
      },
      yaxis: { labels: { style: { colors: 'rgba(255,255,255,0.4)' } } },
      grid: { borderColor: 'rgba(255,255,255,0.05)' },
      tooltip: { theme: 'dark' },
      legend: { show: false },
    },
  }
})

const statusBreakdown = computed(() => [
  { label: 'Active', count: overview.value?.by_status?.active ?? 0, dot: 'bg-emerald-400' },
  { label: 'Trial', count: overview.value?.by_status?.trial ?? 0, dot: 'bg-blue-400' },
  { label: 'Suspended', count: overview.value?.by_status?.suspended ?? 0, dot: 'bg-amber-400' },
  { label: 'Expired', count: overview.value?.by_status?.expired ?? 0, dot: 'bg-red-400' },
])

onMounted(fetchOverview)
</script>
