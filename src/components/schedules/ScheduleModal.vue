<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="$emit('update:modelValue', false)"
        />

        <div class="glass-card rounded-2xl p-6 w-full max-w-lg relative z-10 shadow-2xl">
          <!-- Header -->
          <div class="flex items-center justify-between mb-5">
            <h3 class="text-base font-bold">
              {{ editingId ? 'Edit Schedule' : 'Add Schedule' }}
            </h3>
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
            <!-- Name -->
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60"
                >Schedule Name <span class="text-red-400">*</span></label
              >
              <input
                v-model="form.name"
                placeholder="e.g. Standard (9–17)"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border text-sm outline-none transition"
                :class="errors.name ? 'border-red-500/60' : 'border-white/20 focus:border-white/40'"
              />
              <p v-if="errors.name" class="text-xs text-red-400 mt-1">{{ errors.name }}</p>
            </div>

            <!-- Description -->
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Description</label>
              <input
                v-model="form.description"
                placeholder="Optional description"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 text-sm outline-none transition"
              />
            </div>

            <!-- Time -->
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60"
                  >Start Time <span class="text-red-400">*</span></label
                >
                <input
                  v-model="form.start_time"
                  type="time"
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 text-sm outline-none transition text-inherit"
                />
              </div>
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60"
                  >End Time <span class="text-red-400">*</span></label
                >
                <input
                  v-model="form.end_time"
                  type="time"
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 text-sm outline-none transition text-inherit"
                />
              </div>
            </div>

            <!-- Grace periods -->
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">Late After (min)</label>
                <input
                  v-model.number="form.late_after_minutes"
                  type="number"
                  min="0"
                  max="120"
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 text-sm outline-none transition"
                />
              </div>
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">Early Go (min)</label>
                <input
                  v-model.number="form.early_go_minutes"
                  type="number"
                  min="0"
                  max="120"
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 text-sm outline-none transition"
                />
              </div>
            </div>

            <!-- Working Days -->
            <div>
              <label class="block text-xs font-medium mb-2 opacity-60">
                Working Days <span class="text-red-400">*</span>
              </label>
              <div class="flex gap-2 flex-wrap">
                <button
                  v-for="day in ALL_DAYS"
                  :key="day"
                  type="button"
                  @click="toggleDay(day)"
                  class="px-3 py-1.5 rounded-lg text-xs font-semibold border transition"
                  :class="
                    form.working_days.includes(day)
                      ? 'bg-blue-600/30 border-blue-500/50 text-blue-300'
                      : 'bg-white/5 border-white/15 text-white/40 hover:border-white/30'
                  "
                >
                  {{ day }}
                </button>
              </div>
              <p v-if="errors.working_days" class="text-xs text-red-400 mt-1">
                {{ errors.working_days }}
              </p>
            </div>

            <!-- Respect Holidays Toggle -->
            <label class="flex items-center gap-3 cursor-pointer group">
              <div
                class="relative w-10 h-5 rounded-full transition-colors duration-200"
                :class="form.respect_holidays ? 'bg-amber-500' : 'bg-white/20'"
                @click="form.respect_holidays = !form.respect_holidays"
              >
                <div
                  class="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200"
                  :class="form.respect_holidays ? 'translate-x-5' : 'translate-x-0'"
                />
              </div>
              <div>
                <p class="text-sm font-medium">Respect Holidays</p>
                <p class="text-xs opacity-50">When on, confirmed holidays override this schedule</p>
              </div>
              <!-- Holiday icon badge -->
              <span
                v-if="form.respect_holidays"
                class="ml-auto px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-400 text-[10px] font-medium border border-amber-500/20"
              >
                Priority 1
              </span>
            </label>

            <!-- Actions -->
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
                class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition shadow-lg disabled:opacity-50"
              >
                {{ saving ? 'Saving…' : editingId ? 'Update' : 'Create' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { type Schedule, type DayAbbr } from '@/api/admin/schedules.api'
import { useScheduleForm, ALL_DAYS } from '@/composables/useSchedules'

const props = defineProps<{
  modelValue: boolean
  editingSchedule: Schedule | null
}>()

const emit = defineEmits<{
  'update:modelValue': [val: boolean]
  saved: []
}>()

const { form, errors, saving, reset, populate, toggleDay, validate } = useScheduleForm()

// Populate form when editing
watch(
  () => props.editingSchedule,
  (s) => {
    if (s) populate(s)
    else reset()
  },
  { immediate: true },
)

const editingId = computed(() => props.editingSchedule?.id ?? null)

import { computed } from 'vue'
import { useSchedules } from '@/composables/useSchedules'

const { createSchedule, updateSchedule } = useSchedules()

async function submit() {
  if (!validate()) return
  saving.value = true
  try {
    if (editingId.value) {
      await updateSchedule(editingId.value, { ...form })
    } else {
      await createSchedule({ ...form })
    }
    emit('update:modelValue', false)
    emit('saved')
  } catch (e: any) {
    const msg = e?.response?.data?.message ?? 'Something went wrong'
    errors.name = msg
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
