<template>
  <div :class="['glass-card rounded-2xl', padding, className]">
    <slot />
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    padding?: string
    className?: string
  }>(),
  {
    padding: 'p-6',
    className: '',
  },
)
</script>
