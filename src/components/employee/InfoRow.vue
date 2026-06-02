<template>
  <div class="flex items-start justify-between gap-3 py-2 border-b border-white/5 last:border-0">
    <span class="text-xs uppercase tracking-wider opacity-40 shrink-0">{{ label }}</span>
    <span v-if="displayValue" class="text-sm text-right">{{ displayValue }}</span>
    <span v-else class="opacity-30 text-right">--</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  label: string
  value?: string | number | null
}>()

const displayValue = computed(() => {
  if (props.value === null || props.value === undefined || props.value === '') {
    return null
  }
  return props.value
})
</script>
