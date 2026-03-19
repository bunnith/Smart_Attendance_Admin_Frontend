<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="$emit('update:modelValue', false)"
        />

        <div class="glass-card rounded-2xl p-6 w-full max-w-md relative z-10 shadow-2xl">
          <div class="flex items-center justify-between mb-5">
            <h3 class="text-base font-bold">Assign Schedule to Employee</h3>
            <button
              @click="$emit('update:modelValue', false)"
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

          <form @submit.prevent="submit" class="space-y-4">
            <!-- Employee ID input -->
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60"
                >Employee ID <span class="text-red-400">*</span></label
              >
              <input
                v-model.number="form.user_id"
                type="number"
                min="1"
                placeholder="Enter employee ID"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 text-sm outline-none transition"
              />
            </div>

            <!-- Schedule picker -->
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60"
                >Schedule <span class="text-red-400">*</span></label
              >
              <select
                v-model.number="form.schedule_id"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 text-sm outline-none appearance-none text-inherit"
              >
                <option value="" disabled class="bg-gray-900">Select schedule</option>
                <option v-for="s in schedules" :key="s.id" :value="s.id" class="bg-gray-900">
                  {{ s.name }} — {{ s.start_time }}–{{ s.end_time }}
                </option>
              </select>
            </div>

            <!-- Preview selected schedule's working days -->
            <div
              v-if="selectedSchedule"
              class="p-3 rounded-xl bg-white/5 border border-white/10 text-xs space-y-2"
            >
              <p class="font-semibold opacity-70">Schedule Preview</p>
              <div class="flex gap-1.5 flex-wrap">
                <span
                  v-for="day in ALL_DAYS"
                  :key="day"
                  class="px-2 py-0.5 rounded text-[10px] font-bold"
                  :class="
                    selectedSchedule.working_days?.includes(day)
                      ? 'bg-blue-600/30 text-blue-300'
                      : 'bg-white/5 text-white/20'
                  "
                  >{{ day }}</span
                >
              </div>
              <p class="opacity-50">
                {{ selectedSchedule.time_range }}
                · Late after {{ selectedSchedule.late_after_minutes }} min
              </p>
              <p v-if="selectedSchedule.respect_holidays" class="text-amber-400">
                ⚠ Confirmed holidays will override this schedule
              </p>
            </div>

            <!-- Dates -->
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60"
                  >Start Date <span class="text-red-400">*</span></label
                >
                <input
                  v-model="form.start_date"
                  type="date"
                  required
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 text-sm outline-none transition text-inherit"
                />
              </div>
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">End Date (optional)</label>
                <input
                  v-model="form.end_date"
                  type="date"
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 text-sm outline-none transition text-inherit"
                />
              </div>
            </div>

            <!-- Error -->
            <p v-if="error" class="text-xs text-red-400 bg-red-500/10 rounded-lg px-3 py-2">
              {{ error }}
            </p>

            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                @click="$emit('update:modelValue', false)"
                class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="saving"
                class="px-6 py-2.5 rounded-xl bg-teal-600 text-white font-medium hover:bg-teal-500 transition shadow-lg disabled:opacity-50"
              >
                {{ saving ? 'Assigning…' : 'Assign' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { scheduleAPI, type Schedule, type DayAbbr } from '@/api/admin/schedules.api'

const ALL_DAYS: DayAbbr[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const props = defineProps<{
  modelValue: boolean
  schedules: Schedule[]
}>()

const emit = defineEmits<{
  'update:modelValue': [val: boolean]
  assigned: []
}>()

const form = reactive({
  user_id: null as number | null,
  schedule_id: '' as number | '',
  start_date: '',
  end_date: '',
})
const saving = ref(false)
const error = ref<string | null>(null)

const selectedSchedule = computed(
  () => props.schedules.find((s) => s.id === form.schedule_id) ?? null,
)

async function submit() {
  if (!form.user_id || !form.schedule_id || !form.start_date) {
    error.value = 'Employee ID, Schedule, and Start Date are required.'
    return
  }
  saving.value = true
  error.value = null
  try {
    const payload: any = {
      user_id: form.user_id,
      schedule_id: form.schedule_id,
      start_date: form.start_date,
    }
    if (form.end_date) payload.end_date = form.end_date
    await scheduleAPI.assign(payload)
    emit('update:modelValue', false)
    emit('assigned')
    Object.assign(form, { user_id: null, schedule_id: '', start_date: '', end_date: '' })
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Failed to assign schedule'
  } finally {
    saving.value = false
  }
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
  transform: scale(0.96);
}
</style>
