<template>
  <div class="p-6 space-y-6">
    <div class="flex items-center justify-between flex-wrap gap-3">
      <div>
        <h1 class="text-2xl font-bold">System Settings</h1>
        <p class="text-sm opacity-40 mt-0.5">Global platform configuration</p>
      </div>
      <button
        @click="onClearCache"
        :disabled="cacheLoading"
        class="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition disabled:opacity-40"
      >
        <svg
          class="w-4 h-4"
          :class="cacheLoading ? 'animate-spin' : ''"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
          />
        </svg>
        {{ cacheLoading ? 'Clearing…' : 'Clear Cache' }}
      </button>
    </div>

    <div v-if="loading && !loaded" class="flex items-center justify-center py-20">
      <div
        class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
      ></div>
    </div>

    <template v-else>
      <!-- ═══ Platform Info ═══ -->
      <div class="settings-card">
        <div class="settings-card-header">
          <div class="settings-icon bg-blue-500/20 text-blue-400">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-base">Platform Information</h3>
            <p class="text-xs opacity-40 mt-0.5">Configure your platform identity and defaults</p>
          </div>
        </div>
        <div class="settings-card-body">
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Platform Name</p>
              <p class="text-xs opacity-40">Display name shown in emails and the login page.</p>
            </div>
            <input v-model="form.app_name" type="text" placeholder="G2FA" class="settings-input" />
          </div>
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Tagline</p>
              <p class="text-xs opacity-40">Short description displayed below the platform name.</p>
            </div>
            <input v-model="form.app_tagline" type="text" placeholder="Smart Attendance System" class="settings-input" />
          </div>
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Support Email</p>
              <p class="text-xs opacity-40">Shown in system emails and error pages for user support.</p>
            </div>
            <input v-model="form.support_email" type="email" placeholder="support@g2fa.com" class="settings-input" />
          </div>
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Default Timezone</p>
              <p class="text-xs opacity-40">Timezone applied to new companies by default.</p>
            </div>
            <select v-model="form.default_timezone" class="settings-input">
              <option v-for="tz in commonTimezones" :key="tz.value" :value="tz.value">
                {{ tz.label }}
              </option>
            </select>
          </div>
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Date Format</p>
              <p class="text-xs opacity-40">Default date display format across the platform.</p>
            </div>
            <select v-model="form.default_date_format" class="settings-input">
              <option value="Y-m-d">YYYY-MM-DD (2026-05-09)</option>
              <option value="d/m/Y">DD/MM/YYYY (09/05/2026)</option>
              <option value="m/d/Y">MM/DD/YYYY (05/09/2026)</option>
              <option value="d M Y">DD Mon YYYY (09 May 2026)</option>
            </select>
          </div>
          <div class="settings-row border-0">
            <div class="settings-label">
              <p class="font-medium text-sm">Time Format</p>
              <p class="text-xs opacity-40">12-hour or 24-hour clock display.</p>
            </div>
            <select v-model="form.default_time_format" class="settings-input">
              <option value="h:i A">12-hour (2:30 PM)</option>
              <option value="H:i">24-hour (14:30)</option>
            </select>
          </div>
        </div>
      </div>

      <!-- ═══ Security Policies ═══ -->
      <div class="settings-card">
        <div class="settings-card-header">
          <div class="settings-icon bg-red-500/20 text-red-400">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-base">Security Policies</h3>
            <p class="text-xs opacity-40 mt-0.5">Global security defaults. Company admins can make these stricter but not weaker.</p>
          </div>
        </div>
        <div class="settings-card-body">
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Max Login Attempts</p>
              <p class="text-xs opacity-40">Failed attempts before temporary account lockout.</p>
            </div>
            <input v-model.number="form.max_login_attempts" type="number" min="3" max="20" class="settings-input-sm" />
          </div>
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Lockout Duration</p>
              <p class="text-xs opacity-40">Minutes a user is locked out after exceeding max attempts.</p>
            </div>
            <div class="flex items-center gap-2">
              <input v-model.number="form.login_lockout_minutes" type="number" min="1" max="120" class="settings-input-sm" />
              <span class="text-xs opacity-40">min</span>
            </div>
          </div>
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Session Timeout</p>
              <p class="text-xs opacity-40">Idle session duration before automatic logout.</p>
            </div>
            <div class="flex items-center gap-2">
              <input v-model.number="form.session_timeout_minutes" type="number" min="15" max="1440" class="settings-input-sm" />
              <span class="text-xs opacity-40">min</span>
            </div>
          </div>
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Minimum Password Length</p>
              <p class="text-xs opacity-40">Minimum characters for all user passwords.</p>
            </div>
            <div class="flex items-center gap-2">
              <input v-model.number="form.password_min_length" type="number" min="6" max="32" class="settings-input-sm" />
              <span class="text-xs opacity-40">chars</span>
            </div>
          </div>
          <div class="settings-row border-0">
            <div class="settings-label">
              <p class="font-medium text-sm">Enforce 2FA for Admins</p>
              <p class="text-xs opacity-40">Require all company admins to enable two-factor authentication.</p>
            </div>
            <div
              @click="form.enforce_2fa_admins = !form.enforce_2fa_admins"
              class="settings-toggle"
              :class="form.enforce_2fa_admins ? 'bg-violet-500' : 'bg-white/10'"
            >
              <div
                class="settings-toggle-dot"
                :class="form.enforce_2fa_admins ? 'translate-x-6' : 'translate-x-0.5'"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══ Messages ═══ -->
      <Transition name="fade">
        <p
          v-if="error"
          class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5"
        >
          {{ error }}
        </p>
      </Transition>
      <Transition name="fade">
        <p
          v-if="successMsg"
          class="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5"
        >
          {{ successMsg }}
        </p>
      </Transition>

      <!-- ═══ Save ═══ -->
      <div class="flex items-center justify-between">
        <p v-if="lastSaved" class="text-xs opacity-30">
          Last saved: {{ lastSaved }}
        </p>
        <div v-else></div>
        <button
          @click="onSave"
          :disabled="loading"
          class="px-6 py-2.5 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition disabled:opacity-40"
        >
          {{ loading ? 'Saving…' : 'Save Settings' }}
        </button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSettings } from '@/composables/superadmin/useSettings'

