<template>
  <div class="space-y-4">
    <!-- Summary Cards -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div class="glass-card rounded-2xl p-4">
        <p class="text-xs opacity-50 uppercase tracking-wider mb-1">Total</p>
        <p class="text-2xl font-bold">{{ summary.total }}</p>
      </div>
      <div class="glass-card rounded-2xl p-4">
        <p class="text-xs opacity-50 uppercase tracking-wider mb-1">Present</p>
        <p class="text-2xl font-bold text-emerald-400">{{ summary.present }}</p>
      </div>
      <div class="glass-card rounded-2xl p-4">
        <p class="text-xs opacity-50 uppercase tracking-wider mb-1">Late</p>
        <p class="text-2xl font-bold text-amber-400">{{ summary.late }}</p>
      </div>
      <div class="glass-card rounded-2xl p-4">
        <p class="text-xs opacity-50 uppercase tracking-wider mb-1">Absent</p>
        <p class="text-2xl font-bold text-red-400">{{ summary.absent }}</p>
      </div>
    </div>

    <!-- Table Card -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <!-- Table header toolbar -->
      <div class="flex items-center justify-between px-4 py-3 border-b border-white/8">
        <div
          class="flex items-center gap-2 text-xs font-medium"
          :class="isConnected ? 'text-emerald-400' : 'text-amber-400'"
        >
          <span
            class="w-2 h-2 rounded-full"
            :class="isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'"
          ></span>
          {{ isConnected ? 'Live' : 'Auto-refresh' }} · {{ today }}
        </div>
        <button
          @click="loadToday()"
          class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-xs font-medium transition"
        >
          <svg
            class="w-3.5 h-3.5"
            :class="loading && 'animate-spin'"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
            />
          </svg>
          Refresh
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-[11px] uppercase tracking-wider opacity-50">
              <th class="text-left px-4 py-3">Employee</th>
              <th class="text-left px-4 py-3">Check In</th>
              <th class="text-left px-4 py-3">Check Out</th>
              <th class="text-left px-4 py-3">Status</th>
              <th class="text-left px-4 py-3">Late Info</th>
              <th class="text-left px-4 py-3">Notes</th>
            </tr>
          </thead>
          <tbody>
            <!-- Loading -->
            <tr v-if="loading">
              <td colspan="5" class="text-center py-12">
                <div class="flex items-center justify-center gap-2 opacity-40">
                  <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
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
                  <span class="text-sm">Loading...</span>
                </div>
              </td>
            </tr>

            <!-- Empty -->
            <tr v-else-if="!todayRecords.length">
              <td colspan="5" class="text-center py-12 text-sm opacity-40">
                No attendance records for today.
              </td>
            </tr>

            <!-- Rows -->
            <tr
              v-else
              v-for="rec in todayRecords"
              :key="rec.id ?? rec.user_id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <!-- Employee -->
              <td class="px-4 py-3">
                <div class="flex items-center gap-2.5">
                  <div
                    class="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0"
                  >
                    {{ (rec.name || rec.user?.name || '?').charAt(0).toUpperCase() }}
                  </div>
                  <div>
                    <p class="font-medium leading-tight">
                      {{ rec.name || rec.user?.name || `#${rec.user_id}` }}
                    </p>
                    <p class="text-[11px] opacity-45">{{ rec.department ?? '—' }}</p>
                  </div>
                </div>
              </td>

              <!-- Check In -->
              <td class="px-4 py-3 font-mono text-xs">
                {{ rec.check_in_time ?? '—' }}
              </td>

              <!-- Check Out -->
              <td class="px-4 py-3 font-mono text-xs">
                {{ rec.check_out_time ?? '—' }}
              </td>

              <!-- Status -->
              <td class="px-4 py-3">
                <span
                  class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wide"
                  :class="{
                    'bg-emerald-500/20 text-emerald-400': rec.status === 'present',
                    'bg-red-500/20 text-red-400': rec.status === 'absent',
                    'bg-amber-500/20 text-amber-400': rec.status === 'late',
                  }"
                  >{{ rec.status ?? '—' }}</span
                >
              </td>

              <!-- Late Info -->
              <td class="px-4 py-3">
                <div v-if="rec.late_by_minutes" class="space-y-1">
                  <span
                    class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-400"
                  >
                    LATE {{ rec.late_by_minutes }} min
                  </span>
                  <p
                    v-if="rec.late_reason"
                    class="text-[11px] opacity-60 truncate max-w-[150px]"
                    :title="rec.late_reason"
                  >
                    {{ rec.late_reason }}
                  </p>
                </div>
                <div v-else-if="rec.early_by_minutes" class="space-y-1">
                  <span
                    class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/20 text-blue-400"
                  >
                    EARLY OUT {{ rec.early_by_minutes }} min
                  </span>
                  <p
                    v-if="rec.early_checkout_reason"
                    class="text-[11px] opacity-60 truncate max-w-[150px]"
                    :title="rec.early_checkout_reason"
                  >
                    {{ rec.early_checkout_reason }}
                  </p>
                </div>
                <span v-else class="text-xs opacity-30">—</span>
              </td>
              <!-- Notes -->
              <td class="px-4 py-3">
                <p
                  v-if="rec.notes"
                  class="text-[11px] opacity-50 max-w-[200px] truncate"
                  :title="rec.notes"
                >
                  {{ rec.notes }}
                </p>
                <span v-else class="text-xs opacity-30">—</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { attendanceAPI } from '@/api/admin/attendance.api'
