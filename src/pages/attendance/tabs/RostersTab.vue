<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-bold">Rosters / Work Schedules</h2>
      <button
        @click="showCreateModal = true"
        class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-sm font-medium shadow-lg hover:shadow-teal-600/30 transition-all flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Add Schedule
      </button>
    </div>

    <!-- Week View -->
    <div class="glass-card rounded-2xl p-5">
      <div class="flex items-center justify-between mb-4">
        <div class="flex gap-2">
          <button @click="prevWeek" class="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition">
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15.75 19.5 8.25 12l7.5-7.5"
              />
            </svg>
          </button>
          <span class="px-4 py-2 text-sm font-medium">{{ weekLabel }}</span>
          <button @click="nextWeek" class="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition">
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-3 min-w-[150px]">Employee</th>
              <th v-for="day in weekDays" :key="day" class="text-center p-3 min-w-[100px]">
                {{ day }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="emp in rosterData" :key="emp.id" class="border-b border-white/5">
              <td class="p-3 font-medium">{{ emp.name }}</td>
              <td v-for="day in weekDays" :key="day" class="p-3 text-center">
                <span
                  v-if="emp.shifts[day]"
                  class="px-2 py-1 rounded-lg bg-teal-500/20 text-teal-300 text-xs"
                  >{{ emp.shifts[day] }}</span
                >
                <span v-else class="text-xs opacity-30">Off</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!rosterData.length" class="text-center text-sm opacity-40 py-8">
        No roster data. Add schedules to get started.
      </p>
    </div>

    <!-- Create Modal -->
    <Teleport to="body">
      <div v-if="showCreateModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="showCreateModal = false"
        ></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-md relative z-10">
          <h3 class="text-lg font-bold mb-4">Add Schedule</h3>
          <form @submit.prevent="showCreateModal = false" class="space-y-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Employee</label
              ><select
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
              >
                <option value="" disabled selected class="bg-gray-900">Select employee</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Day of Week</label
              ><select
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
              >
                <option v-for="d in weekDays" :key="d" class="bg-gray-900">{{ d }}</option>
              </select>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">Start Time</label
                ><input
                  type="time"
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
                />
              </div>
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">End Time</label
                ><input
                  type="time"
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
                />
              </div>
            </div>
            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                @click="showCreateModal = false"
                class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-6 py-2.5 rounded-xl bg-teal-600 text-white font-medium hover:bg-teal-500 transition shadow-lg"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const showCreateModal = ref(false)
const weekOffset = ref(0)
const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const weekLabel = computed(() => {
  const now = new Date()
  now.setDate(now.getDate() + weekOffset.value * 7 - now.getDay() + 1)
  const start = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  now.setDate(now.getDate() + 6)
  const end = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  return `${start} – ${end}`
})

function prevWeek() {
  weekOffset.value--
}
function nextWeek() {
  weekOffset.value++
}

const rosterData = ref<{ id: number; name: string; shifts: Record<string, string> }[]>([])
</script>
