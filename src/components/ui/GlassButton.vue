<template>
  <button
    :type="type"
    :class="[
      'font-semibold transition-all duration-200 rounded-xl',
      sizeClasses,
      variantClasses,
      { 'opacity-50 cursor-not-allowed': disabled },
    ]"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    type?: 'button' | 'submit' | 'reset'
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
  }>(),
  {
    type: 'button',
    variant: 'primary',
    size: 'md',
    disabled: false,
  },
)

const sizeClasses = computed(
  () =>
    ({
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-6 py-2',
      lg: 'px-8 py-3 text-lg',
    })[props.size],
)

const variantClasses = computed(
  () =>
    ({
      primary:
        'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/25 hover:from-blue-500 hover:to-indigo-500',
      secondary: 'border border-white/20 hover:bg-white/10',
      danger: 'bg-red-600/80 text-white hover:bg-red-500',
      ghost: 'hover:bg-white/10',
    })[props.variant],
)
</script>
