<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold">Live Attendance</h1>
        <p class="text-sm opacity-50 mt-1">Real-time view of employee attendance status</p>
      </div>
      <div class="flex items-center gap-2 text-xs">
        <span
          class="w-2 h-2 rounded-full"
          :class="isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'"
        ></span>
        <span :class="isConnected ? 'text-green-400' : 'text-red-400'">
          {{ isConnected ? 'Live' : 'Offline' }}
        </span>
      </div>
    </div>

    <!-- Summary Badges -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card rounded-2xl p-4 flex items-center gap-3">
        <span class="w-3 h-3 rounded-full bg-green-400"></span>
        <div>
          <p class="text-xs opacity-50">In Office</p>
          <p class="text-xl font-bold text-green-400">{{ data.summary?.in_office ?? 0 }}</p>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-4 flex items-center gap-3">
        <span class="w-3 h-3 rounded-full bg-orange-400"></span>
        <div>
          <p class="text-xs opacity-50">Out of Office</p>
          <p class="text-xl font-bold text-orange-400">{{ data.summary?.out_of_office ?? 0 }}</p>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-4 flex items-center gap-3">
        <span class="w-3 h-3 rounded-full bg-red-400"></span>
        <div>
          <p class="text-xs opacity-50">Absent</p>
          <p class="text-xl font-bold text-red-400">{{ data.summary?.absent ?? 0 }}</p>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-4 flex items-center gap-3">
        <span class="w-3 h-3 rounded-full bg-blue-400"></span>
        <div>
          <p class="text-xs opacity-50">On Leave</p>
          <p class="text-xl font-bold text-blue-400">{{ data.summary?.on_leave ?? 0 }}</p>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-4">
      <div class="glass-card rounded-2xl p-4">
        <p class="text-xs opacity-50">Synced Events</p>
        <p class="text-lg font-semibold text-green-400">{{ reliability?.mobile_event_counts.processed ?? 0 }}</p>
      </div>
      <div class="glass-card rounded-2xl p-4">
        <p class="text-xs opacity-50">Failed Events</p>
        <p class="text-lg font-semibold text-red-400">{{ reliability?.mobile_event_counts.failed ?? 0 }}</p>
      </div>
      <div class="glass-card rounded-2xl p-4">
        <p class="text-xs opacity-50">Pending Events</p>
        <p class="text-lg font-semibold text-yellow-400">{{ reliability?.mobile_event_counts.pending ?? 0 }}</p>
      </div>
      <div class="glass-card rounded-2xl p-4">
        <p class="text-xs opacity-50">Stale Devices</p>
        <p class="text-lg font-semibold" :class="(reliability?.heartbeat.stale_devices ?? 0) > 0 ? 'text-orange-400' : 'text-green-400'">
          {{ reliability?.heartbeat.stale_devices ?? 0 }}
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Sections -->
      <div class="lg:col-span-2 space-y-4">
        <!-- Tabs -->
        <div class="flex gap-2">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            @click="activeTab = tab.key"
            class="px-4 py-2 rounded-xl text-sm font-medium transition"
            :class="
              activeTab === tab.key
                ? 'bg-white/20 text-white'
                : 'bg-white/5 text-white/50 hover:bg-white/10'
            "
          >
            {{ tab.label }} ({{ tabCount(tab) }})
          </button>
        </div>

        <!-- Employee List for Active Tab -->
        <div class="glass-card rounded-2xl overflow-hidden">
          <div v-if="currentList.length" class="divide-y divide-white/5">
            <div
              v-for="emp in currentList"
              :key="emp.user_id"
              class="flex items-center gap-3 p-4 hover:bg-white/5 transition"
            >
              <span
                class="w-2.5 h-2.5 rounded-full shrink-0"
                :class="dotColorFromEmployee(emp)"
              ></span>
              <div class="flex-1 min-w-0">
                <p class="font-medium truncate">{{ emp.name }}</p>
                <p class="text-xs opacity-50">{{ emp.department }}</p>
              </div>
              <div class="text-right text-xs">
                <p v-if="emp.check_in_time" class="opacity-70">In: {{ emp.check_in_time }}</p>
                <p v-if="emp.check_out_time || emp.left_at" class="opacity-70">
                  Out: {{ emp.check_out_time || emp.left_at }}
                </p>
                <p v-if="emp.time_inside" class="opacity-50">{{ emp.time_inside }}</p>
                <span v-if="emp.is_late" class="text-yellow-400 text-[10px]">LATE</span>
              </div>
            </div>
          </div>
          <p v-else class="text-center text-sm opacity-40 py-8">No employees in this category.</p>
        </div>
      </div>

      <!-- Feed -->
      <div class="glass-card rounded-2xl p-5">
        <h2 class="font-semibold mb-3">Activity Feed</h2>
        <div class="space-y-3 max-h-[500px] overflow-y-auto">
          <div v-for="(item, i) in feed" :key="i" class="flex items-start gap-2 text-xs">
            <span
              class="mt-0.5 w-2 h-2 rounded-full shrink-0"
              :class="item.type === 'check_in' ? 'bg-green-400' : 'bg-orange-400'"
            ></span>
            <div>
              <span class="font-medium">{{ item.name }}</span>
              <span class="opacity-50"> {{ item.label }} &middot; {{ item.time_ago }}</span>
              <p v-if="item.department" class="opacity-40">{{ item.department }}</p>
            </div>
          </div>
        </div>
        <p v-if="!feed.length" class="text-xs opacity-40 text-center py-4">No activity yet</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { liveAPI } from '@/api/admin/live.api'
