<template>
  <td class="px-4 py-3 text-xs opacity-40 font-mono">{{ index }}</td>

  <!-- Employee info — also clickable to open edit -->
  <td class="px-4 py-3 cursor-pointer group/emp" @click="$emit('edit', row)">
    <div class="flex items-center gap-3">
      <!-- Avatar -->
      <div
        class="w-9 h-9 rounded-full overflow-hidden bg-white/10 shrink-0 flex items-center justify-center text-xs font-bold"
      >
        <img
          v-if="row.profile_photo"
          :src="row.profile_photo"
          :alt="row.employee_name"
          class="w-full h-full object-cover"
        />
        <span v-else>{{ row.employee_name.charAt(0).toUpperCase() }}</span>
      </div>
      <!-- Name + meta -->
      <div class="min-w-0">
        <p class="font-semibold text-sm truncate group-hover/emp:text-indigo-300 transition">
          {{ row.employee_name }}
        </p>
        <p class="text-[11px] opacity-50 truncate">
          <span v-if="row.staff_id">{{ row.staff_id }} | </span>
          <span>{{ row.gender ?? '' }}</span>
          <span v-if="row.department"> · {{ row.department }}</span>
        </p>
      </div>
    </div>
  </td>

  <!-- Day cells — each cell is clickable -->
  <td
    v-for="col in dayHeaders"
    :key="col.abbr"
    class="px-2 py-3 text-center"
    :class="col.is_weekend ? 'bg-white/2' : ''"
  >
    <!-- Holiday cell — NOT clickable (holiday overrides, can't change) -->
    <div
      v-if="row.days[col.abbr]?.type === 'holiday'"
      class="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20"
      :title="row.days[col.abbr]?.holiday_name ?? 'Holiday'"
    >
      <span class="text-amber-400 text-[10px] font-medium truncate max-w-[90px]">
        {{ row.days[col.abbr]?.holiday_name ?? 'Holiday' }}
      </span>
    </div>

    <!-- Workday cell — CLICKABLE -->
    <div
      v-else-if="row.days[col.abbr]?.type === 'workday'"
      class="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/15 cursor-pointer hover:bg-indigo-500/20 hover:border-indigo-400/30 transition group/cell"
      :title="`Edit ${row.employee_name}'s schedule`"
      @click="$emit('edit', row)"
    >
      <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0"></span>
      <span class="text-[11px] text-indigo-300 font-medium whitespace-nowrap">
        {{
          row.days[col.abbr]?.time_range
            ? formatTimeRange(row.days[col.abbr].time_range)
            : `${formatTime(row.days[col.abbr]?.start_time)} - ${formatTime(row.days[col.abbr]?.end_time)}`
        }}
      </span>
      <!-- Edit pencil icon on hover -->
      <svg
        class="w-2.5 h-2.5 text-indigo-400 opacity-0 group-hover/cell:opacity-100 transition ml-auto shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="2.5"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Z"
        />
      </svg>
    </div>

    <!-- Off day cell — CLICKABLE (to assign a schedule) -->
    <div
      v-else
      class="h-8 rounded-lg bg-white/3 border border-transparent hover:bg-white/8 hover:border-white/15 cursor-pointer transition group/off flex items-center justify-center"
      :title="`Assign schedule to ${row.employee_name}`"
      @click="$emit('edit', row)"
    >
      <!-- Plus icon shown on hover -->
      <svg
        class="w-3 h-3 opacity-0 group-hover/off:opacity-40 transition"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="2.5"
        stroke="currentColor"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    </div>
  </td>
</template>

<script setup lang="ts">
import type { DashboardEmployee, DayHeader } from '@/api/admin/schedules.api'

defineProps<{
  row: DashboardEmployee
  dayHeaders: DayHeader[]
  index: number
}>()

// Emit 'edit' with the full employee row when any cell is clicked
defineEmits<{
  edit: [employee: DashboardEmployee]
}>()

// Format time to 12-hour with AM/PM (e.g., "09:00:00" → "9:00 AM")
function formatTime(time: string | null | undefined): string {
  if (!time) return ''
  // If already has AM/PM, return as is
  if (time.includes('AM') || time.includes('PM')) return time
  const [h, m] = time.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${String(m).padStart(2, '0')} ${ampm}`
}

// Format time range (e.g., "09:00 - 18:00" → "9:00 AM - 6:00 PM")
// Also handles already formatted ranges like "9:00 AM - 6:00 PM"
function formatTimeRange(timeRange: string | null | undefined): string {
  if (!timeRange) return ''
  // If already has AM/PM, return as is
  if (timeRange.includes('AM') || timeRange.includes('PM')) return timeRange
  const parts = timeRange.split(' - ')
  if (parts.length !== 2) return timeRange
  return `${formatTime(parts[0])} - ${formatTime(parts[1])}`
}
</script>
