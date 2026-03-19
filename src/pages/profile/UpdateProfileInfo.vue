<template>
  <div class="glass-card rounded-2xl p-6">
    <h2 class="text-xl font-semibold mb-1">Profile Information</h2>
    <p class="text-sm opacity-50 mb-6">
      Update your account's profile information and email address.
    </p>

    <!-- TODO: Convert from profile/update-profile-information-form.blade.php -->
    <form @submit.prevent="handleSubmit" class="space-y-4 max-w-xl">
      <!-- Photo -->
      <div class="flex items-center gap-4">
        <div
          class="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold"
        >
          {{ initials }}
        </div>
        <div>
          <button type="button" class="text-sm text-blue-400 hover:text-blue-300">
            Select A New Photo
          </button>
          <button type="button" class="text-sm text-red-400 hover:text-red-300 ml-3">
            Remove Photo
          </button>
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium mb-1">Name</label>
        <input
          v-model="form.name"
          type="text"
          class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-blue-500 focus:outline-none transition"
        />
      </div>

      <div>
        <label class="block text-sm font-medium mb-1">Email</label>
        <input
          v-model="form.email"
          type="email"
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
import { reactive, computed } from 'vue'

const form = reactive({
  name: '',
  email: '',
})

const initials = computed(() => {
  return (
    form.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase() || '?'
  )
})

function handleSubmit() {
  // TODO: Call API PUT /api/user/profile-information
  console.log('Update profile:', form)
}
</script>
