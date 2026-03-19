<template>
  <span
    v-if="label"
    class="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide"
    :class="badgeClass"
    >{{ label }}</span
  >
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  label: string | null
  type: 'checkin' | 'checkout'
}>()

const badgeClass = computed(() => {
  if (props.type === 'checkin') {
    if (props.label === 'early') return 'bg-blue-500/20 text-blue-400'
    if (props.label === 'late') return 'bg-red-500/20 text-red-400'
    if (props.label === 'fine') return 'bg-emerald-500/20 text-emerald-400'
  }
  if (props.type === 'checkout') {
    if (props.label === 'early') return 'bg-amber-500/20 text-amber-400'
    if (props.label === 'over') return 'bg-purple-500/20 text-purple-400'
    if (props.label === 'fine') return 'bg-emerald-500/20 text-emerald-400'
  }
  return ''
})
</script>
