<template>
  <div
    class="glass-card rounded-2xl p-5 relative group transition hover:ring-1 hover:ring-white/20"
  >
    <!-- Actions -->
    <div class="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition">
      <button
        @click.stop="$emit('edit', schedule)"
        class="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
        title="Edit"
      >
        <svg
          class="w-3.5 h-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z"
          />
        </svg>
      </button>
      <button
        @click.stop="$emit('delete', schedule)"
        class="p-1.5 rounded-lg bg-white/10 hover:bg-red-500/30 hover:text-red-400 transition"
        title="Delete"
      >
        <svg
          class="w-3.5 h-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
          />
        </svg>
      </button>
    </div>

    <!-- Avatar + Name -->
    <div class="flex items-center gap-3 mb-4">
      <div
        class="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
        :style="{ background: avatarColor }"
      >
        {{ schedule.name.charAt(0).toUpperCase() }}
      </div>
      <div>
        <h3 class="font-semibold text-sm leading-tight">{{ schedule.name }}</h3>
        <p v-if="schedule.description" class="text-xs opacity-50 mt-0.5">
          {{ schedule.description }}
        </p>
      </div>
    </div>

    <!-- Time -->
    <div class="flex items-center gap-2 text-sm mb-3">
      <svg
        class="w-4 h-4 opacity-50 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      </svg>
      <span class="font-medium">{{ schedule.start_time }} – {{ schedule.end_time }}</span>
    </div>

    <!-- Working Days -->
    <div class="flex gap-1 flex-wrap mb-3">
      <span
        v-for="day in ALL_DAYS"
        :key="day"
        class="px-2 py-0.5 rounded-md text-[11px] font-semibold transition"
        :class="
          schedule.working_days?.includes(day)
            ? 'bg-blue-600/30 text-blue-300 border border-blue-500/30'
            : 'bg-white/5 text-white/20 border border-white/8'
        "
        >{{ day }}</span
      >
    </div>

    <!-- Meta -->
    <div
      class="flex items-center justify-between text-xs opacity-50 mt-3 border-t border-white/8 pt-3"
    >
      <span>Late after {{ schedule.late_after_minutes }} min</span>
      <div class="flex items-center gap-1">
        <!-- Holiday badge -->
        <span
          v-if="schedule.respect_holidays"
          class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-medium border border-amber-500/20"
          title="Holidays override this schedule"
        >
          Holiday-aware
        </span>
        <span
          >{{ schedule.active_employees_count }} employee{{
            schedule.active_employees_count !== 1 ? 's' : ''
          }}</span
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { type Schedule, type DayAbbr } from '@/api/admin/schedules.api'

const ALL_DAYS: DayAbbr[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const props = defineProps<{ schedule: Schedule }>()
defineEmits<{
  edit: [schedule: Schedule]
  delete: [schedule: Schedule]
}>()

// Generate a consistent color from the schedule name
const avatarColor = computed(() => {
  const colors = [
    'linear-gradient(135deg,#6366f1,#8b5cf6)',
    'linear-gradient(135deg,#0ea5e9,#06b6d4)',
    'linear-gradient(135deg,#10b981,#059669)',
    'linear-gradient(135deg,#f59e0b,#d97706)',
    'linear-gradient(135deg,#ef4444,#dc2626)',
    'linear-gradient(135deg,#ec4899,#db2777)',
  ]
  let hash = 0
  for (const c of props.schedule.name) hash = c.charCodeAt(0) + ((hash << 5) - hash)
  return colors[Math.abs(hash) % colors.length]
})
</script>
