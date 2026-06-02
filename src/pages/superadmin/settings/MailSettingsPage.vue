<template>
  <div class="p-6 space-y-6 max-w-2xl">
    <div>
      <h1 class="text-2xl font-bold">Mail / SMTP Settings</h1>
      <p class="text-sm opacity-40 mt-0.5">Configure how the platform sends emails to users</p>
    </div>

    <div v-if="loading && !mail" class="flex items-center justify-center py-20">
      <div class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"></div>
    </div>

    <form v-else @submit.prevent="onSave" class="space-y-5">
      <!-- SMTP Server Card -->
      <div class="settings-card">
        <div class="settings-card-header">
          <div class="settings-icon bg-blue-500/20 text-blue-400">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0a3 3 0 0 1-3 3m0 3h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Zm-3 6h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-base">SMTP Server</h3>
            <p class="text-xs opacity-40 mt-0.5">Mail transport configuration</p>
          </div>
        </div>
        <div class="settings-card-body">
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Mail Driver</p>
              <p class="text-xs opacity-40">Transport method for sending emails.</p>
            </div>
            <select v-model="form.mail_driver" class="settings-select">
              <option value="smtp">SMTP</option>
              <option value="mailgun">Mailgun</option>
              <option value="ses">Amazon SES</option>
              <option value="log">Log (Debug)</option>
            </select>
          </div>
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">SMTP Host</p>
              <p class="text-xs opacity-40">Server hostname (e.g., smtp.gmail.com).</p>
            </div>
            <input v-model="form.mail_host" type="text" placeholder="smtp.gmail.com" class="settings-input" />
          </div>
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">SMTP Port</p>
              <p class="text-xs opacity-40">587 for TLS, 465 for SSL, 25 for unencrypted.</p>
            </div>
            <input v-model.number="form.mail_port" type="number" min="1" max="65535" class="settings-input-sm" />
          </div>
          <div class="settings-row border-0">
            <div class="settings-label">
              <p class="font-medium text-sm">Encryption</p>
              <p class="text-xs opacity-40">Encryption protocol for the connection.</p>
            </div>
            <select v-model="form.mail_encryption" class="settings-select-sm">
              <option value="tls">TLS</option>
              <option value="ssl">SSL</option>
              <option :value="null">None</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Authentication Card -->
      <div class="settings-card">
        <div class="settings-card-header">
          <div class="settings-icon bg-amber-500/20 text-amber-400">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-base">Authentication</h3>
            <p class="text-xs opacity-40 mt-0.5">SMTP login credentials</p>
          </div>
        </div>
        <div class="settings-card-body">
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">Username</p>
              <p class="text-xs opacity-40">SMTP authentication username or email.</p>
            </div>
            <input v-model="form.mail_username" type="text" placeholder="user@example.com" class="settings-input" />
          </div>
          <div class="settings-row border-0">
            <div class="settings-label">
              <p class="font-medium text-sm">Password</p>
              <p class="text-xs opacity-40">Stored encrypted. Leave as ••••• to keep current password.</p>
            </div>
            <input v-model="form.mail_password" type="password" placeholder="••••••••" class="settings-input" />
          </div>
        </div>
      </div>

      <!-- Sender Identity Card -->
      <div class="settings-card">
        <div class="settings-card-header">
          <div class="settings-icon bg-emerald-500/20 text-emerald-400">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-base">Sender Identity</h3>
            <p class="text-xs opacity-40 mt-0.5">How system emails appear to recipients</p>
          </div>
        </div>
        <div class="settings-card-body">
          <div class="settings-row">
            <div class="settings-label">
              <p class="font-medium text-sm">From Address</p>
              <p class="text-xs opacity-40">Sender email shown to recipients.</p>
            </div>
            <input v-model="form.mail_from_address" type="email" placeholder="noreply@g2fa.com" class="settings-input" />
          </div>
          <div class="settings-row border-0">
            <div class="settings-label">
              <p class="font-medium text-sm">From Name</p>
              <p class="text-xs opacity-40">Display name for the sender.</p>
            </div>
            <input v-model="form.mail_from_name" type="text" placeholder="G2FA" class="settings-input" />
          </div>
        </div>
      </div>

      <!-- Messages -->
      <p v-if="error" class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5">
        {{ error }}
      </p>
      <p v-if="successMsg" class="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5">
        {{ successMsg }}
      </p>

      <!-- Actions -->
      <div class="flex items-center justify-between gap-3 flex-wrap">
        <!-- Test Email -->
        <div class="flex items-center gap-2">
          <input
            v-model="testTo"
            type="email"
            placeholder="test@example.com"
            class="w-52 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-400/50 transition"
          />
          <button
            type="button"
            @click="onTestMail"
            :disabled="loading || !testTo"
            class="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition disabled:opacity-40"
          >
            {{ loading ? 'Sending…' : 'Send Test' }}
          </button>
        </div>
        <button
          type="submit"
          :disabled="loading"
          class="px-6 py-2.5 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition disabled:opacity-40"
        >
          {{ loading ? 'Saving…' : 'Save Mail Settings' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useSettings } from '@/composables/superadmin/useSettings'
import type { MailSettings } from '@/api/superadmin/settings.api'

const {
  mailSettings: mail,
  loading,
  error,
  successMsg,
  fetchMailSettings,
  saveMailSettings,
  sendTestEmail,
} = useSettings()

const form = ref<MailSettings>({
  mail_driver: 'smtp',
  mail_host: '',
  mail_port: 587,
  mail_username: '',
  mail_password: '',
  mail_from_address: '',
  mail_from_name: '',
  mail_encryption: 'tls',
})

const testTo = ref('')

watch(
  mail,
  (m) => {
    if (m) Object.assign(form.value, m)
  },
  { immediate: true },
)

async function onSave() {
  await saveMailSettings(form.value)
}

async function onTestMail() {
  await sendTestEmail(testTo.value)
}

onMounted(fetchMailSettings)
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
.settings-label { flex: 1; min-width: 0; }
.settings-input {
  width: 16rem;
  background: rgb(255 255 255 / 0.05);
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 0.75rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  color: inherit;
  transition: all 0.2s ease;
  flex-shrink: 0;
}
.settings-input:focus {
  outline: none;
  border-color: rgb(167 139 250 / 0.5);
  background: rgb(255 255 255 / 0.08);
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
.settings-select {
  width: 10rem;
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
.settings-select option,
.settings-select-sm option {
  background: #1a1a2e;
  color: #fff;
}
.settings-select-sm {
  width: 7rem;
  background: rgb(255 255 255 / 0.05);
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 0.75rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  color: inherit;
  transition: all 0.2s ease;
}
.settings-select-sm:focus {
  outline: none;
  border-color: rgb(167 139 250 / 0.5);
}
</style>
