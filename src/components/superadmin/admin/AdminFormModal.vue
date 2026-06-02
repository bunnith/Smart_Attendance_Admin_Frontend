<!-- AdminFormModal.vue -->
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
          <div v-if="modelValue" class="relative glass-card rounded-2xl w-full max-w-lg shadow-2xl">
            <div class="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <h2 class="font-bold text-lg">{{ editData ? 'Edit Admin' : 'Create Admin' }}</h2>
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
              <div>
                <label class="block text-xs font-semibold opacity-60 mb-1.5">Name *</label>
                <input
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="John Doe"
                  class="field"
                />
              </div>
              <div>
                <label class="block text-xs font-semibold opacity-60 mb-1.5">Email *</label>
                <input
                  v-model="form.email"
                  type="email"
                  required
                  placeholder="john@company.com"
                  class="field"
                />
              </div>
              <div v-if="!editData">
                <label class="block text-xs font-semibold opacity-60 mb-1.5">Password *</label>
                <input
                  v-model="form.password"
                  type="password"
                  required
                  placeholder="Min. 8 characters"
                  class="field"
                />
              </div>
              <div>
                <label class="block text-xs font-semibold opacity-60 mb-1.5">Role *</label>
                <select v-model="form.role" required class="field">
                  <option value="admin">Admin</option>
                  <option value="hr">HR</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold opacity-60 mb-1.5">Company ID *</label>
                <input
                  v-model.number="form.company_id"
                  type="number"
                  required
                  placeholder="Company ID"
                  class="field"
                />
                <p class="text-xs opacity-40 mt-1">Enter the numeric ID of the company.</p>
              </div>
              <div v-if="editData">
                <label class="flex items-center gap-2 cursor-pointer">
                  <div
                    @click="form.is_active = !form.is_active"
                    class="w-10 h-5 rounded-full transition-colors duration-200 flex items-center px-0.5"
                    :class="form.is_active ? 'bg-emerald-500/40' : 'bg-white/10'"
                  >
                    <div
                      class="w-4 h-4 rounded-full bg-white shadow transition-transform duration-200"
                      :class="form.is_active ? 'translate-x-5' : 'translate-x-0'"
                    ></div>
                  </div>
                  <span class="text-sm font-medium">Account Active</span>
                </label>
              </div>

              <p
                v-if="error"
                class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5"
              >
                {{ error }}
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
                  :disabled="loading"
                  class="px-5 py-2 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition disabled:opacity-40"
                >
                  {{ loading ? 'Saving…' : editData ? 'Save Changes' : 'Create Admin' }}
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
import { ref, watch } from 'vue'
import { adminsAPI } from '@/api/superadmin/admins.api'
import type { AdminUser } from '@/api/superadmin/admins.api'

const props = defineProps<{ modelValue: boolean; editData?: AdminUser | null }>()
const emit = defineEmits<{ (e: 'update:modelValue', v: boolean): void; (e: 'saved'): void }>()

const loading = ref(false)
const error = ref<string | null>(null)
const form = ref({
  name: '',
  email: '',
  password: '',
  role: 'admin' as 'admin' | 'hr',
  company_id: undefined as number | undefined,
  is_active: true,
})

watch(
  () => props.editData,
  (d) => {
    if (d)
      form.value = {
        name: d.name,
        email: d.email,
        password: '',
        role: d.role,
        company_id: d.company_id,
        is_active: d.is_active,
      }
    else
      form.value = {
        name: '',
        email: '',
        password: '',
        role: 'admin',
        company_id: undefined,
        is_active: true,
      }
  },
  { immediate: true },
)

async function handleSubmit() {
  loading.value = true
  error.value = null
  try {
    if (props.editData) {
      await adminsAPI.update(props.editData.id, {
        name: form.value.name,
        email: form.value.email,
        role: form.value.role,
        company_id: form.value.company_id,
        is_active: form.value.is_active,
      })
    } else {
      await adminsAPI.create({
        name: form.value.name,
        email: form.value.email,
        password: form.value.password,
        role: form.value.role,
        company_id: form.value.company_id!,
      })
    }
    emit('saved')
    close()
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
