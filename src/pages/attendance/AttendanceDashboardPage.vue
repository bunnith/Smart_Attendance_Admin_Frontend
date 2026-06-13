<template>
  <div class="space-y-6">
    <div class="flex items-start justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold">Attendance Dashboard</h1>
        <p class="text-sm opacity-50 mt-1">Today's attendance overview &amp; analytics</p>
      </div>
      <div
        class="flex items-center gap-1.5 text-xs font-medium"
        :class="isConnected ? 'text-emerald-400' : 'text-amber-400'"
      >
        <span
          class="w-2 h-2 rounded-full"
          :class="isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'"
        ></span>
        {{ isConnected ? 'Live' : 'Auto-refresh' }}
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card rounded-2xl p-5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
            <svg
              class="w-5 h-5 text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
              />
            </svg>
          </div>
          <div>
            <p class="text-xs opacity-50">Total Employees</p>
            <p class="text-2xl font-bold">{{ today.summary?.total ?? '-' }}</p>
          </div>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
            <svg
              class="w-5 h-5 text-green-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
          <div>
            <p class="text-xs opacity-50">Present</p>
            <p class="text-2xl font-bold text-green-400">{{ today.summary?.present ?? '-' }}</p>
          </div>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
            <svg
              class="w-5 h-5 text-yellow-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
          <div>
            <p class="text-xs opacity-50">Late</p>
            <p class="text-2xl font-bold text-yellow-400">{{ today.summary?.late ?? '-' }}</p>
          </div>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
            <svg
              class="w-5 h-5 text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
          <div>
            <p class="text-xs opacity-50">Absent</p>
            <p class="text-2xl font-bold text-red-400">{{ today.summary?.absent ?? '-' }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 space-y-6">
        <!-- Attendance Rate Chart -->
        <div class="glass-card rounded-2xl p-5">
          <div class="flex items-center justify-between mb-4">
            <h2 class="font-semibold">Attendance Rate</h2>
            <select
              v-model="insightPeriod"
              class="text-xs px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-inherit outline-none"
              @change="fetchInsights()"
            >
              <option value="daily" class="bg-gray-900">Daily</option>
              <option value="weekly" class="bg-gray-900">Weekly</option>
              <option value="monthly" class="bg-gray-900">Monthly</option>
            </select>
          </div>
          <div v-if="insights.attendance_by_day?.length" class="space-y-2">
            <div
              v-for="day in insights.attendance_by_day"
              :key="day.date"
              class="flex items-center gap-3"
            >
              <span class="text-xs opacity-50 w-20 shrink-0">{{ day.day || day.date }}</span>
              <div class="flex-1 bg-white/5 rounded-full h-6 overflow-hidden">
                <div
                  class="h-full bg-blue-500/60 rounded-full flex items-center justify-end pr-2 transition-all"
                  :style="{ width: (day.attendance_rate || 0) + '%' }"
                >
                  <span class="text-[10px] font-medium">{{ day.attendance_rate || 0 }}%</span>
                </div>
              </div>
              <span class="text-xs w-8 text-right">{{ day.present_count }}</span>
            </div>
          </div>
          <p v-else class="text-sm opacity-40 text-center py-8">No data available</p>
        </div>

        <!-- Department Breakdown -->
        <div class="glass-card rounded-2xl p-5">
          <h2 class="font-semibold mb-4">Department Breakdown</h2>
          <div v-if="insights.by_department?.length" class="space-y-3">
            <div v-for="dept in insights.by_department" :key="dept.department" class="space-y-1">
              <div class="flex items-center justify-between">
                <span class="text-sm font-medium">{{ dept.department }}</span>
                <span class="text-xs opacity-50">{{ dept.total_employees }} employees</span>
              </div>
              <div class="flex gap-3 text-xs">
                <span class="text-green-400">{{ dept.present_count }} present</span>
                <span class="text-yellow-400">{{ dept.late_count }} late</span>
                <span class="text-red-400">{{ dept.absent_count }} absent</span>
              </div>
              <div class="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                <div
                  class="h-full bg-green-500/60 rounded-full transition-all"
                  :style="{
                    width:
                      dept.total_employees > 0
                        ? (dept.present_count / dept.total_employees) * 100 + '%'
                        : '0%',
                  }"
                ></div>
              </div>
            </div>
          </div>
          <p v-else class="text-sm opacity-40 text-center py-4">No departments found</p>
        </div>
      </div>

      <div class="space-y-6">
        <!-- Top Punctual -->
        <div class="glass-card rounded-2xl p-5">
          <h2 class="font-semibold mb-3">Top Punctual</h2>
          <div v-if="insights.top_punctual?.length" class="space-y-2">
            <div
              v-for="(emp, i) in insights.top_punctual"
              :key="emp.user_id"
              class="flex items-center gap-3"
            >
              <span
                class="w-5 h-5 rounded-full bg-green-500/20 text-green-400 text-[10px] font-bold flex items-center justify-center"
                >{{ Number(i) + 1 }}</span
              >
              <span class="text-sm flex-1 truncate">{{ emp.name }}</span>
              <span class="text-xs text-green-400">{{ emp.on_time_rate }}%</span>
            </div>
          </div>
          <p v-else class="text-xs opacity-40 text-center py-2">No data</p>
        </div>

        <!-- Frequently Late -->
        <div class="glass-card rounded-2xl p-5">
          <h2 class="font-semibold mb-3">Frequently Late</h2>
          <div v-if="insights.frequent_late?.length" class="space-y-2">
            <div
              v-for="(emp, i) in insights.frequent_late"
              :key="emp.user_id"
              class="flex items-center gap-3"
            >
              <span
                class="w-5 h-5 rounded-full bg-red-500/20 text-red-400 text-[10px] font-bold flex items-center justify-center"
                >{{ Number(i) + 1 }}</span
              >
              <span class="text-sm flex-1 truncate">{{ emp.name }}</span>
              <span class="text-xs text-red-400">{{ emp.late_count }}x</span>
            </div>
          </div>
          <p v-else class="text-xs opacity-40 text-center py-2">No data</p>
        </div>

        <!-- Live Feed -->
        <div class="glass-card rounded-2xl p-5">
          <h2 class="font-semibold mb-3">Live Activity</h2>
          <div class="space-y-2 max-h-64 overflow-y-auto">
            <div v-for="(item, i) in feed" :key="i" class="flex items-start gap-2 text-xs">
              <span
                class="mt-0.5 w-2 h-2 rounded-full shrink-0"
                :class="item.type === 'check_in' ? 'bg-green-400' : 'bg-orange-400'"
              ></span>
              <div>
                <span class="font-medium">{{ item.name }}</span>
                <span class="opacity-50">
                  {{ item.label || item.type }} &middot; {{ item.time_ago }}</span
                >
              </div>
            </div>
          </div>
          <p v-if="!feed.length" class="text-xs opacity-40 text-center py-2">No recent activity</p>
        </div>
      </div>
    </div>

    <!-- Today's Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <div class="p-5 border-b border-white/10">
        <h2 class="font-semibold">Today's Attendance</h2>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-4">Employee</th>
              <th class="text-left p-4">Department</th>
              <th class="text-left p-4">Check In</th>
              <th class="text-left p-4">Check Out</th>
              <th class="text-left p-4">Method</th>
              <th class="text-left p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="emp in today.employees || []"
              :key="emp.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-4 font-medium">{{ emp.name }}</td>
              <td class="p-4 opacity-70">{{ emp.department }}</td>
              <td class="p-4 font-mono text-xs">{{ emp.check_in_time || '-' }}</td>
              <td class="p-4 font-mono text-xs">{{ emp.check_out_time || '-' }}</td>
              <td class="p-4 text-xs">{{ emp.check_in_method || '-' }}</td>
              <td class="p-4">
                <span
                  class="px-2 py-0.5 rounded-lg text-xs font-medium"
                  :class="statusClass(emp.status)"
                  >{{ emp.status }}</span
                >
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!today.employees?.length" class="text-center text-sm opacity-40 py-8">
        No attendance records for today.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { attendanceAPI } from '@/api/admin/attendance.api'
