<template>
  <div class="glass-card rounded-2xl p-6">
    <h2 class="text-xl font-semibold mb-1">Update Password</h2>
    <p class="text-sm opacity-50 mb-6">
      Ensure your account is using a long, random password to stay secure.
    </p>

    <!-- TODO: Convert from profile/update-password-form.blade.php -->
    <form @submit.prevent="handleSubmit" class="space-y-4 max-w-xl">
      <div>
        <label class="block text-sm font-medium mb-1">Current Password</label>
        <input
          v-model="form.currentPassword"
          type="password"
          class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-blue-500 focus:outline-none transition"
        />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">New Password</label>
        <input
          v-model="form.password"
          type="password"
          class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-blue-500 focus:outline-none transition"
        />
      </div>
      <div>
        s
        <label class="block text-sm font-medium mb-1">Confirm Password</label>
        <input
          v-model="form.passwordConfirmation"
          type="password"
          class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-blue-500 focus:outline-none transition"
        />
      </div>
      <div class="flex justify-end">
        <button
          type="submit"
          class="px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-500 hover:to-indigo-500 transition-all duration-200"
        >
          Save
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const form = reactive({
  currentPassword: '',
  password: '',
  passwordConfirmation: '',
})

function handleSubmit() {
  // TODO: Call API PUT /api/user/password
  console.log('Update password')
}
</script>
