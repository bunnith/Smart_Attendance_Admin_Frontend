<template>
  <div class="min-h-screen flex items-center justify-center px-6" style="z-index: 2">
    <div class="w-full max-w-md">
      <div class="glass-card rounded-2xl p-8 auth-card">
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
                d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
              />
            </svg>
          </div>
        </div>

        <h2 class="text-2xl font-bold text-center mb-2">Confirm Password</h2>
        <p class="text-sm opacity-50 text-center mb-6">
          This is a secure area. Please confirm your password before continuing.
        </p>

        <!-- TODO: Convert from auth/confirm-password.blade.php -->
        <form @submit.prevent="handleSubmit">
          <div class="mb-6">
            <label class="block text-sm font-medium mb-1">Password</label>
            <input
              v-model="password"
              type="password"
              class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-blue-500 focus:outline-none transition"
            />
          </div>
          <button
            type="submit"
            class="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-blue-600/25"
          >
            Confirm</button
          >s
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const password = ref('')

function handleSubmit() {
  // TODO: Call API POST /api/user/confirm-password
  console.log('Confirm password')
}
</script>