import { liveAPI } from '@/api/admin/live.api'
import { useAuthStore } from '@/stores/auth.store'
import { startAttendanceRealtime } from '@/services/attendanceRealtime'

const today = ref<any>({})
const insights = ref<any>({})
const feed = ref<any[]>([])
const insightPeriod = ref('weekly')
const isConnected = ref(false)

const authStore = useAuthStore()

let stopRealtime: (() => void) | null = null
let refreshTimer: ReturnType<typeof setTimeout> | null = null
let refreshing = false
let fallbackBusy = false

function statusClass(status: string) {
  if (status === 'present') return 'bg-green-500/20 text-green-300'
  if (status === 'late') return 'bg-yellow-500/20 text-yellow-300'
  if (status === 'absent') return 'bg-red-500/20 text-red-300'
  return 'bg-white/10 text-white/50'
}

async function fetchInsights() {
  try {
    const res = await liveAPI.getInsights({ period: insightPeriod.value })
    insights.value = res.data
  } catch {
    /* */
  }
}

async function loadTodayAndFeed() {
  if (refreshing) {
    return
  }

  refreshing = true
  try {
    const [todayRes, feedRes] = await Promise.all([attendanceAPI.getToday(), liveAPI.getFeed(10)])
    today.value = todayRes.data
    feed.value = feedRes.data?.feed || []
  } finally {
    refreshing = false
  }
}

function queueReload() {
  if (refreshTimer) {
    clearTimeout(refreshTimer)
  }

  refreshTimer = setTimeout(() => {
    void loadTodayAndFeed()
    void fetchInsights()
  }, 300)
}

onMounted(async () => {
  try {
    await loadTodayAndFeed()
  } catch {
    /* */
  }
  await fetchInsights()

  stopRealtime = startAttendanceRealtime({
    companyId: authStore.user?.company_id,
    onCheckIn: queueReload,
    onCheckOut: queueReload,
    onFallbackTick: async () => {
      if (fallbackBusy) {
        return
      }

      fallbackBusy = true
      try {
        await loadTodayAndFeed()
        await fetchInsights()
      } finally {
        fallbackBusy = false
      }
    },
    onConnectionChange: (connected) => {
      isConnected.value = connected
    },
  })
})

onUnmounted(() => {
  stopRealtime?.()
  stopRealtime = null

  if (refreshTimer) {
    clearTimeout(refreshTimer)
    refreshTimer = null
  }
})
</script>
