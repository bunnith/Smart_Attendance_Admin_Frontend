<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center gap-3 mb-6">
      <div
        class="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center"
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
            d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
          />
        </svg>
      </div>
      <div>
        <h3 class="text-lg font-bold">SMTP / Email Settings</h3>
        <p class="text-sm opacity-60">Configure outgoing email and security options</p>
      </div>
    </div>

    <div
      v-if="successMessage"
      class="mb-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2"
    >
      <svg
        class="w-4 h-4 shrink-0"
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

    <!-- Spam Prevention Tips -->
    <div class="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
      <div class="flex items-start gap-3">
        <svg
          class="w-5 h-5 text-amber-400 shrink-0 mt-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
          />
        </svg>
        <div class="text-xs opacity-80 space-y-1">
          <p class="font-bold text-amber-300">Spam Prevention Tips</p>
          <ul class="list-disc list-inside space-y-0.5 opacity-70">
            <li>Use a dedicated SMTP provider (Mailgun, SendGrid, Amazon SES)</li>
            <li>Gmail: enable "Less secure apps" or create an App Password</li>
            <li>Ensure your From Address domain matches your SMTP authentication domain</li>
            <li>Set up SPF, DKIM, and DMARC DNS records for custom domains</li>
          </ul>
        </div>
      </div>
    </div>

    <form @submit.prevent="save" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">SMTP Host</label>
          <input
            v-model="form.smtp_host"
            type="text"
            placeholder="smtp.mailgun.org"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none focus:border-amber-400/50 transition text-sm"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">Port</label>
          <input
            v-model="form.smtp_port"
            type="text"
            placeholder="587"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none focus:border-amber-400/50 transition text-sm"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">Username</label>
          <input
            v-model="form.smtp_username"
            type="text"
            placeholder="your@email.com"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none focus:border-amber-400/50 transition text-sm"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">Password</label>
          <input
            v-model="form.smtp_password"
            type="password"
            placeholder="••••••••"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none focus:border-amber-400/50 transition text-sm"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">Encryption</label>
          <select
            v-model="form.smtp_encryption"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none appearance-none text-sm"
          >
            <option value="tls">TLS</option>
            <option value="ssl">SSL</option>
            <option value="none">None</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">From Address</label>
          <input
            v-model="form.mail_from_address"
            type="email"
            placeholder="noreply@yourdomain.com"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none focus:border-amber-400/50 transition text-sm"
          />
          <p class="text-xs opacity-40 mt-1">Should match your SMTP authentication domain</p>
        </div>
        <div class="md:col-span-2">
          <label class="block text-sm font-medium mb-2 opacity-80">From Name</label>
          <input
            v-model="form.mail_from_name"
            type="text"
            placeholder="MyApp"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none focus:border-amber-400/50 transition text-sm"
          />
        </div>
      </div>

      <!-- Test Email -->
      <div class="p-4 rounded-xl bg-white/5 border border-white/10">
        <h4 class="text-sm font-bold opacity-80 mb-3">Send Test Email</h4>
        <div class="flex gap-3">
          <input
            v-model="testEmail"
            type="email"
            placeholder="test@example.com"
            class="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
          <button
            type="button"
            @click="sendTest"
            :disabled="!testEmail || testing"
            class="px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm transition-all shadow-lg flex items-center gap-2 disabled:opacity-50"
          >
            <svg v-if="testing" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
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
            Send Test
          </button>
        </div>
      </div>

      <!-- Force 2FA -->
      <div class="p-4 rounded-xl bg-white/5 border border-white/10">
        <label class="flex items-center justify-between cursor-pointer">
          <div>
            <h4 class="text-sm font-bold opacity-80">Force Two-Factor Authentication</h4>
            <p class="text-xs opacity-50 mt-0.5">
              Require all users to enable 2FA on their next login
            </p>
          </div>
          <div class="relative inline-flex items-center">
            <input type="checkbox" v-model="form.force_2fa" class="sr-only peer" />
            <div
              class="w-11 h-6 bg-white/20 rounded-full peer peer-checked:bg-emerald-600 after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"
            ></div>
          </div>
        </label>
      </div>

      <!-- Save -->
      <div class="flex justify-end pt-4 border-t border-white/10">
        <button
          type="submit"
          :disabled="saving"
          class="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all shadow-lg shadow-blue-600/25 flex items-center gap-2 disabled:opacity-50"
        >
          <svg v-if="saving" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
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
          Save SMTP Settings
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({
  smtp_host: '',
  smtp_port: '587',
  smtp_username: '',
  smtp_password: '',
  smtp_encryption: 'tls',
  mail_from_address: '',
  mail_from_name: '',
  force_2fa: false,
})
const testEmail = ref('')
const saving = ref(false)
const testing = ref(false)
const successMessage = ref('')

async function save() {
  saving.value = true
  try {
    /* TODO: API PUT /api/admin/settings/smtp */
    successMessage.value = 'SMTP settings saved!'
    setTimeout(() => (successMessage.value = ''), 3000)
  } finally {
    saving.value = false
  }
}

async function sendTest() {
  testing.value = true
  try {
    /* TODO: API POST /api/admin/settings/smtp/test */
    successMessage.value = `Test email sent to ${testEmail.value}!`
    setTimeout(() => (successMessage.value = ''), 5000)
  } finally {
    testing.value = false
  }
}
</script>
