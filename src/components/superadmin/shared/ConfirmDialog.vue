<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[200] flex items-center justify-center p-4"
        @click.self="!requireInput && emit('update:modelValue', false)"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

        <!-- Dialog -->
        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 scale-95"
          enter-to-class="opacity-100 scale-100"
        >
          <div
            v-if="modelValue"
            class="relative glass-card rounded-2xl p-6 w-full max-w-md shadow-2xl"
          >
            <!-- Icon -->
            <div class="flex items-start gap-4">
              <div
                class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                :class="iconBg"
              >
                <svg
                  class="w-5 h-5"
                  :class="iconColor"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                  />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="font-bold text-lg">{{ title }}</h3>
                <p class="text-sm opacity-60 mt-1">{{ message }}</p>

                <!-- Require type input (e.g. "DELETE") -->
                <div v-if="requireInput" class="mt-4">
                  <p class="text-xs opacity-50 mb-1.5">
                    Type
                    <span class="font-bold opacity-100 text-red-400">{{ requireInput }}</span> to
                    confirm
                  </p>
                  <input
                    v-model="typedValue"
                    type="text"
                    :placeholder="requireInput"
                    class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-red-400/50 transition placeholder:opacity-30"
                    @keydown.enter="handleConfirm"
                  />
                </div>

                <!-- Optional note slot -->
                <slot />
              </div>
            </div>

            <!-- Actions -->
            <div class="flex items-center justify-end gap-3 mt-6">
              <button
                @click="emit('update:modelValue', false)"
                class="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition"
              >
                Cancel
              </button>
              <button
                @click="handleConfirm"
                :disabled="requireInput ? typedValue !== requireInput : false"
                class="px-4 py-2 rounded-xl text-sm font-bold transition disabled:opacity-30 disabled:cursor-not-allowed"
                :class="confirmClass"
              >
                {{ loading ? 'Processing…' : confirmLabel }}
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  modelValue: boolean
  title: string
  message: string
  confirmLabel?: string
  variant?: 'danger' | 'warning' | 'info'
  requireInput?: string
  loading?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'confirm'): void
}>()

const typedValue = ref('')

const variant = computed(() => props.variant ?? 'danger')

const iconBg = computed(
  () =>
    ({
      danger: 'bg-red-500/15',
      warning: 'bg-amber-500/15',
      info: 'bg-blue-500/15',
    })[variant.value],
)

const iconColor = computed(
  () =>
    ({
      danger: 'text-red-400',
      warning: 'text-amber-400',
      info: 'text-blue-400',
    })[variant.value],
)

const confirmClass = computed(
  () =>
    ({
      danger: 'bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30',
      warning: 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border border-amber-500/30',
      info: 'bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 border border-blue-500/30',
    })[variant.value],
)

function handleConfirm() {
  if (props.requireInput && typedValue.value !== props.requireInput) return
  emit('confirm')
  typedValue.value = ''
}
</script>
