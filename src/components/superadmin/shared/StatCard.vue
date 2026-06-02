<template>
  <div
    class="glass-card rounded-2xl p-5 flex items-start gap-4 transition-all duration-300 hover:scale-[1.02]"
  >
    <div class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" :class="iconBg">
      <svg
        class="w-5 h-5"
        :class="iconColor"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="2"
        stroke="currentColor"
      >
        <path stroke-linecap="round" stroke-linejoin="round" :d="iconPath" />
      </svg>
    </div>
    <div class="flex-1 min-w-0">
      <p class="text-xs font-semibold uppercase tracking-widest opacity-40 truncate">{{ label }}</p>
      <p class="text-2xl font-bold mt-0.5 leading-none">
        <span
          v-if="loading"
          class="inline-block w-16 h-6 rounded-lg bg-white/10 animate-pulse"
        ></span>
        <template v-else>{{ formattedValue }}</template>
      </p>
      <p v-if="sub" class="text-xs opacity-40 mt-1 truncate">{{ sub }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  label: string
  value: number | string
  sub?: string
  iconPath: string
  iconBg?: string
  iconColor?: string
  loading?: boolean
}>()

const iconBg = computed(() => props.iconBg ?? 'bg-violet-500/20')
const iconColor = computed(() => props.iconColor ?? 'text-violet-400')

const formattedValue = computed(() => {
  if (typeof props.value === 'number') {
    return props.value.toLocaleString()
  }
  return props.value
})
</script>
