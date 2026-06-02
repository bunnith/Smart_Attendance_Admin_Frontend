<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[200] flex items-center justify-center p-4"
        @click.self="close"
      >
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 scale-95"
          enter-to-class="opacity-100 scale-100"
        >
          <div v-if="modelValue" class="relative glass-card rounded-2xl w-full max-w-md shadow-2xl">
            <div class="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <h2 class="font-bold text-lg">Impersonate Admin</h2>
              <button
                @click="close"
                class="p-1.5 rounded-lg hover:bg-white/10 opacity-50 hover:opacity-100 transition"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <!-- Step 1: Enter reason -->
            <div v-if="!result" class="p-6 space-y-4">
              <div
                class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-400 leading-relaxed"
              >
                ⚠ Every impersonation is permanently logged and cannot be deleted. Provide a clear
                reason.
              </div>
              <div v-if="target">
                <p class="text-xs opacity-40 mb-1">Impersonating</p>
                <p class="font-semibold">{{ target.name }}</p>
                <p class="text-xs opacity-50">{{ target.company?.name }}</p>
              </div>
              <div>
                <label class="block text-xs font-semibold opacity-60 mb-1.5">Reason *</label>
                <textarea
                  v-model="reason"
                  rows="3"
                  required
                  maxlength="500"
                  placeholder="e.g. Company admin reported issue with attendance records on 2026-03-15"
                  class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition placeholder:opacity-30 resize-none"
                >
                </textarea>
                <p class="text-xs opacity-30 text-right mt-0.5">{{ reason.length }}/500</p>
              </div>
              <p
                v-if="error"
                class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5"
              >
                {{ error }}
              </p>
              <div class="flex items-center justify-end gap-3">
                <button
                  @click="close"
                  class="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition"
                >
                  Cancel
                </button>
                <button
                  @click="doImpersonate"
                  :disabled="!reason.trim() || loading"
                  class="px-5 py-2 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition disabled:opacity-40"
                >
                  {{ loading ? 'Generating…' : 'Generate Token' }}
                </button>
              </div>
            </div>

            <!-- Step 2: Show token -->
            <div v-else class="p-6 space-y-4">
              <div
                class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400"
              >
                ✓ Token created for <strong>{{ result.impersonated.name }}</strong> · expires in 2
                hours
              </div>
              <div>
                <p class="text-xs opacity-40 mb-1.5">Impersonation Token (copy now — shown once)</p>
                <div class="flex items-center gap-2">
                  <code
                    class="flex-1 bg-black/30 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono break-all text-violet-300"
                  >
                    {{ result.token }}
                  </code>
                  <button
                    @click="copyToken"
                    class="shrink-0 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition"
                    title="Copy"
                  >
                    <svg
                      class="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="2"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
                      />
                    </svg>
                  </button>
                </div>
                <p v-if="copied" class="text-xs text-emerald-400 mt-1">Copied to clipboard!</p>
              </div>
              <p class="text-xs opacity-30 italic">{{ result.warning }}</p>
              <div class="flex items-center justify-end gap-3">
                <button
                  @click="endSession"
                  :disabled="loading"
                  class="px-4 py-2 rounded-xl text-sm font-bold bg-red-500/15 hover:bg-red-500/25 text-red-400 border border-red-500/20 transition disabled:opacity-40"
                >
                  End Session Now
                </button>
                <button
                  @click="close"
                  class="px-5 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useSupport } from '@/composables/superadmin/useSupport'
import type { SearchUserResult } from '@/api/superadmin/support.api'

const props = defineProps<{
  modelValue: boolean
  target?: SearchUserResult | null
}>()
const emit = defineEmits<{ (e: 'update:modelValue', v: boolean): void; (e: 'done'): void }>()

const { impersonationToken: result, loading, error, impersonate, endImpersonation } = useSupport()
const reason = ref('')
const copied = ref(false)

watch(
  () => props.modelValue,
  (v) => {
    if (!v) {
      reason.value = ''
      copied.value = false
    }
  },
)

async function doImpersonate() {
  if (!props.target) return
  await impersonate(props.target.id, reason.value)
}

async function endSession() {
  if (!props.target) return
  await endImpersonation(props.target.id)
  emit('done')
  close()
}

function copyToken() {
  if (!result.value) return
  navigator.clipboard.writeText(result.value.token)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}

function close() {
  emit('update:modelValue', false)
  reason.value = ''
  copied.value = false
}
</script>
