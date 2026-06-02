<template>
  <span :class="['status-badge', cls]">{{ label }}</span>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePayrollFormatters } from '@/composables/usePayrollFormatters'
import type { PayrollStatus } from '@/types/payroll.types'

const props = defineProps<{ status: PayrollStatus }>()
const cur = ref('USD')
const { statusLabel } = usePayrollFormatters(cur)

const label = computed(() => statusLabel(props.status))
const cls = computed(() => {
  if (props.status === 'draft') return 'badge-draft'
  if (props.status === 'approved') return 'badge-approved'
  if (props.status === 'paid') return 'badge-paid'
  return ''
})
</script>

<style scoped>
.status-badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
}
.badge-draft {
  background: #fef9c3;
  color: #92400e;
}
.badge-approved {
  background: #dbeafe;
  color: #1d4ed8;
}
.badge-paid {
  background: #d1fae5;
  color: #065f46;
}
</style>
