<template>
  <!-- Summary stat cards shown above the payroll table -->
  <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
    <div
      v-for="card in cards"
      :key="card.label"
      class="rounded-xl bg-white/5 border border-white/10 p-4 flex flex-col gap-1"
    >
      <span class="text-xs opacity-50">{{ card.label }}</span>
      <span :class="['text-base font-bold', card.color]">{{ card.value }}</span>
      <span v-if="card.sub" class="text-xs opacity-40">{{ card.sub }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PayrollTotals } from '@/types/payroll.types'

const props = defineProps<{
  totals: PayrollTotals | null
  formatCurrency: (v: number | null) => string
}>()

const cards = computed(() => {
  const t = props.totals
  if (!t) return []
  return [
    {
      label: 'Total Employees',
      value: t.total_employees,
      color: 'text-white',
      sub: `${t.draft_count} draft · ${t.approved_count} approved · ${t.paid_count} paid`,
    },
    {
      label: 'Total Net Salary',
      value: props.formatCurrency(t.total_net_salary),
      color: 'text-green-400',
      sub: null,
    },
    {
      label: 'Base Salary',
      value: props.formatCurrency(t.total_base_salary),
      color: 'text-blue-300',
      sub: null,
    },
    {
      label: 'Total Allowances',
      value: props.formatCurrency(t.total_allowances),
      color: 'text-teal-400',
      sub: null,
    },
    {
      label: 'Absence Deducted',
      value: props.formatCurrency(t.total_absence_deduction),
      color: 'text-red-400',
      sub: null,
    },
    {
      label: 'NSSF Deducted',
      value: props.formatCurrency(t.total_nssf),
      color: 'text-orange-400',
      sub: null,
    },
  ]
})
</script>
