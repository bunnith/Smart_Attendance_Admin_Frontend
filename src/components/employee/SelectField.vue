<template>
  <div class="relative" :class="$attrs.class">
    <select
      :value="modelValue"
      @change="
        emit(
          'update:modelValue',
          ($event.target as HTMLSelectElement).value === ''
            ? ''
            : isNaN(Number(($event.target as HTMLSelectElement).value))
              ? ($event.target as HTMLSelectElement).value
              : Number(($event.target as HTMLSelectElement).value),
        )
      "
      class="w-full px-3 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm appearance-none pr-8 focus:border-white/40 transition"
    >
      <option v-if="placeholder" value="" class="bg-gray-900">{{ placeholder }}</option>
      <option v-for="opt in options" :key="opt.value" :value="opt.value" class="bg-gray-900">
        {{ opt.label }}
      </option>
    </select>
    <svg
      class="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-40 pointer-events-none"
      fill="none"
      viewBox="0 0 24 24"
      stroke-width="2.5"
      stroke="currentColor"
    >
      <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
  </div>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })
defineProps<{
  modelValue: string | number | ''
  options: { value: string | number; label: string }[]
  placeholder?: string
}>()
const emit = defineEmits(['update:modelValue'])
</script>
