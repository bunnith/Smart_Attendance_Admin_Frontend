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
              <div>
                <h2 class="font-bold text-lg">Reset Password</h2>
                <p class="text-xs opacity-40 mt-0.5">For: {{ admin?.name }}</p>
              </div>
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
            <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
              <div
                class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-400"
              >
                This will immediately log out the admin from all devices.
              </div>
              <div>
                <label class="block text-xs font-semibold opacity-60 mb-1.5">New Password *</label>
                <input
                  v-model="form.password"
                  type="password"
                  required
                  minlength="8"
                  placeholder="Min. 8 characters"
                  class="field"
                />
              </div>
              <div>
                <label class="block text-xs font-semibold opacity-60 mb-1.5"
                  >Confirm Password *</label
                >
                <input
                  v-model="form.confirm"
                  type="password"
                  required
                  placeholder="Repeat password"
                  class="field"
                />
              </div>
              <p v-if="mismatch" class="text-xs text-red-400">Passwords do not match.</p>
              <p
                v-if="error"
                class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5"
              >
                {{ error }}
              </p>
              <p
                v-if="successMsg"
                class="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5"
              >
                {{ successMsg }}
              </p>
              <div class="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  @click="close"
                  class="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  :disabled="loading || mismatch"
                  class="px-5 py-2 rounded-xl text-sm font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border border-amber-500/30 transition disabled:opacity-40"
                >
                  {{ loading ? 'Resetting…' : 'Reset Password' }}
                </button>
              </div>
            </form>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { adminsAPI } from '@/api/superadmin/admins.api'
import type { AdminUser } from '@/api/superadmin/admins.api'

const props = defineProps<{ modelValue: boolean; admin?: AdminUser | null }>()
const emit = defineEmits<{ (e: 'update:modelValue', v: boolean): void; (e: 'done'): void }>()

const loading = ref(false)
const error = ref<string | null>(null)
const successMsg = ref<string | null>(null)
const form = ref({ password: '', confirm: '' })
const mismatch = computed(
  () => form.value.confirm.length > 0 && form.value.password !== form.value.confirm,
)

async function handleSubmit() {
  if (!props.admin || mismatch.value) return
  loading.value = true
  error.value = null
  successMsg.value = null
  try {
    const res = await adminsAPI.resetPassword(
      props.admin.id,
      form.value.password,
      form.value.confirm,
    )
    successMsg.value = res.data.message
    form.value = { password: '', confirm: '' }
    emit('done')
  } catch (e: unknown) {
    error.value =
      (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
  } finally {
    loading.value = false
  }
}

function close() {
  emit('update:modelValue', false)
  error.value = null
  successMsg.value = null
  form.value = { password: '', confirm: '' }
}
</script>

<style scoped>
.field {
  width: 100%;
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 0.75rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  transition: all 0.2s ease;
  background-color: rgb(255 255 255 / 0.1);
}

.field:focus {
  outline: none;
  border-color: rgb(167 139 250 / 0.5);
}

.field::placeholder {
  opacity: 0.3;
}
</style>