const {
  settings,
  loading,
  error,
  successMsg,
  fetchSettings,
  saveSettings,
  clearCache,
} = useSettings()

const loaded = ref(false)
const cacheLoading = ref(false)
const lastSaved = ref('')

const form = ref({
  // Platform
  app_name: 'G2FA',
  app_tagline: 'Smart Attendance System',
  support_email: 'support@g2fa.com',
  default_timezone: 'Asia/Phnom_Penh',
  default_date_format: 'Y-m-d',
  default_time_format: 'h:i A',
  // Security
  max_login_attempts: 5,
  login_lockout_minutes: 15,
  session_timeout_minutes: 480,
  enforce_2fa_admins: false,
  password_min_length: 8,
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
  { value: 'Europe/Berlin', label: 'Europe/Berlin (UTC+1)' },
  { value: 'America/New_York', label: 'America/New York (UTC-5)' },
  { value: 'America/Chicago', label: 'America/Chicago (UTC-6)' },
  { value: 'America/Los_Angeles', label: 'America/Los Angeles (UTC-8)' },
  { value: 'Australia/Sydney', label: 'Australia/Sydney (UTC+11)' },
  { value: 'Pacific/Auckland', label: 'Pacific/Auckland (UTC+12)' },
]

function getSetting(key: string, fallback: unknown = null): unknown {
  return settings.value.find((s) => s.key === key)?.value ?? fallback
}

onMounted(async () => {
  await fetchSettings()
  loaded.value = true

  // Seed form from fetched settings
  form.value.app_name = getSetting('app_name', 'G2FA') as string
  form.value.app_tagline = getSetting('app_tagline', 'Smart Attendance System') as string
  form.value.support_email = getSetting('support_email', 'support@g2fa.com') as string
  form.value.default_timezone = getSetting('default_timezone', 'Asia/Phnom_Penh') as string
  form.value.default_date_format = getSetting('default_date_format', 'Y-m-d') as string
  form.value.default_time_format = getSetting('default_time_format', 'h:i A') as string
  form.value.max_login_attempts = getSetting('max_login_attempts', 5) as number
  form.value.login_lockout_minutes = getSetting('login_lockout_minutes', 15) as number
  form.value.session_timeout_minutes = getSetting('session_timeout_minutes', 480) as number
  form.value.enforce_2fa_admins = !!getSetting('enforce_2fa_admins', false)
  form.value.password_min_length = getSetting('password_min_length', 8) as number
})

async function onSave() {
  await saveSettings(form.value as unknown as Record<string, unknown>)
  if (!error.value) {
    const now = new Date()
    lastSaved.value = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  }
}

async function onClearCache() {
  cacheLoading.value = true
  await clearCache()
  cacheLoading.value = false
}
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

.settings-card-body {
  padding: 0;
}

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

.settings-input {
  width: 16rem;
  background: rgb(255 255 255 / 0.05);
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 0.75rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  transition: all 0.2s ease;
  flex-shrink: 0;
  color: inherit;
}

.settings-input:focus {
  outline: none;
  border-color: rgb(167 139 250 / 0.5);
  background: rgb(255 255 255 / 0.08);
}

.settings-input option {
  background: #1a1a2e;
  color: #fff;
}

.settings-input-sm {
  width: 5rem;
  background: rgb(255 255 255 / 0.05);
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 0.75rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  transition: all 0.2s ease;
  text-align: right;
  flex-shrink: 0;
  color: inherit;
}

.settings-input-sm:focus {
  outline: none;
  border-color: rgb(167 139 250 / 0.5);
  background: rgb(255 255 255 / 0.08);
}

.settings-toggle {
  width: 3.25rem;
  height: 1.75rem;
  border-radius: 9999px;
  transition: background-color 0.2s ease;
  display: flex;
  align-items: center;
  cursor: pointer;
  flex-shrink: 0;
}

.settings-toggle-dot {
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 9999px;
  background: white;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.2);
  transition: transform 0.2s ease;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
