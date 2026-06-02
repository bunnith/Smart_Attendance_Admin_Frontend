<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="close" />

        <div
          class="glass-card rounded-2xl w-full max-w-3xl relative z-10 shadow-2xl flex flex-col max-h-[90vh]"
        >
          <!-- Header -->
          <div
            class="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0"
          >
            <div class="flex items-center gap-3">
              <div
                class="w-9 h-9 rounded-xl bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center"
              >
                <svg
                  class="w-4 h-4 text-indigo-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
                  />
                </svg>
              </div>
              <div>
                <h3 class="text-base font-bold">Edit Group</h3>
                <p class="text-xs opacity-50 mt-0.5">Apply schedule to multiple employees</p>
              </div>
            </div>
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

          <!-- Body -->
          <div class="overflow-y-auto flex-1 px-6 py-5 space-y-5">
            <!-- Week Preview -->
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-2">
                Preview
              </p>
              <div class="grid grid-cols-7 gap-1.5">
                <div v-for="day in ALL_DAYS" :key="day" class="flex flex-col items-center gap-1">
                  <span
                    class="text-[10px] font-bold uppercase"
                    :class="['Sat', 'Sun'].includes(day) ? 'text-red-400' : 'opacity-40'"
                  >
                    {{ day }}
                  </span>
                  <div
                    class="w-full rounded-lg py-2 text-center text-[9px] font-semibold border"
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

            <!-- Select Employees -->
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider opacity-50 mb-2">
                Select Employees <span class="text-red-400">*</span>
              </label>

              <!-- Selected chips -->
              <div
                class="min-h-[44px] px-3 py-2 rounded-xl bg-white/10 border border-white/20 focus-within:border-white/40 transition flex flex-wrap gap-1.5 cursor-text"
                @click="searchFocused = true"
              >
                <span
                  v-for="emp in selectedEmployees"
                  :key="emp.id"
                  class="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 text-xs font-medium"
                >
                  {{ emp.name }}
                  <button
                    type="button"
                    @click.stop="removeEmployee(emp.id)"
                    class="hover:text-red-400 transition"
                  >
                    ×
                  </button>
                </span>
                <input
                  v-model="search"
                  ref="searchInput"
                  placeholder="Search employees…"
                  class="flex-1 min-w-[120px] bg-transparent outline-none text-sm py-0.5"
                  @focus="searchFocused = true"
                  @blur="setTimeout(() => (searchFocused = false), 150)"
                />
              </div>

              <!-- Dropdown -->
              <div
                v-if="searchFocused && filteredEmployees.length"
                class="mt-1 rounded-xl bg-gray-900 border border-white/15 shadow-xl overflow-hidden max-h-48 overflow-y-auto"
              >
                <button
                  v-for="emp in filteredEmployees"
                  :key="emp.id"
                  type="button"
                  @mousedown.prevent="toggleEmployee(emp)"
                  class="w-full text-left px-4 py-2.5 text-sm hover:bg-white/10 transition flex items-center justify-between"
                  :class="isSelected(emp.id) ? 'bg-indigo-600/20 text-indigo-300' : ''"
                >
                  <span>{{ emp.name }}</span>
                  <span v-if="emp.staff_id" class="text-xs opacity-40 font-mono">{{
                    emp.staff_id
                  }}</span>
                  <svg
                    v-if="isSelected(emp.id)"
                    class="w-4 h-4 text-indigo-400 ml-2 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2.5"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="m4.5 12.75 6 6 9-13.5"
                    />
                  </svg>
                </button>
              </div>

              <p
                v-if="!selectedEmployees.length && showValidation"
                class="text-xs text-red-400 mt-1"
              >
                Please select at least one employee.
              </p>
            </div>

            <!-- Flexible / Standard toggle -->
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
              <label class="flex items-center gap-2 cursor-pointer" @click="setStandard()">
                <input
                  type="radio"
                  :checked="!isFlexible"
                  class="w-4 h-4 accent-indigo-500"
                  readonly
                />
                <span class="text-sm font-medium">Standard</span>
                <span class="text-xs opacity-40">(all days use same time)</span>
              </label>
            </div>

            <!-- Per-day cards -->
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
                <div
                  class="flex items-center justify-between px-4 py-3 border-b"
                  :class="form[day]?.is_work_day ? 'border-indigo-500/20' : 'border-white/8'"
                >
                  <div class="flex items-center gap-2">
                    <div
                      class="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold"
                      :class="
                        ['Sat', 'Sun'].includes(day)
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-indigo-500/20 text-indigo-400'
                      "
                    >
                      {{ day.charAt(0) }}
                    </div>
                    <span class="text-sm font-semibold">{{ DAY_LABELS[day] }}</span>
                  </div>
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
                <Transition name="slide">
                  <div v-if="form[day]?.is_work_day" class="px-4 py-3 grid grid-cols-2 gap-3">
                    <div>
                      <label
                        class="block text-[10px] font-semibold uppercase tracking-wide opacity-50 mb-1"
                        >Start Time <span class="text-red-400">*</span></label
                      >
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
                        >End Time <span class="text-red-400">*</span></label
                      >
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

            <p v-if="errorMsg" class="text-xs text-red-400 bg-red-500/10 rounded-lg px-3 py-2">
              {{ errorMsg }}
            </p>
          </div>

          <!-- Footer -->
          <div
            class="px-6 py-4 border-t border-white/10 flex items-center justify-between shrink-0"
          >
            <button
              @click="resetToDefault"
              class="px-4 py-2 rounded-xl bg-white/8 border border-white/15 text-xs font-medium hover:bg-white/15 transition opacity-60 hover:opacity-100"
            >
              Reset to Default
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
                :disabled="saving"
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
import { ref, computed, watch } from 'vue'
import { groupScheduleOverrideAPI } from '@/api/admin/groupScheduleOverride.api'
import { useDayScheduleForm, ALL_DAYS, DAY_LABELS } from '@/composables/useDayScheduleForm'

