<template>
  <footer class="glass-card rounded-2xl mx-4 mb-4">
    <div class="px-5 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
      <!-- Copyright -->
      <p class="opacity-50">&copy; {{ currentYear }} {{ appName }}. All rights reserved.</p>

      <!-- Links -->
      <div class="flex items-center gap-4 flex-wrap justify-center">
        <router-link to="/terms" class="opacity-50 hover:opacity-100 transition">Terms</router-link>
        <router-link to="/privacy" class="opacity-50 hover:opacity-100 transition"
          >Privacy</router-link
        >
        <router-link to="/documentation" class="opacity-50 hover:opacity-100 transition"
          >Docs</router-link
        >
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()
const appName = 'G2FA' // TODO: load from API settings
</script>
