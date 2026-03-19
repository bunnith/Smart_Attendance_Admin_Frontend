<template>
  <div class="glass-card rounded-2xl p-6">
    <h2 class="text-xl font-semibold mb-1 text-red-400">Delete Account</h2>
    <p class="text-sm opacity-50 mb-6">
      Permanently delete your account. This action cannot be undone.
    </p>

    <!-- TODO: Convert from profile/delete-user-form.blade.php -->
    <button
      @click="showConfirm = true"
      class="px-6 py-2 rounded-xl bg-red-600/80 text-white font-semibold hover:bg-red-500 transition"
    >
      Delete Account
    </button>

    <!-- Confirmation Modal -->
    <Teleport to="body">
      <div
        v-if="showConfirm"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        @click.self="showConfirm = false"
      >
        <div class="glass-card rounded-2xl p-6 max-w-md w-full mx-4">
          <h3 class="text-lg font-semibold mb-2">Are you sure?</h3>
          <p class="text-sm opacity-50 mb-4">
            Once your account is deleted, all of its resources and data will be permanently deleted.
            Please enter your password to confirm.
          </p>

          <input
            v-model="password"
            type="password"
            placeholder="Password"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-red-500 focus:outline-none transition mb-4"
          />

          <div class="flex justify-end gap-3">
            <button
              @click="showConfirm = false"
              class="px-4 py-2 rounded-xl border border-white/20 text-sm hover:bg-white/10 transition"
            >
              Cancel
            </button>
            <button
              @click="deleteAccount"
              class="px-4 py-2 rounded-xl bg-red-600 text-white text-sm hover:bg-red-500 transition"
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const showConfirm = ref(false)
const password = ref('')

function deleteAccount() {
  // TODO: Call API DELETE /api/user with password confirmation
  console.log('Delete account')
}
</script>