interface Employee {
  id: number
  name: string
  staff_id?: string | null
  department?: string | null
}

const props = defineProps<{
  modelValue: boolean
  employees: Employee[]
}>()

const emit = defineEmits<{
  'update:modelValue': [val: boolean]
  saved: []
}>()

// Day schedule form
const {
  isFlexible,
  form,
  toggleWorkDay,
  setStandard,
  resetToDefault,
  getPayload,
  formatTimeShort,
  getPreviewClass,
} = useDayScheduleForm()

// Employee multi-select
const selectedEmployees = ref<Employee[]>([])
const search = ref('')
const searchFocused = ref(false)
const searchInput = ref<HTMLInputElement | null>(null)
const showValidation = ref(false)

const filteredEmployees = computed(() =>
  props.employees
    .filter(
      (e) =>
        !isSelected(e.id) &&
        (e.name.toLowerCase().includes(search.value.toLowerCase()) ||
          (e.staff_id ?? '').toLowerCase().includes(search.value.toLowerCase())),
    )
    .slice(0, 20),
)

function isSelected(id: number) {
  return selectedEmployees.value.some((e) => e.id === id)
}
function toggleEmployee(emp: Employee) {
  if (isSelected(emp.id)) removeEmployee(emp.id)
  else selectedEmployees.value.push(emp)
  search.value = ''
}
function removeEmployee(id: number) {
  selectedEmployees.value = selectedEmployees.value.filter((e) => e.id !== id)
}

// Reset selection when modal opens
watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      selectedEmployees.value = []
      search.value = ''
      showValidation.value = false
      resetToDefault()
    }
  },
)

// Save
const saving = ref(false)
const errorMsg = ref<string | null>(null)

async function save() {
  showValidation.value = true
  if (!selectedEmployees.value.length) return
  errorMsg.value = null
  saving.value = true
  try {
    const userIds = selectedEmployees.value.map((e) => e.id)
    await groupScheduleOverrideAPI.applyToEmployees(userIds, getPayload())
    emit('saved')
    close()
  } catch (e: any) {
    errorMsg.value = e?.response?.data?.message ?? 'Failed to save schedule'
  } finally {
    saving.value = false
  }
}

function close() {
  emit('update:modelValue', false)
}

function setTimeout(fn: () => void, ms: number) {
  window.setTimeout(fn, ms)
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
