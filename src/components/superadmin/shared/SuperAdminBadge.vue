<template>
  <span
    class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize"
    :class="classes"
  >
    <span v-if="dot" class="w-1.5 h-1.5 rounded-full" :class="dotColor"></span>
    {{ label ?? value }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  value: string
  label?: string
  dot?: boolean
}>()

// Map value → Tailwind classes
const MAP: Record<string, { pill: string; dot: string }> = {
  // Company status
  active: { pill: 'bg-emerald-500/15 text-emerald-400', dot: 'bg-emerald-400' },
  trial: { pill: 'bg-blue-500/15 text-blue-400', dot: 'bg-blue-400' },
  suspended: { pill: 'bg-amber-500/15 text-amber-400', dot: 'bg-amber-400' },
  expired: { pill: 'bg-red-500/15 text-red-400', dot: 'bg-red-400' },
  // Plans
  free: { pill: 'bg-slate-500/15 text-slate-400', dot: 'bg-slate-400' },
  pro: { pill: 'bg-violet-500/15 text-violet-400', dot: 'bg-violet-400' },
  enterprise: { pill: 'bg-amber-500/15 text-amber-400', dot: 'bg-amber-400' },
  // Roles
  admin: { pill: 'bg-purple-500/15 text-purple-400', dot: 'bg-purple-400' },
  hr: { pill: 'bg-cyan-500/15 text-cyan-400', dot: 'bg-cyan-400' },
  super_admin: { pill: 'bg-rose-500/15 text-rose-400', dot: 'bg-rose-400' },
  // Login logs
  success: { pill: 'bg-emerald-500/15 text-emerald-400', dot: 'bg-emerald-400' },
  failed: { pill: 'bg-red-500/15 text-red-400', dot: 'bg-red-400' },
  locked: { pill: 'bg-amber-500/15 text-amber-400', dot: 'bg-amber-400' },
  // Requests
  pending: { pill: 'bg-blue-500/15 text-blue-400', dot: 'bg-blue-400' },
  approved: { pill: 'bg-emerald-500/15 text-emerald-400', dot: 'bg-emerald-400' },
  rejected: { pill: 'bg-red-500/15 text-red-400', dot: 'bg-red-400' },
  // On/Off
  enabled: { pill: 'bg-emerald-500/15 text-emerald-400', dot: 'bg-emerald-400' },
  disabled: { pill: 'bg-red-500/15 text-red-400', dot: 'bg-red-400' },
}

const resolved = computed(
  () =>
    MAP[props.value?.toLowerCase()] ?? { pill: 'bg-white/10 text-white/50', dot: 'bg-white/30' },
)
const classes = computed(() => resolved.value.pill)
const dotColor = computed(() => resolved.value.dot)
</script>
