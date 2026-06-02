<template>
  <div class="flex items-center justify-between text-sm">
    <span class="opacity-60">{{ label }}</span>
    <span :class="[bold ? 'font-semibold' : '', color]">{{ value }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  value: string
  color?: string
  bold?: boolean
}>()
</script>
  