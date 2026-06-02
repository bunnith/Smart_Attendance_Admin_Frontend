<template>
  <div class="flex items-center gap-3">
    <img
      v-if="src"
      :src="src"
      :alt="name"
      class="w-8 h-8 rounded-full object-cover flex-shrink-0"
    />
    <div
      v-else
      class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold flex-shrink-0"
    >
      {{ initials }}
    </div>
    <div v-if="showInfo">
      <div class="text-sm font-medium leading-tight">{{ name }}</div>
      <div v-if="sub" class="text-xs opacity-40 leading-tight">{{ sub }}</div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{
  name?: string | null
  photo?: string | null
  sub?: string | null
  showInfo?: boolean
}>()
const src = computed(() => {
  if (!props.photo) return ''
  return props.photo.startsWith('http') ? props.photo : `/storage/${props.photo}`
})
const initials = computed(() =>
  (props.name ?? '?')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2),
)
</script>
