<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-bold">Dashboard</h2>
      <span
        class="flex items-center gap-1.5 text-xs font-medium"
        :class="isConnected ? 'text-emerald-400' : 'text-amber-400'"
      >
        <span
          class="w-2 h-2 rounded-full"
          :class="isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'"
        ></span>
        {{ isConnected ? 'Live' : 'Auto-refresh' }}
      </span>
    </div>
    <!-- Today Stats Row -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="stat in todayStats"
        :key="stat.label"
        class="glass-card rounded-2xl p-5 bg-gradient-to-br"
        :class="stat.gradient"
      >
        <div class="flex items-start justify-between">
          <div>
            <p class="text-3xl font-bold">{{ stat.value }}</p>
            <p class="text-sm opacity-70 mt-1">{{ stat.label }}</p>
          </div>
          <div class="p-2 rounded-xl bg-white/10">
            <svg
              class="w-5 h-5 opacity-70"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              v-html="stat.icon"
            ></svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Total Stats Row -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="stat in totalStats" :key="stat.label" class="glass-card rounded-2xl p-5">
        <div class="flex items-start justify-between">
          <div>
            <p class="text-3xl font-bold">{{ stat.value }}</p>
            <p class="text-sm opacity-60 mt-1">{{ stat.label }}</p>
          </div>
          <div class="p-2 rounded-xl bg-white/10">
            <svg
              class="w-5 h-5 opacity-50"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              v-html="stat.icon"
            ></svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Third Stats Row -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="stat in extraStats" :key="stat.label" class="glass-card rounded-2xl p-5">
        <div class="flex items-start justify-between">
          <div>
            <p class="text-3xl font-bold">{{ stat.value }}</p>
            <p class="text-sm opacity-60 mt-1">{{ stat.label }}</p>
          </div>
          <div class="p-2 rounded-xl bg-white/10">
            <svg
              class="w-5 h-5 opacity-50"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              v-html="stat.icon"
            ></svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Charts & Tables Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Overtimes by Employee -->
      <div class="glass-card rounded-2xl p-5">
        <h3 class="font-bold mb-4">Overtimes</h3>
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left pb-3">Employee</th>
              <th class="text-right pb-3">Count</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in overtimeByEmployee" :key="item.name" class="border-b border-white/5">
              <td class="py-2.5 opacity-80">{{ item.name }}</td>
              <td class="py-2.5 text-right font-medium">{{ item.count }}</td>
            </tr>
          </tbody>
        </table>
        <p v-if="!overtimeByEmployee.length" class="text-center text-sm opacity-40 py-6">
          No overtime data
        </p>
      </div>

      <!-- Overtimes by Department Chart -->
      <div class="glass-card rounded-2xl p-5">
        <h3 class="font-bold mb-4">Overtimes by Departments</h3>
        <div class="flex items-end gap-6 h-48 px-4">
          <div
            v-for="dept in overtimeByDept"
            :key="dept.name"
            class="flex-1 flex flex-col items-center gap-2"
          >
            <div class="w-full flex gap-1 justify-center items-end" style="height: 120px">
              <div
                class="w-5 rounded-t"
                :style="{ height: dept.overtime * 20 + 'px', backgroundColor: '#ef4444' }"
              ></div>
              <div
                class="w-5 rounded-t"
                :style="{ height: dept.late * 20 + 'px', backgroundColor: '#f97316' }"
              ></div>
            </div>
            <span class="text-xs opacity-60 truncate max-w-full">{{ dept.name }}</span>
          </div>
        </div>
        <div class="flex items-center gap-4 mt-4 justify-center">
          <div class="flex items-center gap-1.5">
            <div class="w-3 h-3 rounded-sm bg-red-500"></div>
            <span class="text-xs opacity-60">Overtime</span>
          </div>
          <div class="flex items-center gap-1.5">
            <div class="w-3 h-3 rounded-sm bg-orange-500"></div>
            <span class="text-xs opacity-60">Late</span>
          </div>
        </div>
        <p v-if="!overtimeByDept.length" class="text-center text-sm opacity-40 py-6">
          No department data
        </p>
      </div>
    </div>

    <!-- Recent Check-ins & Pending Approvals -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Recent Check-ins -->
      <div class="glass-card rounded-2xl p-5">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-bold">Recent Check-ins</h3>
          <span class="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Live
          </span>
        </div>
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left pb-3">Employee</th>
              <th class="text-left pb-3">Department</th>
              <th class="text-left pb-3">Time</th>
              <th class="text-left pb-3">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="checkin in recentCheckins" :key="checkin.id" class="border-b border-white/5">
              <td class="py-2.5">
                <div class="flex items-center gap-2">
                  <div
                    class="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-[10px] font-bold"
                  >
                    {{ checkin.name.charAt(0) }}
                  </div>
                  <span class="opacity-80">{{ checkin.name }}</span>
                </div>
              </td>
              <td class="py-2.5 opacity-60">{{ checkin.department }}</td>
              <td class="py-2.5 opacity-60">{{ checkin.time }}</td>
              <td class="py-2.5">
                <span
                  class="px-2 py-0.5 rounded-full text-xs font-medium"
                  :class="
                    checkin.status === 'On Time'
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-amber-500/20 text-amber-400'
                  "
                >
                  {{ checkin.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
        <p v-if="!recentCheckins.length" class="text-center text-sm opacity-40 py-6">
          No recent check-ins
        </p>
      </div>

      <!-- Pending Approvals -->
      <div class="glass-card rounded-2xl p-5">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-bold">Pending Approvals</h3>
          <span
            v-if="pendingApprovals.length"
            class="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center"
          >
            {{ pendingApprovals.length }}
          </span>
        </div>
        <div class="space-y-3">
          <div
            v-for="item in pendingApprovals"
            :key="item.id"
            class="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition"
          >
            <div class="flex items-center gap-3">
              <div
                class="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white text-xs font-bold"
              >
                {{ item.name.charAt(0) }}
              </div>
              <div>
                <p class="text-sm font-medium">{{ item.name }}</p>
                <p class="text-xs opacity-50">{{ item.type }} &middot; {{ item.date }}</p>
              </div>
            </div>
            <div class="flex gap-1.5">
              <button
                @click="approveItem(item.id)"
                class="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition"
              >
                <svg
                  class="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </button>
              <button
                @click="rejectItem(item.id)"
                class="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition"
              >
                <svg
                  class="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <p v-if="!pendingApprovals.length" class="text-center text-sm opacity-40 py-6">
          No pending approvals
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { attendanceAPI } from '@/api/admin/attendance.api'
import { useAuthStore } from '@/stores/auth.store'
import { startAttendanceRealtime } from '@/services/attendanceRealtime'

const iconPresent =
  '<path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />'
const iconLate =
  '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />'
const iconLeave =
  '<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />'
const iconOvertime =
  '<path stroke-linecap="round" stroke-linejoin="round" d="M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />'
const iconAbsent =
  '<path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />'

const todayStats = ref([
  {
    label: 'Today Presents',
    value: 0,
    gradient: 'from-blue-600/30 to-blue-900/20',
    icon: iconPresent,
  },
  { label: 'Today Lates', value: 0, gradient: 'from-cyan-600/30 to-cyan-900/20', icon: iconLate },
  {
    label: 'Today Leaves',
    value: 0,
    gradient: 'from-indigo-600/30 to-indigo-900/20',
    icon: iconLeave,
  },
  {
    label: 'Today Overtimes',
    value: 0,
    gradient: 'from-violet-600/30 to-violet-900/20',
    icon: iconOvertime,
  },
])

const totalStats = ref([
  { label: 'Total Presents', value: 0, icon: iconPresent },
  { label: 'Total Lates', value: 0, icon: iconLate },
  { label: 'Total Early Leaves', value: 0, icon: iconLeave },
  { label: 'Total Overtimes', value: 0, icon: iconOvertime },
])

const extraStats = ref([
  { label: 'Total Lates', value: 0, icon: iconLate },
  { label: 'Total Overtimes', value: 0, icon: iconOvertime },
  { label: 'Total Overtimes', value: 0, icon: iconOvertime },
  { label: 'Total Absents', value: 0, icon: iconAbsent },
])

const overtimeByEmployee = ref<{ name: string; count: number }[]>([])
const overtimeByDept = ref<{ name: string; overtime: number; late: number }[]>([])
const recentCheckins = ref<
  { id: number; name: string; department: string; time: string; status: string }[]
>([])
const pendingApprovals = ref<{ id: number; name: string; type: string; date: string }[]>([])
const isConnected = ref(false)

const authStore = useAuthStore()

let stopRealtime: (() => void) | null = null
let refreshTimer: ReturnType<typeof setTimeout> | null = null
let loadingData = false
let fallbackBusy = false

function approveItem(id: number) {
  pendingApprovals.value = pendingApprovals.value.filter((i) => i.id !== id)
}
function rejectItem(id: number) {
  pendingApprovals.value = pendingApprovals.value.filter((i) => i.id !== id)
}

async function loadDashboardData() {
  if (loadingData) {
    return
  }

  loadingData = true
  try {
    const res = await attendanceAPI.getTodayAll()
    const data = res.data?.data ?? res.data ?? {}
    const s = data.summary ?? {}

    if (s.present !== undefined && todayStats.value[0]) todayStats.value[0].value = s.present
    if (s.late !== undefined && todayStats.value[1]) todayStats.value[1].value = s.late

    if (totalStats.value[0]) totalStats.value[0].value = data.total_presents ?? 0
    if (totalStats.value[1]) totalStats.value[1].value = data.total_lates ?? 0
    if (totalStats.value[2]) totalStats.value[2].value = data.total_early_leaves ?? 0
    if (totalStats.value[3]) totalStats.value[3].value = data.total_overtimes ?? 0

    if (extraStats.value[0]) extraStats.value[0].value = data.total_lates ?? 0
    if (extraStats.value[1]) extraStats.value[1].value = data.today_overtimes ?? 0
    if (extraStats.value[2]) extraStats.value[2].value = data.total_overtimes ?? 0
    if (extraStats.value[3]) extraStats.value[3].value = data.total_absents ?? 0

    overtimeByEmployee.value = data.overtime_by_employee ?? []
    overtimeByDept.value = data.overtime_by_department ?? []
    recentCheckins.value = data.recent_checkins ?? []
    pendingApprovals.value = data.pending_approvals ?? []
  } catch {
    // keep previous data on transient errors
  } finally {
    loadingData = false
  }
}

function queueReload() {
  if (refreshTimer) {
    clearTimeout(refreshTimer)
  }

  refreshTimer = setTimeout(() => {
    void loadDashboardData()
  }, 250)
}

onMounted(async () => {
  await loadDashboardData()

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
        await loadDashboardData()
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
