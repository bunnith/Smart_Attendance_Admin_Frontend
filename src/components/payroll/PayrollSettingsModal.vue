<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        @click.self="close"
      >
        <div class="bg-[#13172a] border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl">
          <div class="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <h2 class="font-bold text-sm">Payroll Settings</h2>
            <button
              @click="close"
              class="p-1.5 rounded-lg hover:bg-white/10 opacity-60 hover:opacity-100 transition"
            >
              ✕
            </button>
          </div>
          <div v-if="loading" class="p-10 text-center text-sm opacity-40">Loading…</div>
          <div v-else class="p-6 space-y-5">
            <!-- Currency -->
            <div>
              <label class="block text-xs opacity-60 mb-1">Currency</label>
              <select
                v-model="s.currency"
                class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-white/30"
              >
                <option value="USD">USD ($)</option>
                <option value="KHR">KHR (៛)</option>
                <option value="THB">THB (฿)</option>
              </select>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs opacity-60 mb-1">Overtime Rate (×)</label>
                <input
                  v-model.number="s.overtime_rate"
                  type="number"
                  min="1"
                  max="5"
                  step="0.1"
                  class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label class="block text-xs opacity-60 mb-1">Holiday Work Rate (×)</label>
                <input
                  v-model.number="s.holiday_work_rate"
                  type="number"
                  min="1"
                  max="5"
                  step="0.1"
                  class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label class="block text-xs opacity-60 mb-1">NSSF Employee (%)</label>
                <input
                  v-model.number="nssfEmp"
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label class="block text-xs opacity-60 mb-1">NSSF Employer (%)</label>
                <input
                  v-model.number="nssfEr"
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                />
              </div>
            </div>
            <!-- Late deduction toggle -->
            <div class="bg-white/5 rounded-xl p-4 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-sm font-medium">Late Deduction</span>
                <button
                  @click="s.deduct_late = !s.deduct_late"
                  :class="[
                    'relative w-10 h-5 rounded-full transition',
                    s.deduct_late ? 'bg-purple-600' : 'bg-white/10',
                  ]"
                >
                  <span
                    :class="[
                      'absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform',
                      s.deduct_late ? 'translate-x-5' : '',
                    ]"
                  />
                </button>
              </div>
              <div v-if="s.deduct_late" class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs opacity-60 mb-1">Threshold (min)</label>
                  <input
                    v-model.number="s.late_deduction_threshold_minutes"
                    type="number"
                    min="1"
                    max="120"
                    class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label class="block text-xs opacity-60 mb-1">Amount per occurrence ($)</label>
                  <input
                    v-model.number="s.late_deduction_amount"
                    type="number"
                    min="0"
                    step="0.5"
                    class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                  />
                </div>
              </div>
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
              @click="handleSave"
              :disabled="saving"
              class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-sm font-medium transition"
            >
              {{ saving ? 'Saving…' : 'Save Settings' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import { payrollAPI } from '@/api/admin/payroll.api'
const props = defineProps<{ modelValue: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [v: boolean]; saved: [] }>()
const loading = ref(false)
const saving = ref(false)
const error = ref<string | null>(null)
const nssfEmp = ref(2)
const nssfEr = ref(2.6)
const s = reactive({
  currency: 'USD',
  overtime_rate: 1.5,
  holiday_work_rate: 2.0,
  deduct_late: false,
  late_deduction_threshold_minutes: 30,
  late_deduction_amount: 0,
  nssf_employee_rate: 0.02,
  nssf_employer_rate: 0.026,
})
watch(
  () => props.modelValue,
  async (open) => {
    if (!open) return
    loading.value = true
    try {
      const r = await payrollAPI.getSettings()
      Object.assign(s, r.data)
      nssfEmp.value = s.nssf_employee_rate * 100
      nssfEr.value = s.nssf_employer_rate * 100
    } finally {
      loading.value = false
    }
  },
)
async function handleSave() {
  s.nssf_employee_rate = nssfEmp.value / 100
  s.nssf_employer_rate = nssfEr.value / 100
  saving.value = true
  error.value = null
  try {
    await payrollAPI.updateSettings({ ...s })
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
