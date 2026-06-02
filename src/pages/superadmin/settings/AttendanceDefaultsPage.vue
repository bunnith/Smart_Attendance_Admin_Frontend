<template>
  <div class="p-6 space-y-6 max-w-2xl">
    <div>
      <h1 class="text-2xl font-bold">Attendance Defaults</h1>
      <p class="text-sm opacity-40 mt-0.5">
        Default values applied when a new company is created. Existing companies keep their own
        settings.
      </p>
    </div>

    <div v-if="loading && !attendanceDefaults" class="flex items-center justify-center py-20">
      <div
        class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
      ></div>
    </div>

    <form v-else @submit.prevent="onSave" class="space-y-5">
      <!-- Work Schedule Card -->
      <div class="settings-card">
        <div class="settings-card-header">
          <div class="settings-icon bg-blue-500/20 text-blue-400">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-base">Work Schedule</h3>
            <p class="text-xs opacity-40 mt-0.5">Default shift timing for new companies</p>
          </div>
        </div>
        <div class="settings-card-body">
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Default Work Hours</p>
              <p class="text-xs opacity-40">Standard daily working hours.</p>
            </div>
            <div class="flex items-center gap-2">
              <input v-model.number="form.default_work_hours" type="number" min="1" max="24" class="settings-input-sm" />
              <span class="text-xs opacity-40">hrs</span>
            </div>
          </div>
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Default Check-in Time</p>
              <p class="text-xs opacity-40">Shift start time for new companies.</p>
            </div>
            <input v-model="form.default_check_in_time" type="time" class="settings-input-time" />
          </div>
          <div class="settings-row border-0">
            <div class="settings-label">
              <p class="font-medium text-sm">Default Check-out Time</p>
              <p class="text-xs opacity-40">Shift end time for new companies.</p>
            </div>
            <input v-model="form.default_check_out_time" type="time" class="settings-input-time" />
          </div>
        </div>
      </div>

      <!-- Late/Absent Thresholds Card -->
      <div class="settings-card">
        <div class="settings-card-header">
          <div class="settings-icon bg-amber-500/20 text-amber-400">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-base">Late & Absent Thresholds</h3>
            <p class="text-xs opacity-40 mt-0.5">Control when employees are marked late or absent</p>
          </div>
        </div>
        <div class="settings-card-body">
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Grace Period</p>
              <p class="text-xs opacity-40">Minutes after shift start before marking as late.</p>
            </div>
            <div class="flex items-center gap-3">
              <input
                v-model.number="form.default_grace_minutes"
                type="range"
                min="0"
                max="60"
                class="range-slider"
              />
              <span class="text-sm font-semibold w-14 text-right tabular-nums">{{ form.default_grace_minutes }} min</span>
            </div>
          </div>
          <div class="settings-row border-0">
            <div class="settings-label">
              <p class="font-medium text-sm">Late Threshold</p>
              <p class="text-xs opacity-40">Minutes late before marking as absent.</p>
            </div>
            <div class="flex items-center gap-3">
              <input
                v-model.number="form.default_late_minutes"
                type="range"
                min="0"
                max="120"
                class="range-slider"
              />
              <span class="text-sm font-semibold w-14 text-right tabular-nums">{{ form.default_late_minutes }} min</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Timezone Card -->
      <div class="settings-card">
        <div class="settings-card-header">
          <div class="settings-icon bg-emerald-500/20 text-emerald-400">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-base">Timezone</h3>
            <p class="text-xs opacity-40 mt-0.5">Applied to new companies by default</p>
          </div>
        </div>
        <div class="settings-card-body">
          <div class="settings-row border-0">
            <div class="settings-label">
              <p class="font-medium text-sm">Default Timezone</p>
              <p class="text-xs opacity-40">All attendance calculations use this timezone for new companies.</p>
            </div>
            <select v-model="form.default_timezone" class="settings-select">
              <option v-for="tz in commonTimezones" :key="tz.value" :value="tz.value">
                {{ tz.label }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <!-- Messages -->
      <p
        v-if="error"
        class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5"
      >
        {{ error }}
      </p>
      <p
        v-if="successMsg"
        class="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5"
      >
        {{ successMsg }}
      </p>

      <div class="flex justify-end">
        <button
          type="submit"
          :disabled="loading"
          class="px-6 py-2.5 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition disabled:opacity-40"
        >
          {{ loading ? 'Saving…' : 'Save Defaults' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useSettings } from '@/composables/superadmin/useSettings'

const {
  attendanceDefaults,
  loading,
  error,
  successMsg,
  fetchAttendanceDefaults,
  saveAttendanceDefaults,
} = useSettings()

const form = ref({
  default_grace_minutes: 10,
  default_late_minutes: 30,
  default_timezone: 'Asia/Phnom_Penh',
  default_work_hours: 8,
  default_check_in_time: '08:00',
  default_check_out_time: '17:00',
})

const commonTimezones = [
  { value: 'Asia/Phnom_Penh', label: 'Asia/Phnom Penh (UTC+7)' },
  { value: 'Asia/Bangkok', label: 'Asia/Bangkok (UTC+7)' },
  { value: 'Asia/Ho_Chi_Minh', label: 'Asia/Ho Chi Minh (UTC+7)' },
  { value: 'Asia/Singapore', label: 'Asia/Singapore (UTC+8)' },
  { value: 'Asia/Kuala_Lumpur', label: 'Asia/Kuala Lumpur (UTC+8)' },
  { value: 'Asia/Jakarta', label: 'Asia/Jakarta (UTC+7)' },
  { value: 'Asia/Manila', label: 'Asia/Manila (UTC+8)' },
  { value: 'Asia/Tokyo', label: 'Asia/Tokyo (UTC+9)' },
  { value: 'Asia/Seoul', label: 'Asia/Seoul (UTC+9)' },
  { value: 'Asia/Shanghai', label: 'Asia/Shanghai (UTC+8)' },
  { value: 'Asia/Hong_Kong', label: 'Asia/Hong Kong (UTC+8)' },
  { value: 'Asia/Taipei', label: 'Asia/Taipei (UTC+8)' },
  { value: 'Asia/Kolkata', label: 'Asia/Kolkata (UTC+5:30)' },
  { value: 'Asia/Dubai', label: 'Asia/Dubai (UTC+4)' },
  { value: 'Europe/London', label: 'Europe/London (UTC+0)' },
  { value: 'Europe/Paris', label: 'Europe/Paris (UTC+1)' },
  { value: 'America/New_York', label: 'America/New York (UTC-5)' },
  { value: 'America/Los_Angeles', label: 'America/Los Angeles (UTC-8)' },
  { value: 'Australia/Sydney', label: 'Australia/Sydney (UTC+11)' },
  { value: 'Pacific/Auckland', label: 'Pacific/Auckland (UTC+12)' },
]

watch(
  attendanceDefaults,
  (d) => {
    if (d) Object.assign(form.value, d)
  },
  { immediate: true },
)

async function onSave() {
  await saveAttendanceDefaults(form.value)
}

onMounted(fetchAttendanceDefaults)
</script>

<style scoped>
.settings-card {
  border-radius: 1rem;
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 0.08);
  background: rgb(255 255 255 / 0.03);
  backdrop-filter: blur(12px);
}
.settings-card-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid rgb(255 255 255 / 0.06);
  background: rgb(255 255 255 / 0.02);
}
.settings-icon {
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.settings-card-body { padding: 0; }
.settings-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid rgb(255 255 255 / 0.04);
}
.settings-label {
  flex: 1;
  min-width: 0;
}
.settings-input-sm {
  width: 5rem;
  background: rgb(255 255 255 / 0.05);
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 0.75rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  text-align: right;
  color: inherit;
  transition: all 0.2s ease;
}
.settings-input-sm:focus {
  outline: none;
  border-color: rgb(167 139 250 / 0.5);
}
.settings-input-time {
  width: 8rem;
  background: rgb(255 255 255 / 0.05);
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 0.75rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  color: inherit;
  transition: all 0.2s ease;
}
.settings-input-time:focus {
  outline: none;
  border-color: rgb(167 139 250 / 0.5);
}
.settings-select {
  width: 16rem;
  background: rgb(255 255 255 / 0.05);
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 0.75rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  color: inherit;
  transition: all 0.2s ease;
}
.settings-select:focus {
  outline: none;
  border-color: rgb(167 139 250 / 0.5);
}
.settings-select option {
  background: #1a1a2e;
  color: #fff;
}
.range-slider {
  -webkit-appearance: none;
  appearance: none;
  width: 8rem;
  height: 6px;
  border-radius: 9999px;
  background: rgb(255 255 255 / 0.1);
  outline: none;
  cursor: pointer;
}
.range-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgb(167 139 250);
  cursor: pointer;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.3);
}
.range-slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgb(167 139 250);
  cursor: pointer;
  border: none;
}
</style>
