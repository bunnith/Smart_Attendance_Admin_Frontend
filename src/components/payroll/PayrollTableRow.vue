<template>
  <tr class="border-b border-white/5 hover:bg-white/5 transition">
    <!-- Employee -->
    <td class="px-4 py-3 whitespace-nowrap">
      <div class="flex items-center gap-3">
        <img
          v-if="avatarUrl(rec.user?.profile_photo_path)"
          :src="avatarUrl(rec.user?.profile_photo_path)"
          class="w-8 h-8 rounded-full object-cover"
          :alt="rec.user?.name"
        />
        <div
          v-else
          class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold"
        >
          {{ initials(rec.user?.name) }}
        </div>
        <div>
          <div class="text-sm font-medium">{{ rec.user?.name ?? '—' }}</div>
          <div class="text-xs opacity-40">
            {{ rec.user?.staff_id ?? rec.user?.department?.name }}
          </div>
        </div>
      </div>
    </td>

    <!-- Attendance -->
    <td class="px-3 py-3 text-center text-sm">{{ rec.total_working_days }}</td>
    <td class="px-3 py-3 text-center text-sm text-green-400">{{ rec.days_present }}</td>
    <td class="px-3 py-3 text-center text-sm text-red-400">{{ rec.days_absent }}</td>
    <td class="px-3 py-3 text-center text-sm text-yellow-400">{{ rec.days_on_leave }}</td>
    <td class="px-3 py-3 text-center text-sm">{{ rec.overtime_hours }}h</td>
    <td class="px-3 py-3 text-center text-sm text-orange-400">{{ rec.late_occurrences }}</td>

    <!-- Financial -->
    <td class="px-3 py-3 text-right text-sm">{{ fmt(rec.base_salary) }}</td>
    <td class="px-3 py-3 text-right text-sm text-red-400">{{ fmt(rec.absence_deduction) }}</td>
    <td class="px-3 py-3 text-right text-sm text-teal-400">{{ fmt(rec.allowances) }}</td>
    <td class="px-3 py-3 text-right text-sm text-blue-300">{{ fmt(rec.overtime_pay) }}</td>
    <td class="px-3 py-3 text-right text-sm text-orange-400">{{ fmt(rec.nssf_deduction) }}</td>
    <td class="px-3 py-3 text-right text-sm font-semibold text-green-400">
      {{ fmt(rec.net_salary) }}
    </td>

    <!-- Status -->
    <td class="px-3 py-3 text-center">
      <PayrollStatusBadge :status="rec.status" />
    </td>

    <!-- Actions -->
    <td class="px-3 py-3">
      <div class="flex items-center justify-end gap-1">
        <!-- View payslip -->
        <button
          @click="$emit('view', rec)"
          class="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
          title="View Payslip"
        >
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
          </svg>
        </button>

        <!-- Adjust (draft only) -->
        <button
          v-if="rec.status === 'draft'"
          @click="$emit('adjust', rec)"
          class="p-1.5 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 text-purple-400 transition"
          title="Adjust Allowances"
        >
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z"
            />
          </svg>
        </button>

        <!-- Approve (draft only) -->
        <button
          v-if="rec.status === 'draft'"
          @click="$emit('approve', rec.id)"
          class="p-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 transition"
          title="Approve"
        >
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
        </button>

        <!-- Mark paid (approved only) -->
        <button
          v-if="rec.status === 'approved'"
          @click="$emit('markPaid', rec.id)"
          class="p-1.5 rounded-lg bg-green-600/20 hover:bg-green-600/40 text-green-400 transition"
          title="Mark as Paid"
        >
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 1 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75"
            />
          </svg>
        </button>
      </div>
    </td>
  </tr>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { PayrollRecord } from '@/types/payroll.types'
import PayrollStatusBadge from './PayrollStatusBadge.vue'
import { usePayrollFormatters } from '@/composables/usePayrollFormatters'

const props = defineProps<{
  rec: PayrollRecord
  currency: string
}>()

defineEmits<{
  view: [rec: PayrollRecord]
  adjust: [rec: PayrollRecord]
  approve: [id: number]
  markPaid: [id: number]
}>()

const currency = ref(props.currency)
const { formatCurrency, avatarUrl } = usePayrollFormatters(currency)

function fmt(v: number | null | undefined) {
  return formatCurrency(v ?? null)
}

function initials(name?: string): string {
  if (!name) return '?'
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}
</script>
