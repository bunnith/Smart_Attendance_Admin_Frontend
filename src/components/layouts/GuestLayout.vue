<template>
  <div class="guest-layout antialiased overflow-x-hidden" :style="bodyStyle">
    <!-- Decorative Blobs -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none" style="z-index: 0">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
      <div class="blob blob-4"></div>
    </div>

    <!-- Page Content -->
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Default theme gradient — matches G2FA default theme
const bodyStyle = computed(() => ({
  background:
    'linear-gradient(135deg, var(--dark-bg-from, #0f0c29), var(--dark-bg-via, #302b63), var(--dark-bg-to, #24243e))',
  color: 'var(--font-color-dark, #bfdbfe)',
  minHeight: '100vh',
}))
</script>
