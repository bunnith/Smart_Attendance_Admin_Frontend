<template>
  <div class="glass-card rounded-2xl p-6 space-y-4">
    <!-- Header -->
    <div class="flex items-center justify-between border-b border-white/8 pb-3">
      <div>
        <h2 class="text-base font-bold">Work Schedule</h2>
        <p class="text-xs opacity-40 mt-0.5">Assign a schedule template to this employee</p>
      </div>
      <span class="text-xs opacity-40">(Optional)</span>
    </div>

    <!-- Loading state -->
    <div v-if="loadingSchedules" class="flex items-center gap-2 opacity-40 py-2">
      <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
      </svg>
      <span class="text-sm">Loading schedules…</span>
    </div>

    <!-- No schedules -->
    <div v-else-if="!schedules.length" class="py-3">
      <p class="text-sm opacity-40">No schedules created yet.</p>
      <router-link
        to="/schedules"
        class="inline-flex items-center gap-1.5 mt-2 text-xs text-indigo-400 hover:text-indigo-300 transition"
      >
        <svg
          class="w-3.5 h-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Create a schedule first
      </router-link>
    </div>

    <!-- Picker -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <!-- Schedule dropdown -->
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5">
          Schedule Template
        </label>
        <select
          :value="modelValue.schedule_id"
          @change="onScheduleChange"
          class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 text-sm outline-none appearance-none text-inherit transition"
        >
          <option value="" class="bg-gray-900">— No schedule —</option>
          <option v-for="s in schedules" :key="s.id" :value="s.id" class="bg-gray-900">
            {{ s.name }} ({{ s.start_time }}–{{ s.end_time }})
          </option>
        </select>
      </div>

      <!-- Start Date -->
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5">
          Effective From
        </label>
        <input
          :value="modelValue.start_date"
          @input="
            emit('update:modelValue', {
              ...modelValue,
              start_date: ($event.target as HTMLInputElement).value,
            })
          "
          type="date"
          class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 text-sm outline-none text-inherit transition"
        />
      </div>

      <!-- Preview of selected schedule -->
      <div
        v-if="selectedSchedule"
        class="sm:col-span-2 p-3 rounded-xl bg-white/5 border border-white/10 space-y-2"
      >
        <div class="flex items-center justify-between">
          <p class="text-xs font-semibold opacity-60">Schedule Preview</p>
          <!-- Holiday-aware badge -->
          <span
            v-if="selectedSchedule.respect_holidays"
            class="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-400 text-[10px] font-semibold border border-amber-500/20"
          >
            ⚠ Holiday-aware
          </span>
        </div>

        <!-- Working days pills -->
        <div class="flex gap-1.5 flex-wrap">
          <span
            v-for="day in ALL_DAYS"
            :key="day"
            class="px-2 py-0.5 rounded text-[10px] font-bold"
            :class="
              selectedSchedule.working_days?.includes(day)
                ? 'bg-blue-600/30 text-blue-300 border border-blue-500/25'
                : 'bg-white/5 text-white/20 border border-white/8'
            "
            >{{ day }}</span
          >
        </div>

        <!-- Time + late info -->
        <p class="text-xs opacity-50">
          {{ selectedSchedule.start_time }} – {{ selectedSchedule.end_time }} &nbsp;·&nbsp; Late
          after {{ selectedSchedule.late_after_minutes }} min
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { scheduleAPI, type Schedule, type DayAbbr } from '@/api/admin/schedules.api'

const ALL_DAYS: DayAbbr[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// Props / emits
export interface SchedulePickerValue {
  schedule_id: number | ''
  start_date: string
}

const props = defineProps<{
  modelValue: SchedulePickerValue
}>()

const emit = defineEmits<{
  'update:modelValue': [val: SchedulePickerValue]
}>()

// State
const schedules = ref<Schedule[]>([])
const loadingSchedules = ref(false)

// Computed
const selectedSchedule = computed(
  () => schedules.value.find((s) => s.id === props.modelValue.schedule_id) ?? null,
)

// Handlers
function onScheduleChange(e: Event) {
  const val = (e.target as HTMLSelectElement).value
  emit('update:modelValue', {
    ...props.modelValue,
    schedule_id: val === '' ? '' : Number(val),
  })
}

// Load schedules on mount
onMounted(async () => {
  loadingSchedules.value = true
  try {
    const res = await scheduleAPI.getAll()
    schedules.value = res.data.data ?? res.data ?? []
  } catch {
    /* silently fail */
  } finally {
    loadingSchedules.value = false
  }
})
</script>
