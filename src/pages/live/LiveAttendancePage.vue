<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold">Live Attendance</h1>
      <p class="text-sm opacity-50 mt-1">Real-time view of employee attendance status</p>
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
            {{ tab.label }} ({{ (data[tab.key] || []).length }})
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
                :class="dotColor(emp.dot || emp.status)"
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
import { ref, computed, onMounted } from 'vue'
import { liveAPI } from '@/api/admin/live.api'

const data = ref<any>({})
const feed = ref<any[]>([])
const activeTab = ref('in_office')

const tabs = [
  { key: 'in_office', label: 'In Office' },
  { key: 'out_of_office', label: 'Out' },
  { key: 'absent', label: 'Absent' },
  { key: 'on_leave', label: 'On Leave' },
]

const currentList = computed(() => data.value[activeTab.value] || [])

function dotColor(dot: string) {
  if (dot === '🟢' || dot === 'present') return 'bg-green-400'
  if (dot === '🟡' || dot === 'late') return 'bg-yellow-400'
  if (dot === '🔴' || dot === 'absent') return 'bg-red-400'
  if (dot === '🔵' || dot === 'on_leave') return 'bg-blue-400'
  return 'bg-orange-400'
}

onMounted(async () => {
  try {
    const [todayRes, feedRes] = await Promise.all([liveAPI.getToday(), liveAPI.getFeed(20)])
    data.value = todayRes.data
    feed.value = feedRes.data?.feed || []
  } catch {
    /* */
  }
})
</script>