import { geofenceAPI } from '@/api/admin/geofence.api'
import { useAuthStore } from '@/stores/auth.store'
import { startAttendanceRealtime } from '@/services/attendanceRealtime'
import type { GeofenceReliability } from '@/api/admin/geofence.api'

interface Employee {
  user_id: number
  name: string
  department: string
  check_in_time?: string
  check_out_time?: string
  left_at?: string
  time_inside?: string
  is_late?: boolean
  dot?: string
  status?: string
}

interface FeedItem {
  type: 'check_in' | 'check_out'
  name: string
  label: string
  time_ago: string
  department?: string
}

interface CheckInPayload {
  user_id: number
  name: string
  department: string
  status: string
  check_in_time: string
  check_in_method: string
  company_id: number
}

interface CheckOutPayload {
  user_id: number
  name: string
  department?: string
  check_out_time?: string
  company_id: number
}

interface LiveData {
  summary?: { in_office: number; out_of_office: number; absent: number; on_leave: number }
  in_office?: Employee[]
  out_of_office?: Employee[]
  absent?: Employee[]
  on_leave?: Employee[]
}

interface TabDef {
  key: keyof Pick<LiveData, 'in_office' | 'out_of_office' | 'absent' | 'on_leave'>
  label: string
}

const authStore = useAuthStore()
const data = ref<LiveData>({})
const feed = ref<FeedItem[]>([])
const activeTab = ref<TabDef['key']>('in_office')
const isConnected = ref(false)
const reliability = ref<GeofenceReliability | null>(null)

let stopRealtime: (() => void) | null = null

const tabs: TabDef[] = [
  { key: 'in_office', label: 'In Office' },
  { key: 'out_of_office', label: 'Out' },
  { key: 'absent', label: 'Absent' },
  { key: 'on_leave', label: 'On Leave' },
]

const currentList = computed(
  () => data.value[activeTab.value as TabDef['key']] || [],
)

function dotColor(dot: string) {
  if (dot === 'present') return 'bg-green-400'
  if (dot === 'late') return 'bg-yellow-400'
  if (dot === 'absent') return 'bg-red-400'
  if (dot === 'on_leave') return 'bg-blue-400'
  return 'bg-orange-400'
}

function dotColorFromEmployee(emp: Employee) {
  return dotColor(emp.dot ?? emp.status ?? 'out_of_office')
}

