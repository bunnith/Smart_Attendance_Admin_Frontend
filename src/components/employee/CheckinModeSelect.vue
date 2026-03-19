<template>
  <div ref="rootRef" class="space-y-2">
    <!-- Dropdown trigger -->
    <div
      class="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/8 cursor-pointer transition select-none"
      @click="isOpen = !isOpen"
    >
      <div class="min-w-0">
        <!-- <p class="text-[11px] uppercase tracking-wide opacity-55">Check in/out mode</p> -->
        <p class="text-sm font-medium truncate">{{ selectedSummary }}</p>
      </div>
      <div
        class="w-7 h-7 rounded-lg flex items-center justify-center border transition pointer-events-none"
        :class="
          isOpen
            ? 'bg-blue-600/20 border-blue-500/50 text-blue-300'
            : 'bg-white/8 border-white/25 text-white/70'
        "
      >
        <svg
          class="w-4 h-4 transition-transform"
          :class="isOpen ? 'rotate-180' : ''"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2.3"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </div>

    <div v-if="isOpen" class="space-y-2 p-1 rounded-xl border border-white/10 bg-white/3">
      <!-- Select All toggle -->
      <div
        class="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/8 cursor-pointer transition select-none"
        @click="toggleAll"
      >
        <span class="text-sm font-medium">Select All</span>
        <div
          class="w-5 h-5 rounded flex items-center justify-center border transition pointer-events-none"
          :class="allSelected ? 'bg-blue-600 border-blue-500' : 'bg-white/8 border-white/25'"
        >
          <svg
            v-if="someSelected && !allSelected"
            class="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="3"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14" />
          </svg>
          <svg
            v-else-if="allSelected"
            class="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="3"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
        </div>
      </div>

      <!-- Individual options -->
      <div
        v-for="option in options"
        :key="option.value"
        class="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/8 cursor-pointer transition select-none"
        @click="toggle(option.value)"
      >
        <div class="flex items-center gap-2">
          <span class="text-base opacity-70">{{ option.icon }}</span>
          <span class="text-sm">{{ option.label }}</span>
        </div>
        <div
          class="w-5 h-5 rounded flex items-center justify-center border transition pointer-events-none"
          :class="
            isSelected(option.value) ? 'bg-blue-600 border-blue-500' : 'bg-white/8 border-white/25'
          "
        >
          <svg
            v-if="isSelected(option.value)"
            class="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="3"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Empty hint -->
    <p v-if="!someSelected && isOpen" class="text-[11px] opacity-40 px-1">
      No restriction — employee can use any method allowed by the location.
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{
  modelValue: string[]
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', val: string[]): void
}>()

const options = [
  { value: 'auto_geofence', label: 'Auto Geofence', icon: '📍' },
  { value: 'gps', label: 'GPS', icon: '🛰️' },
  { value: 'gps_wifi', label: 'GPS + WiFi', icon: '📶' },
  { value: 'qr', label: 'QR Code', icon: '📷' },
  { value: 'manual', label: 'Manual', icon: '✋' },
]

const allValues = options.map((o) => o.value)
const isOpen = ref(false)
const rootRef = ref<HTMLElement | null>(null)

const allSelected = computed(() => allValues.every((v) => props.modelValue.includes(v)))
const someSelected = computed(() => props.modelValue.length > 0)
const selectedSummary = computed(() => {
  if (!someSelected.value) return 'Please Select Method'
  if (allSelected.value) return 'All methods selected'
  return props.modelValue.map((value) => labelFor(value)).join(', ')
})

function isSelected(value: string): boolean {
  return props.modelValue.includes(value)
}

function toggle(value: string) {
  const current = [...props.modelValue]
  const idx = current.indexOf(value)
  if (idx === -1) {
    current.push(value)
  } else {
    current.splice(idx, 1)
  }
  emit('update:modelValue', current)
}

function toggleAll() {
  if (allSelected.value) {
    emit('update:modelValue', [])
  } else {
    emit('update:modelValue', [...allValues])
  }
}

function labelFor(value: string): string {
  return options.find((o) => o.value === value)?.label ?? value
}

function handleOutsideClick(event: MouseEvent) {
  const target = event.target as Node | null
  if (!target || !rootRef.value) return
  if (!rootRef.value.contains(target)) {
    isOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('click', handleOutsideClick)
})

onBeforeUnmount(() => {
  window.removeEventListener('click', handleOutsideClick)
})
</script>
