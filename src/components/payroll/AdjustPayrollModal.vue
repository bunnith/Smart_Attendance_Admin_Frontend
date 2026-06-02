<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        @click.self="close"
      >
        <div class="bg-[#13172a] border border-white/10 rounded-2xl w-full max-w-md shadow-2xl">
          <div class="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <h2 class="font-bold text-sm">Adjust Payroll</h2>
            <button
              @click="close"
              class="p-1.5 rounded-lg hover:bg-white/10 opacity-60 hover:opacity-100 transition"
            >
              ✕
            </button>
          </div>
          <div class="p-6 space-y-4">
            <p v-if="record" class="text-xs opacity-60">
              Employee:
              <span class="text-white font-medium">{{ record.user?.name }}</span> &nbsp;·&nbsp;
              Current net:
              <span class="text-green-400 font-semibold">{{ fmt(record.net_salary) }}</span>
            </p>
            <div>
              <label class="block text-xs opacity-60 mb-1">Allowances Override ($)</label>
              <input
                v-model.number="form.allowances"
                type="number"
                min="0"
                step="0.01"
                class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-white/30 transition"
                placeholder="0.00"
              />
            </div>
            <div>
              <label class="block text-xs opacity-60 mb-1">Notes (optional)</label>
              <textarea
                v-model="form.notes"
                rows="3"
                class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-white/30 transition resize-none"
                placeholder="Reason…"
              />
            </div>
            <p v-if="error" class="text-red-400 text-xs">{{ error }}</p>
          </div>
          <div class="px-6 pb-6 flex justify-end gap-2">
            <button
              @click="close"
              class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-medium transition"
            >
              Cancel
            </button>
            <button
              @click="save"
              :disabled="saving"
              class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-sm font-medium transition"
            >
              {{ saving ? 'Saving…' : 'Save' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
<script setup lang="ts">
import { ref, watch, reactive } from 'vue'
import type { PayrollRecord } from '@/types/payroll.types'
import { payrollAPI } from '@/api/admin/payroll.api'
import { usePayrollFormatters } from '@/composables/usePayrollFormatters'
const props = defineProps<{
  modelValue: boolean
  record: PayrollRecord | null
  currency?: string
}>()
const emit = defineEmits<{ 'update:modelValue': [v: boolean]; saved: [] }>()
const cur = ref(props.currency ?? 'USD')
const { fmt } = usePayrollFormatters(cur)
const saving = ref(false)
const error = ref<string | null>(null)
const form = reactive({ allowances: 0, notes: '' })
watch(
  () => props.record,
  (r) => {
    if (r) {
      form.allowances = r.allowances ?? 0
      form.notes = r.notes ?? ''
    }
  },
)
async function save() {
  if (!props.record) return
  saving.value = true
  error.value = null
  try {
    await payrollAPI.adjust(props.record.id, form)
    emit('saved')
    close()
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Failed'
  } finally {
    saving.value = false
  }
}
function close() {
  emit('update:modelValue', false)
}
</script>
<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
