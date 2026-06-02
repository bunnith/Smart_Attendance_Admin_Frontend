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
                class="w-9 h-9 rounded-xl bg-blue-600/30 border border-blue-500/30 flex items-center justify-center"
              >
                <svg
                  class="w-4 h-4 text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z"
                  />
                </svg>
              </div>
              <div>
                <h3 class="text-base font-bold">Group By Department</h3>
                <p class="text-xs opacity-50 mt-0.5">
                  Apply schedule to all employees in a department
                </p>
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

            <!-- Select Department -->
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider opacity-50 mb-2">
                Select Department <span class="text-red-400">*</span>
              </label>
              <select
                v-model="selectedDepartmentId"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 text-sm outline-none appearance-none text-inherit transition"
              >
                <option value="" class="bg-gray-900">— Select a department —</option>
                <option
                  v-for="dept in departments"
                  :key="dept.id"
                  :value="dept.id"
                  class="bg-gray-900"
                >
                  {{ dept.name }}
                  <span v-if="dept.employees_count"> ({{ dept.employees_count }} employees)</span>
                </option>
              </select>

              <!-- Dept employee count hint -->
              <p v-if="selectedDept" class="text-xs opacity-50 mt-1.5 flex items-center gap-1.5">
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
                    d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
                  />
                </svg>
                This will apply to all {{ selectedDept.employees_count }} active employee(s) in
                <strong>{{ selectedDept.name }}</strong>
              </p>

              <p v-if="!selectedDepartmentId && showValidation" class="text-xs text-red-400 mt-1">
                Please select a department.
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
                class="flex items-center gap-2 px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-sm font-semibold transition"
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

interface Department {
  id: number
  name: string
  employees_count?: number
}

const props = defineProps<{
  modelValue: boolean
  departments: Department[]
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

// Department select
const selectedDepartmentId = ref<number | ''>('')
const showValidation = ref(false)

const selectedDept = computed(
  () => props.departments.find((d) => d.id === selectedDepartmentId.value) ?? null,
)

// Reset when modal opens
watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      selectedDepartmentId.value = ''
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
  if (!selectedDepartmentId.value) return
  errorMsg.value = null
  saving.value = true
  try {
    await groupScheduleOverrideAPI.applyToDepartment(
      selectedDepartmentId.value as number,
      getPayload(),
    )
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
