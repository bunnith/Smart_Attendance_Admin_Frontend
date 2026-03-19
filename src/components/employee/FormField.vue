<template>
  <div :class="$attrs.class">
    <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5">
      {{ label }}<span v-if="required" class="text-red-400 ml-0.5">*</span>
    </label>
    <slot />
    <p v-if="error" class="mt-1 text-[11px] text-red-400">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ label: string; required?: boolean; error?: string }>()
defineOptions({ inheritAttrs: false })
</script>
