<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        @click.self="$emit('update:modelValue', false)"
      >
        <div
          class="bg-[#13172a] border border-white/10 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden"
        >
          <div class="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <h2 class="font-bold">Payslip</h2>
            <div class="flex gap-2">
              <button
                @click="print"
                class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs transition"
              >
                🖨 Print
              </button>
              <button
                @click="$emit('update:modelValue', false)"
                class="p-1.5 rounded-lg hover:bg-white/10 transition opacity-60 hover:opacity-100"
              >
                ✕
              </button>
            </div>
          </div>
          <div v-if="record" id="payslip-area" class="p-6 space-y-4">
            <!-- Header -->
            <div class="flex items-start justify-between">
              <EmployeeAvatar
                :name="record.user?.name"
                :photo="record.user?.profile_photo_path"
                :sub="`${record.user?.position?.name ?? ''} · ${record.user?.department?.name ?? ''}`"
                :show-info="true"
              />
              <div class="text-right">
                <PayrollStatusBadge :status="record.status" />
                <div class="text-xs opacity-40 mt-1">{{ period }}</div>
              </div>
            </div>
            <!-- Earnings / Deductions -->
            <div class="grid grid-cols-2 gap-3">
              <div class="bg-white/5 rounded-xl p-4 space-y-2">
                <p class="text-[10px] font-semibold opacity-50 uppercase tracking-widest mb-2">
                  Earnings
                </p>
                <Row label="Base Salary" :value="fmt(record.base_salary)" />
                <Row label="Overtime Pay" :value="fmt(record.overtime_pay)" color="text-blue-300" />
                <Row
                  label="Holiday Bonus"
                  :value="fmt(record.holiday_bonus)"
                  color="text-yellow-400"
                />
                <Row label="Allowances" :value="fmt(record.allowances)" color="text-teal-400" />
                <div class="border-t border-white/10 pt-2">
                  <Row
                    label="Gross Salary"
                    :value="fmt(record.gross_salary)"
                    bold
                    color="text-green-400"
                  />
                </div>
              </div>
              <div class="bg-white/5 rounded-xl p-4 space-y-2">
                <p class="text-[10px] font-semibold opacity-50 uppercase tracking-widest mb-2">
                  Deductions
                </p>
                <Row label="Absence" :value="fmt(record.absence_deduction)" color="text-red-400" />
                <Row label="Late" :value="fmt(record.late_deduction)" color="text-orange-400" />
                <Row
                  label="NSSF (Emp)"
                  :value="fmt(record.nssf_deduction)"
                  color="text-orange-300"
                />
                <div class="border-t border-white/10 pt-2">
                  <Row
                    label="Total Deductions"
                    :value="
                      fmt(record.absence_deduction + record.late_deduction + record.nssf_deduction)
                    "
                    bold
                    color="text-red-400"
                  />
                </div>
              </div>
            </div>
            <!-- Attendance -->
            <div class="bg-white/5 rounded-xl p-4">
              <p class="text-[10px] font-semibold opacity-50 uppercase tracking-widest mb-3">
                Attendance
              </p>
              <div class="grid grid-cols-4 gap-2 text-center text-sm">
                <div>
                  <div class="text-xl font-bold">{{ record.days_present }}</div>
                  <div class="opacity-40 text-xs">Present</div>
                </div>
                <div>
                  <div class="text-xl font-bold text-red-400">{{ record.days_absent }}</div>
                  <div class="opacity-40 text-xs">Absent</div>
                </div>
                <div>
                  <div class="text-xl font-bold text-yellow-400">{{ record.days_on_leave }}</div>
                  <div class="opacity-40 text-xs">Leave</div>
                </div>
                <div>
                  <div class="text-xl font-bold text-blue-300">{{ record.overtime_hours }}h</div>
                  <div class="opacity-40 text-xs">OT</div>
                </div>
              </div>
            </div>
            <!-- Net Pay -->
            <div
              class="rounded-xl bg-gradient-to-r from-green-900/40 to-teal-900/40 border border-green-500/20 px-6 py-4 flex justify-between items-center"
            >
              <div>
                <div class="text-xs opacity-60">Net Pay</div>
                <div class="text-2xl font-bold text-green-400">{{ fmt(record.net_salary) }}</div>
              </div>
              <div v-if="record.user?.bank_name" class="text-right text-xs opacity-50">
                <div>{{ record.user.bank_name }}</div>
                <div class="font-mono">{{ record.user.bank_account_number }}</div>
              </div>
            </div>
            <p v-if="record.notes" class="text-xs opacity-50 italic">Note: {{ record.notes }}</p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
<script setup lang="ts">
import { computed, ref, defineComponent, h } from 'vue'
import type { PayrollRecord } from '@/types/payroll.types'
import { MONTHS } from '@/types/payroll.types'
import { usePayrollFormatters } from '@/composables/usePayrollFormatters'
import PayrollStatusBadge from './PayrollStatusBadge.vue'
import EmployeeAvatar from './Employeeavatar.vue'

const Row = defineComponent({
  props: ['label', 'value', 'color', 'bold'],
  setup(p) {
    return () =>
      h('div', { class: 'flex justify-between text-xs' }, [
        h('span', { class: 'opacity-60' }, p.label),
        h(
          'span',
          {
            class: [p.bold ? 'font-semibold' : '', p.color ?? 'text-white']
              .filter(Boolean)
              .join(' '),
          },
          p.value,
        ),
      ])
  },
})

const props = defineProps<{ modelValue: boolean; record: PayrollRecord | null; currency: string }>()
defineEmits<{ 'update:modelValue': [v: boolean] }>()

const cur = ref(props.currency)
const { fmt } = usePayrollFormatters(cur)
const period = computed(() =>
  props.record ? `${MONTHS[props.record.month - 1]} ${props.record.year}` : '',
)

function print() {
  const el = document.getElementById('payslip-area')
  if (!el) return
  const w = window.open('', '_blank')
  w?.document.write(`<html><body>${el.innerHTML}</body></html>`)
  w?.document.close()
  w?.print()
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
