<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center gap-3 mb-6">
      <div
        class="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center"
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
            d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
          />
        </svg>
      </div>
      <div>
        <h3 class="text-lg font-bold">CAPTCHA Settings</h3>
        <p class="text-sm opacity-60">Protect forms from automated submissions</p>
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

    <form @submit.prevent="save" class="space-y-6">
      <!-- Provider Selection -->
      <div>
        <label class="block text-sm font-medium mb-3 opacity-80">CAPTCHA Provider</label>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            v-for="p in providers"
            :key="p.value"
            type="button"
            @click="form.provider = p.value"
            :class="[
              form.provider === p.value
                ? p.activeClass
                : 'bg-white/5 border-white/10 hover:bg-white/10',
              'p-4 rounded-xl border-2 text-left transition-all',
            ]"
          >
            <div class="flex items-center gap-3 mb-2">
              <div :class="p.iconBg" class="w-8 h-8 rounded-lg flex items-center justify-center">
                <span v-html="p.icon" class="w-4 h-4 text-white"></span>
              </div>
              <span class="font-medium text-sm">{{ p.label }}</span>
            </div>
            <p class="text-xs opacity-50">{{ p.description }}</p>
          </button>
        </div>
      </div>

      <!-- Page Toggles (visible when provider selected) -->
      <div
        v-if="form.provider !== 'disabled'"
        class="p-4 rounded-xl bg-white/5 border border-white/10"
      >
        <h4 class="text-sm font-bold opacity-80 mb-3">Enable CAPTCHA on</h4>
        <div class="flex flex-wrap gap-6">
          <label class="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              v-model="form.enable_login"
              class="w-4 h-4 rounded border-white/30 bg-white/10 text-blue-500 focus:ring-blue-500/30"
            />
            <span class="text-sm">Login Page</span>
          </label>
          <label class="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              v-model="form.enable_register"
              class="w-4 h-4 rounded border-white/30 bg-white/10 text-blue-500 focus:ring-blue-500/30"
            />
            <span class="text-sm">Register Page</span>
          </label>
        </div>
      </div>

      <!-- reCAPTCHA Keys -->
      <div
        v-if="form.provider === 'recaptcha'"
        class="p-4 rounded-xl bg-white/5 border border-white/10 space-y-4"
      >
        <h4 class="text-sm font-bold opacity-80">Google reCAPTCHA v2 Keys</h4>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Site Key</label>
          <input
            v-model="form.recaptcha_site_key"
            type="text"
            placeholder="6Lc..."
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Secret Key</label>
          <input
            v-model="form.recaptcha_secret_key"
            type="password"
            placeholder="6Lc..."
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
        <div class="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
          <p class="text-xs opacity-70">
            Get your keys from
            <a
              href="https://www.google.com/recaptcha/admin"
              target="_blank"
              rel="noopener noreferrer"
              class="text-blue-400 underline"
              >Google reCAPTCHA Admin</a
            >. Choose <strong>reCAPTCHA v2 — "I'm not a robot" Checkbox</strong>. Add your domain.
          </p>
        </div>
      </div>

      <!-- Turnstile Keys -->
      <div
        v-if="form.provider === 'turnstile'"
        class="p-4 rounded-xl bg-white/5 border border-white/10 space-y-4"
      >
        <h4 class="text-sm font-bold opacity-80">Cloudflare Turnstile Keys</h4>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Site Key</label>
          <input
            v-model="form.turnstile_site_key"
            type="text"
            placeholder="0x..."
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Secret Key</label>
          <input
            v-model="form.turnstile_secret_key"
            type="password"
            placeholder="0x..."
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
        <div class="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
          <p class="text-xs opacity-70">
            Get your keys from
            <a
              href="https://dash.cloudflare.com/?to=/:account/turnstile"
              target="_blank"
              rel="noopener noreferrer"
              class="text-amber-400 underline"
              >Cloudflare Dashboard → Turnstile</a
            >. Choose <strong>Managed</strong> widget type. Add your domain.
          </p>
        </div>
        <div class="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <p class="text-xs opacity-70">
            <strong class="text-emerald-300">Test Keys:</strong> Site:
            <code class="bg-white/10 px-1 rounded">1x00000000000000000000AA</code> · Secret:
            <code class="bg-white/10 px-1 rounded">1x0000000000000000000000000000000AA</code>
          </p>
        </div>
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
          Save CAPTCHA Settings
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

const providers = [
  {
    value: 'disabled',
    label: 'Disabled',
    description: 'No CAPTCHA protection',
    activeClass: 'bg-gray-500/15 border-gray-400/40',
    iconBg: 'bg-gray-600',
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" /></svg>',
  },
  {
    value: 'recaptcha',
    label: 'Google reCAPTCHA',
    description: '"I\'m not a robot" checkbox',
    activeClass: 'bg-blue-500/15 border-blue-400/40',
    iconBg: 'bg-blue-600',
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" /></svg>',
  },
  {
    value: 'turnstile',
    label: 'Cloudflare Turnstile',
    description: 'Invisible / managed challenge',
    activeClass: 'bg-amber-500/15 border-amber-400/40',
    iconBg: 'bg-amber-600',
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>',
  },
]

const form = reactive({
  provider: 'disabled',
  enable_login: true,
  enable_register: true,
  recaptcha_site_key: '',
  recaptcha_secret_key: '',
  turnstile_site_key: '',
  turnstile_secret_key: '',
})
const saving = ref(false)
const successMessage = ref('')

async function save() {
  saving.value = true
  try {
    /* TODO: API PUT /api/admin/settings/captcha */
    successMessage.value = 'CAPTCHA settings saved!'
    setTimeout(() => (successMessage.value = ''), 3000)
  } finally {
    saving.value = false
  }
}
</script>
