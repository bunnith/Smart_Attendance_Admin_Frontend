<template>
  <!-- # -->
  <td class="px-4 py-3 text-xs opacity-40 font-mono">{{ index }}</td>

  <!-- Employee info -->
  <td class="px-4 py-3">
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
        <p class="font-semibold text-sm truncate">{{ row.employee_name }}</p>
        <p class="text-[11px] opacity-50 truncate">
          <span v-if="row.staff_id">{{ row.staff_id }} | </span>
          <span>{{ row.gender ?? '' }}</span>
          <span v-if="row.department"> · {{ row.department }}</span>
        </p>
      </div>
    </div>
  </td>

  <!-- Day cells -->
  <td
    v-for="col in dayHeaders"
    :key="col.abbr"
    class="px-2 py-3 text-center"
    :class="col.is_weekend ? 'bg-white/2' : ''"
  >
    <!-- Holiday cell -->
    <div
      v-if="row.days[col.abbr]?.type === 'holiday'"
      class="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20"
      :title="row.days[col.abbr]?.holiday_name ?? 'Holiday'"
    >
      <span class="text-amber-400 text-[10px] font-medium truncate max-w-[90px]">
        {{ row.days[col.abbr]?.holiday_name ?? 'Holiday' }}
      </span>
    </div>

    <!-- Workday cell -->
    <div
      v-else-if="row.days[col.abbr]?.type === 'workday'"
      class="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/15"
    >
      <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0"></span>
      <span class="text-[11px] text-indigo-300 font-medium whitespace-nowrap">
        {{
          row.days[col.abbr]?.time_range ??
          `${row.days[col.abbr]?.start_time} - ${row.days[col.abbr]?.end_time}`
        }}
      </span>
    </div>

    <!-- Off day cell -->
    <div v-else class="h-8 rounded-lg bg-white/3"></div>
  </td>
</template>

<script setup lang="ts">
import type { DashboardEmployee, DayHeader } from '@/api/admin/schedules.api'

defineProps<{
  row: DashboardEmployee
  dayHeaders: DayHeader[]
  index: number
}>()
</script>
