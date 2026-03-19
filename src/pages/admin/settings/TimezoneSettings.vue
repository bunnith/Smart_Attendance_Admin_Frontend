<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center gap-3 mb-6">
      <div
        class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center"
      >
        <svg
          class="w-5 h-5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          />
        </svg>
      </div>
      <div>
        <h3 class="text-lg font-bold">Timezone Settings</h3>
        <p class="text-sm opacity-60">Set the default timezone for your application</p>
      </div>
    </div>

    <div
      v-if="successMessage"
      class="mb-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2"
    >
      <svg
        class="w-4 h-4 flex-shrink-0"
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
      {{ successMessage }}
    </div>

    <!-- Live Clock -->
    <div class="glass-card rounded-xl p-6 text-center mb-6 bg-white/5">
      <div class="text-4xl font-bold font-mono tracking-wider mb-1">{{ currentTime }}</div>
      <div class="text-sm opacity-60">{{ currentDate }}</div>
      <div class="text-xs opacity-40 mt-1">{{ selectedTimezone || 'No timezone selected' }}</div>
    </div>

    <div class="space-y-4">
      <!-- Timezone Search -->
      <div>
        <label class="block text-xs font-medium mb-1 opacity-60">Search Timezone</label>
        <input
          v-model="search"
          type="text"
          placeholder="Type to search timezones..."
          class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm placeholder:opacity-40"
        />
      </div>

      <!-- Timezone Select -->
      <div>
        <label class="block text-xs font-medium mb-1 opacity-60">Timezone</label>
        <select
          v-model="selectedTimezone"
          class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
        >
          <option value="" disabled>Select a timezone</option>
          <option
            v-for="tz in filteredTimezones"
            :key="tz.value"
            :value="tz.value"
            class="bg-gray-900 text-white"
          >
            {{ tz.label }}
          </option>
        </select>
      </div>

      <!-- Quick Select -->
      <div>
        <p class="text-xs font-medium mb-2 opacity-60">Quick Select</p>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="q in quickTimezones"
            :key="q.value"
            @click="selectedTimezone = q.value"
            :class="
              selectedTimezone === q.value
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-white/10 border-white/20 hover:bg-white/20'
            "
            class="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all"
          >
            {{ q.label }}
          </button>
        </div>
      </div>
    </div>

    <div class="flex justify-end mt-6">
      <button
        @click="save"
        :disabled="saving"
        class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium shadow-lg hover:shadow-blue-600/30 transition-all flex items-center gap-2 disabled:opacity-50"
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
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
        Save Timezone
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const search = ref('')
const selectedTimezone = ref('UTC')
const saving = ref(false)
const successMessage = ref('')
const currentTime = ref('')
const currentDate = ref('')

const allTimezones = Intl.supportedValuesOf('timeZone').map((tz) => {
  const now = new Date()
  const formatter = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'shortOffset' })
  const parts = formatter.formatToParts(now)
  const offset = parts.find((p) => p.type === 'timeZoneName')?.value || ''
  return { value: tz, label: `(${offset}) ${tz.replace(/_/g, ' ')}` }
})

const filteredTimezones = computed(() => {
  if (!search.value) return allTimezones
  const q = search.value.toLowerCase()
  return allTimezones.filter(
    (tz) => tz.label.toLowerCase().includes(q) || tz.value.toLowerCase().includes(q),
  )
})

const quickTimezones = [
  { label: 'UTC', value: 'UTC' },
  { label: 'New York', value: 'America/New_York' },
  { label: 'Los Angeles', value: 'America/Los_Angeles' },
  { label: 'London', value: 'Europe/London' },
  { label: 'Paris', value: 'Europe/Paris' },
  { label: 'Tokyo', value: 'Asia/Tokyo' },
  { label: 'Shanghai', value: 'Asia/Shanghai' },
  { label: 'Phnom Penh', value: 'Asia/Phnom_Penh' },
  { label: 'Bangkok', value: 'Asia/Bangkok' },
  { label: 'Sydney', value: 'Australia/Sydney' },
]

let tickInterval: ReturnType<typeof setInterval> | null = null

function updateClock() {
  const now = new Date()
  try {
    currentTime.value = now.toLocaleTimeString('en-US', {
      timeZone: selectedTimezone.value,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    })
    currentDate.value = now.toLocaleDateString('en-US', {
      timeZone: selectedTimezone.value,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    currentTime.value = now.toLocaleTimeString('en-US')
    currentDate.value = now.toLocaleDateString('en-US')
  }
}

onMounted(() => {
  updateClock()
  tickInterval = setInterval(updateClock, 1000)
})
onUnmounted(() => {
  if (tickInterval) clearInterval(tickInterval)
})

async function save() {
  saving.value = true
  // TODO: API call to save timezone
  await new Promise((r) => setTimeout(r, 500))
  successMessage.value = 'Timezone updated successfully!'
  saving.value = false
  setTimeout(() => (successMessage.value = ''), 3000)
}
</script>
