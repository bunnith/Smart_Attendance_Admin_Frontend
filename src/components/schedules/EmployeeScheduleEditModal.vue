<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="close" />

        <div
          class="glass-card rounded-2xl w-full max-w-3xl relative z-10 shadow-2xl flex flex-col max-h-[90vh]"
        >
          <!-- ── Header ── -->
          <div
            class="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0"
          >
            <div class="flex items-center gap-3">
              <div
                class="w-10 h-10 rounded-full bg-indigo-600/40 border border-indigo-500/30 flex items-center justify-center text-sm font-bold shrink-0"
              >
                {{ employeeData?.employee?.name?.charAt(0)?.toUpperCase() ?? '?' }}
              </div>
              <div>
                <h3 class="text-base font-bold leading-tight">
                  {{ employeeData?.employee?.name ?? employee?.employee_name }}
                </h3>
                <p class="text-xs opacity-50 mt-0.5">
                  <span v-if="employeeData?.employee?.position ?? employee?.position">
                    {{ employeeData?.employee?.position ?? employee?.position }}
                  </span>
                  <span v-if="employeeData?.employee?.department ?? employee?.department">
                    · {{ employeeData?.employee?.department ?? employee?.department }}
                  </span>
                </p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <!-- Template badge -->
              <span
                v-if="employeeData?.template"
                class="px-2.5 py-1 rounded-lg bg-white/8 border border-white/15 text-xs opacity-60"
              >
                Template: {{ employeeData.template.name }}
              </span>
              <button
                @click="close"
                class="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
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

          <!-- ── Body (scrollable) ── -->
          <div class="overflow-y-auto flex-1 px-6 py-5 space-y-5">
            <!-- Loading -->
            <div v-if="loading" class="flex items-center justify-center py-12 opacity-40">
              <svg class="w-6 h-6 animate-spin mr-3" fill="none" viewBox="0 0 24 24">
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                />
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Loading schedule…
            </div>

            <template v-else>
              <!-- ── Week preview ── -->
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-2">
                  Preview
                </p>
                <div class="grid grid-cols-7 gap-1.5">
                  <div v-for="day in ALL_DAYS" :key="day" class="flex flex-col items-center gap-1">
                    <span
                      class="text-[10px] font-bold uppercase"
                      :class="isWeekend(day) ? 'text-red-400' : 'opacity-40'"
                    >
                      {{ day }}
                    </span>
                    <div
                      class="w-full rounded-lg py-2 text-center text-[9px] font-semibold leading-tight border"
                      :class="getPreviewClass(day)"
                    >
                      <template v-if="form[day]?.is_work_day">
                        <span class="opacity-80 block">{{
                          formatTimeShort(form[day].start_time)
                        }}</span>
                        <span class="opacity-80 block">{{
                          formatTimeShort(form[day].end_time)
                        }}</span>
                      </template>
                      <template v-else>
                        <span class="opacity-20">Off</span>
                      </template>
                    </div>
                  </div>
                </div>
              </div>

              <!-- ── Flexible / Standard toggle ── -->
              <div class="flex items-center gap-4">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    v-model="isFlexible"
                    class="w-4 h-4 rounded accent-indigo-500"
                  />
                  <span class="text-sm font-medium">Flexible</span>
                  <span class="text-xs opacity-40">(each day has its own time)</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer" @click="setStandard">
                  <input
                    type="radio"
                    :checked="!isFlexible"
                    class="w-4 h-4 accent-indigo-500"
                    readonly
                  />
                  <span class="text-sm font-medium">Standard</span>
                  <span class="text-xs opacity-40">(all days use template times)</span>
                </label>
              </div>

              <!-- ── Per-day cards ── -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  v-for="day in ALL_DAYS"
                  :key="day"
                  class="rounded-xl border transition"
                  :class="
                    form[day]?.is_work_day
                      ? 'bg-white/5 border-indigo-500/30'
                      : 'bg-white/3 border-white/8 opacity-60'
                  "
                >
                  <!-- Day header -->
                  <div
                    class="flex items-center justify-between px-4 py-3 border-b"
                    :class="form[day]?.is_work_day ? 'border-indigo-500/20' : 'border-white/8'"
                  >
                    <!-- Day name with colored icon -->
                    <div class="flex items-center gap-2">
                      <div
                        class="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold"
                        :class="
                          isWeekend(day)
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-indigo-500/20 text-indigo-400'
                        "
                      >
                        {{ day.charAt(0) }}
                      </div>
                      <span class="text-sm font-semibold">{{ DAY_LABELS[day] }}</span>
                      <!-- Override badge -->
                      <span
                        v-if="employeeData?.days?.[day]?.source === 'override'"
                        class="px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-400 text-[9px] font-bold"
                        >Custom</span
                      >
                    </div>

                    <!-- Work toggle -->
                    <label class="flex items-center gap-2 cursor-pointer">
                      <span class="text-xs opacity-50">Work</span>
                      <div
                        class="relative w-9 h-5 rounded-full transition-colors cursor-pointer"
                        :class="form[day]?.is_work_day ? 'bg-indigo-500' : 'bg-white/20'"
                        @click="toggleWorkDay(day)"
                      >
                        <div
                          class="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform"
                          :class="form[day]?.is_work_day ? 'translate-x-4' : 'translate-x-0'"
                        />
                      </div>
                    </label>
                  </div>

                  <!-- Time inputs (shown only when work day is ON) -->
                  <Transition name="slide">
                    <div v-if="form[day]?.is_work_day" class="px-4 py-3 grid grid-cols-2 gap-3">
                      <div>
                        <label
                          class="block text-[10px] font-semibold uppercase tracking-wide opacity-50 mb-1"
                        >
                          Start Time <span class="text-red-400">*</span>
                        </label>
                        <input
                          v-model="form[day].start_time"
                          type="time"
                          :disabled="!isFlexible"
                          class="w-full px-3 py-2 rounded-lg bg-white/8 border border-white/15 text-sm outline-none text-inherit transition focus:border-white/40"
                          :class="!isFlexible ? 'opacity-50 cursor-not-allowed' : ''"
                        />
                      </div>
                      <div>
                        <label
                          class="block text-[10px] font-semibold uppercase tracking-wide opacity-50 mb-1"
                        >
                          End Time <span class="text-red-400">*</span>
                        </label>
                        <input
                          v-model="form[day].end_time"
                          type="time"
                          :disabled="!isFlexible"
                          class="w-full px-3 py-2 rounded-lg bg-white/8 border border-white/15 text-sm outline-none text-inherit transition focus:border-white/40"
                          :class="!isFlexible ? 'opacity-50 cursor-not-allowed' : ''"
                        />
                      </div>
                    </div>
                  </Transition>
                </div>
              </div>

              <!-- Error -->
              <p v-if="errorMsg" class="text-xs text-red-400 bg-red-500/10 rounded-lg px-3 py-2">
                {{ errorMsg }}
              </p>
            </template>
          </div>

          <!-- ── Footer ── -->
          <div
            class="px-6 py-4 border-t border-white/10 flex items-center justify-between shrink-0"
          >
            <button
              @click="clearOverrides"
              :disabled="saving"
              class="px-4 py-2 rounded-xl bg-white/8 border border-white/15 text-xs font-medium hover:bg-white/15 transition opacity-60 hover:opacity-100"
              title="Reset to template defaults"
            >
              Reset to Template
            </button>
            <div class="flex items-center gap-3">
              <button
                @click="close"
                class="px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-sm font-medium hover:bg-white/20 transition"
              >
                Close
              </button>
              <button
                @click="save"
                :disabled="saving || loading"
                class="flex items-center gap-2 px-6 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-sm font-semibold transition"
              >
                <svg v-if="saving" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                  />
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                <svg
                  v-else
                  class="w-4 h-4"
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
                {{ saving ? 'Saving…' : 'Save changes' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import {
  scheduleOverrideAPI,
  type EmployeeScheduleOverrideResponse,
  type DayOverride,
} from '@/api/admin/scheduleOverride.api'
import type { DashboardEmployee } from '@/api/admin/schedules.api'

// Constants
const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const DAY_LABELS: Record<string, string> = {
  Mon: 'Monday',
  Tue: 'Tuesday',
  Wed: 'Wednesday',
  Thu: 'Thursday',
  Fri: 'Friday',
  Sat: 'Saturday',
  Sun: 'Sunday',
}

// Props / emits
const props = defineProps<{
  modelValue: boolean
  employee: DashboardEmployee | null
}>()

const emit = defineEmits<{
  'update:modelValue': [val: boolean]
  saved: []
}>()

// State
const loading = ref(false)
const saving = ref(false)
const errorMsg = ref<string | null>(null)
const isFlexible = ref(true)
const employeeData = ref<EmployeeScheduleOverrideResponse | null>(null)

// Per-day form — 7 days each with is_work_day, start_time, end_time
const form = reactive<Record<string, DayOverride>>(
  Object.fromEntries(
    ALL_DAYS.map((d) => [d, { is_work_day: false, start_time: '08:00', end_time: '17:00' }]),
  ),
)

// Load data when employee changes
watch(
  () => props.employee,
  async (emp) => {
    if (!emp || !props.modelValue) return
    await loadSchedule(emp.employee_id)
  },
  { immediate: false },
)

watch(
  () => props.modelValue,
  async (open) => {
    if (open && props.employee) {
      await loadSchedule(props.employee.employee_id)
    }
  },
)

async function loadSchedule(userId: number) {
  loading.value = true
  errorMsg.value = null
  try {
    const res = await scheduleOverrideAPI.get(userId)
    employeeData.value = res.data

    // Populate form from merged days (override takes priority, then template)
    for (const day of ALL_DAYS) {
      const d = res.data.days[day]
      form[day] = {
        is_work_day: d?.is_work_day ?? false,
        start_time: d?.start_time ?? '08:00',
        end_time: d?.end_time ?? '17:00',
      }
    }

    // Detect if flexible (any day has different times from the template)
    const tpl = res.data.template
    if (tpl) {
      const allSameAsTemplate = ALL_DAYS.every((day) => {
        const d = form[day]
        if (!d.is_work_day) return true
        return d.start_time === tpl.start_time && d.end_time === tpl.end_time
      })
      isFlexible.value = !allSameAsTemplate
    }
  } catch (e: any) {
    errorMsg.value = e?.response?.data?.message ?? 'Failed to load schedule'
  } finally {
    loading.value = false
  }
}

// Toggle work day
function toggleWorkDay(day: string) {
  form[day].is_work_day = !form[day].is_work_day
  // When turning a day ON, fill with template defaults if empty
  if (form[day].is_work_day && (!form[day].start_time || !form[day].end_time)) {
    const tpl = employeeData.value?.template
    form[day].start_time = tpl?.start_time ?? '08:00'
    form[day].end_time = tpl?.end_time ?? '17:00'
  }
}

// Standard mode — copy template time to all work days
function setStandard() {
  isFlexible.value = false
  const tpl = employeeData.value?.template
  if (!tpl) return
  for (const day of ALL_DAYS) {
    if (form[day].is_work_day) {
      form[day].start_time = tpl.start_time
      form[day].end_time = tpl.end_time
    }
  }
}

// Save
async function save() {
  if (!props.employee) return
  errorMsg.value = null
  saving.value = true
  try {
    // Build payload — only send days that differ from template OR are off
    const payload: Record<string, DayOverride> = {}
    for (const day of ALL_DAYS) {
      payload[day] = {
        is_work_day: form[day].is_work_day,
        start_time: form[day].is_work_day ? (form[day].start_time ?? null) : null,
        end_time: form[day].is_work_day ? (form[day].end_time ?? null) : null,
      }
    }

    await scheduleOverrideAPI.save(props.employee.employee_id, payload)
    emit('saved')
    close()
  } catch (e: any) {
    errorMsg.value = e?.response?.data?.message ?? 'Failed to save schedule'
  } finally {
    saving.value = false
  }
}

// Clear overrides — revert to template
async function clearOverrides() {
  if (!props.employee) return
  if (!confirm('Reset this employee to template defaults? All custom times will be removed.'))
    return
  saving.value = true
  try {
    await scheduleOverrideAPI.clearOverrides(props.employee.employee_id)
    emit('saved')
    close()
  } catch (e: any) {
    errorMsg.value = e?.response?.data?.message ?? 'Failed to reset'
  } finally {
    saving.value = false
  }
}

// Helpers
function close() {
  emit('update:modelValue', false)
}

function isWeekend(day: string): boolean {
  return day === 'Sat' || day === 'Sun'
}

function formatTimeShort(time: string | null | undefined): string {
  if (!time) return ''
  const [h, m] = time.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${String(m).padStart(2, '0')} ${ampm}`
}

function getPreviewClass(day: string): string {
  if (!form[day]?.is_work_day) {
    return isWeekend(day)
      ? 'bg-red-500/5 border-red-500/10 text-red-400/30'
      : 'bg-white/3 border-white/5'
  }
  return 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300'
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition:
    opacity 0.2s,
    transform 0.2s;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(0.97);
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.15s ease;
  overflow: hidden;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  max-height: 0;
}
.slide-enter-to,
.slide-leave-from {
  opacity: 1;
  max-height: 200px;
}
</style>
