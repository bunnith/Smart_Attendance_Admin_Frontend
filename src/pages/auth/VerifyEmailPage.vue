<template>
  <div class="min-h-screen flex items-center justify-center px-6" style="z-index: 2">
    <div class="w-full max-w-md">
      <div class="glass-card rounded-2xl p-8 auth-card text-center">
        <div class="flex justify-center mb-6">
          <div
            class="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30"
          >
            <svg
              class="w-9 h-9 text-white"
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
        </div>

        <h2 class="text-2xl font-bold mb-2">Verify Your Email</h2>
        <p class="text-sm opacity-50 mb-6">
          We've sent a verification link to your email. Click the link to verify your account.
        </p>

        <!-- TODO: Convert from auth/verify-email.blade.php -->
        <div
          v-if="verificationSent"
          class="mb-4 p-3 rounded-xl bg-green-500/20 border border-green-500/30 text-green-300 text-sm"
        >
          A new verification link has been sent to your email.
        </div>

        <button
          @click="resendVerification"
          class="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-blue-600/25 mb-4"
        >
          Resend Verification Email
        </button>

        <button
          @click="handleLogout"
          class="w-full py-3 rounded-xl border border-white/20 text-sm hover:bg-white/10 transition"
        >
          Log Out
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const verificationSent = ref(false)

function resendVerification() {
  // TODO: Call API POST /api/email/verification-notification
  verificationSent.value = true
}

function handleLogout() {
  // TODO: Call API POST /api/logout
  console.log('Logout')
}
</script>