import { useAuthStore } from '@/stores/auth.store'
import { startAttendanceRealtime } from '@/services/attendanceRealtime'
import {
  getAttendanceTodayCache,
  setAttendanceTodayCache,
} from '@/composables/useAttendanceTodayCache'

const today = new Date().toLocaleDateString('en-US', {
  weekday: 'short',
  year: 'numeric',
  month: 'short',
  day: 'numeric',
})

const loading = ref(false)
const todayRecords = ref<any[]>([])
const isConnected = ref(false)
const authStore = useAuthStore()

let stopRealtime: (() => void) | null = null
let refreshTimer: ReturnType<typeof setTimeout> | null = null

const summary = reactive({ total: 0, present: 0, late: 0, absent: 0 })

function applyTodayCache() {
  const cachedToday = getAttendanceTodayCache()
  if (!cachedToday) return false

  todayRecords.value = cachedToday.records
  summary.total = cachedToday.summary.total
  summary.present = cachedToday.summary.present
  summary.late = cachedToday.summary.late
  summary.absent = cachedToday.summary.absent
  return true
}

async function loadToday(options: { preferCache?: boolean; background?: boolean } = {}) {
  if (loading.value) {
    return
  }

  const hasCache = options.preferCache ? applyTodayCache() : false
  const showLoading = !options.background && !hasCache
  if (showLoading) {
    loading.value = true
  }
  try {
    const res = await attendanceAPI.getToday()
    const data = res.data?.data ?? res.data ?? {}

    // Backend returns { summary, employees } from todayAll()
    if (data.summary) {
      summary.total = data.summary.total ?? 0
      summary.present = data.summary.present ?? 0
      summary.late = data.summary.late ?? 0
      summary.absent = data.summary.absent ?? 0
    }

    todayRecords.value =
      data.employees ?? // todayAll() shape
      data.attendances ??
      data.data ??
      (Array.isArray(data) ? data : [])
    setAttendanceTodayCache({
      records: todayRecords.value,
      summary: { ...summary },
    })
  } catch {
    if (!hasCache) {
      todayRecords.value = []
    }
  } finally {
    if (showLoading) {
      loading.value = false
    }
  }
}

function queueReload() {
  if (refreshTimer) {
    clearTimeout(refreshTimer)
  }

  refreshTimer = setTimeout(() => {
    void loadToday({ background: true })
  }, 250)
}

onMounted(async () => {
  await loadToday({ preferCache: true })

  stopRealtime = startAttendanceRealtime({
    companyId: authStore.user?.company_id,
    onCheckIn: queueReload,
    onCheckOut: queueReload,
    onFallbackTick: () => loadToday({ background: true }),
    onConnectionChange: (connected) => {
      isConnected.value = connected
    },
    runFallbackImmediately: false,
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
