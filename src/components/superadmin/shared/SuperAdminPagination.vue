<template>
  <div v-if="lastPage > 1" class="flex items-center justify-between gap-4 pt-2">
    <p class="text-xs opacity-40">{{ from }}–{{ to }} of {{ total }} results</p>
    <div class="flex items-center gap-1">
      <button
        @click="emit('change', currentPage - 1)"
        :disabled="currentPage <= 1"
        class="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 transition disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>

      <template v-for="page in visiblePages" :key="page">
        <span
          v-if="page === '...'"
          class="w-8 h-8 flex items-center justify-center text-xs opacity-30"
          >…</span
        >
        <button
          v-else
          @click="emit('change', page as number)"
          class="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold border transition"
          :class="
            page === currentPage
              ? 'bg-violet-500/20 text-violet-400 border-violet-500/30'
              : 'bg-white/5 hover:bg-white/10 border-white/10'
          "
        >
          {{ page }}
        </button>
      </template>

      <button
        @click="emit('change', currentPage + 1)"
        :disabled="currentPage >= lastPage"
        class="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 transition disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  currentPage: number
  lastPage: number
  total: number
  perPage?: number
}>()

const emit = defineEmits<{ (e: 'change', page: number): void }>()

const perPage = computed(() => props.perPage ?? 20)
const from = computed(() => Math.min((props.currentPage - 1) * perPage.value + 1, props.total))
const to = computed(() => Math.min(props.currentPage * perPage.value, props.total))

const visiblePages = computed(() => {
  const pages: (number | string)[] = []
  const last = props.lastPage
  const curr = props.currentPage

  if (last <= 7) {
    for (let i = 1; i <= last; i++) pages.push(i)
    return pages
  }

  pages.push(1)
  if (curr > 3) pages.push('...')
  for (let i = Math.max(2, curr - 1); i <= Math.min(last - 1, curr + 1); i++) pages.push(i)
  if (curr < last - 2) pages.push('...')
  pages.push(last)
  return pages
})
</script>