function tabCount(tab: TabDef): number {
  return (data.value[tab.key] ?? []).length
}

function handleCheckIn(payload: CheckInPayload) {
  // Update summary
  if (data.value.summary) {
    data.value.summary.in_office++
    if (data.value.summary.absent > 0) {
      data.value.summary.absent--
    }
  }

  // Add to in_office list
  if (!data.value.in_office) data.value.in_office = []

  // Remove from absent/out_of_office if present
  if (data.value.absent) {
    data.value.absent = data.value.absent.filter((e) => e.user_id !== payload.user_id)
  }
  if (data.value.out_of_office) {
    data.value.out_of_office = data.value.out_of_office.filter((e) => e.user_id !== payload.user_id)
  }

  // Add to in_office
  data.value.in_office = data.value.in_office.filter((e) => e.user_id !== payload.user_id)
  data.value.in_office.unshift({
    user_id: payload.user_id,
    name: payload.name,
    department: payload.department,
    check_in_time: payload.check_in_time,
    status: payload.status,
    is_late: payload.status === 'late',
  })

  // Add to feed
  feed.value.unshift({
    type: 'check_in',
    name: payload.name,
    label: 'checked in',
    time_ago: 'just now',
    department: payload.department,
  })

  // Keep feed max 50 items
  if (feed.value.length > 50) feed.value.pop()
}

function handleCheckOut(payload: CheckOutPayload) {
  // Update summary
  if (data.value.summary) {
    if (data.value.summary.in_office > 0) {
      data.value.summary.in_office--
    }
    data.value.summary.out_of_office++
  }

  // Find employee in in_office and move to out_of_office
  let movedEmployee: Employee | null = null
  if (data.value.in_office) {
    const idx = data.value.in_office.findIndex((e) => e.user_id === payload.user_id)
    if (idx >= 0) {
      const emp = data.value.in_office[idx]
      if (!emp) return
      movedEmployee = emp
      data.value.in_office.splice(idx, 1)
    }
  }

  if (!data.value.out_of_office) data.value.out_of_office = []
  data.value.out_of_office = data.value.out_of_office.filter((e) => e.user_id !== payload.user_id)

  data.value.out_of_office.unshift({
    user_id: payload.user_id,
    name: movedEmployee?.name || payload.name,
    department: movedEmployee?.department || payload.department || '—',
    check_in_time: movedEmployee?.check_in_time,
    time_inside: movedEmployee?.time_inside,
    is_late: movedEmployee?.is_late,
    dot: movedEmployee?.dot,
    status: movedEmployee?.status,
    check_out_time: payload.check_out_time,
    left_at: payload.check_out_time,
  })

  // Add to feed
  feed.value.unshift({
    type: 'check_out',
    name: payload.name,
    label: 'checked out',
    time_ago: 'just now',
    department: payload.department,
  })

  // Keep feed max 50 items
  if (feed.value.length > 50) feed.value.pop()
}

async function loadInitialData() {
  const [todayRes, feedRes, reliabilityRes] = await Promise.all([
    liveAPI.getToday(),
    liveAPI.getFeed(20),
    geofenceAPI.getReliability(),
  ])

  data.value = todayRes.data
  feed.value = feedRes.data?.feed || []
  reliability.value = reliabilityRes.data
}

onMounted(async () => {
  try {
    await loadInitialData()
  } catch (err) {
    console.error('Failed to load initial data:', err)
  }

  let fallbackBusy = false

  stopRealtime = startAttendanceRealtime({
    companyId: authStore.user?.company_id,
    onCheckIn: (payload) => handleCheckIn(payload as CheckInPayload),
    onCheckOut: (payload) => handleCheckOut(payload as CheckOutPayload),
    onFallbackTick: async () => {
      if (fallbackBusy) {
        return
      }

      fallbackBusy = true
      try {
        await loadInitialData()
      } catch (err) {
        console.error('Fallback refresh failed:', err)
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
})
</script>
