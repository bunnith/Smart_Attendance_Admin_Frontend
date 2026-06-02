<template>
  <div class="guest-layout antialiased overflow-x-hidden" :style="bodyStyle">
    <!-- Page Content -->
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Clean white background for the landing / guest pages
const bodyStyle = computed(() => ({
  background: '#ffffff',
  color: '#1a1a2e',
  minHeight: '100vh',
}))
</script>
