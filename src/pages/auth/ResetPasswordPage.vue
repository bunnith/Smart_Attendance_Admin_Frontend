<template>
  <div class="min-h-screen flex items-center justify-center px-6" style="z-index: 2">
    <div class="w-full max-w-md">
      <div class="glass-card rounded-2xl p-8 auth-card">
        <div class="flex justify-center mb-6">
          <router-link to="/">
            <div
              class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30"
            >
              <svg
                class="w-7 h-7 text-white"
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
          </router-link>
        </div>

        <h2 class="text-2xl font-bold text-center mb-2">Reset Password</h2>
        <p class="text-sm opacity-50 text-center mb-6">Enter your new password below.</p>

        <!-- TODO: Convert from auth/reset-password.blade.php -->
        <form @submit.prevent="handleSubmit">
          <input type="hidden" :value="token" />
          <div class="mb-4">
            <label class="block text-sm font-medium mb-1">Email</label>
            <input
              v-model="email"
              type="email"
              class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-blue-500 focus:outline-none transition"
              placeholder="you@example.com"
            />
          </div>
          <div class="mb-4">
            <label class="block text-sm font-medium mb-1">New Password</label>
            <input
              v-model="password"
              type="password"
              class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-blue-500 focus:outline-none transition"
            />
          </div>
          <div class="mb-6">
            <label class="block text-sm font-medium mb-1">Confirm Password</label>
            <input
              v-model="passwordConfirmation"
              type="password"
              class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-blue-500 focus:outline-none transition"
            />
          </div>
          <button
            type="submit"
            class="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-blue-600/25"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const token = ref((route.params.token as string) || '')
const email = ref((route.query.email as string) || '')
const password = ref('')
const passwordConfirmation = ref('')

function handleSubmit() {
  // TODO: Call API POST /api/reset-password via Fortify
  console.log('Reset password for:', email.value)
}
</script>
