import type { Ref } from 'vue'
import { STATUS_META } from '@/types/payroll.types'
import type { PayrollStatus } from '@/types/payroll.types'

export function usePayrollFormatters(currency: Ref<string>) {
  function fmt(amount: number | null | undefined): string {
    if (amount === null || amount === undefined) return '—'
    return new Intl.NumberFormat('en-US', {
      style: 'currency', currency: currency.value, minimumFractionDigits: 2,
    }).format(amount)
  }

  function fmtDate(d: string | null | undefined): string {
    if (!d) return '—'
    return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  }

  function statusLabel(s: PayrollStatus) { return STATUS_META[s]?.label ?? s }
  function statusColor(s: PayrollStatus) { return STATUS_META[s]?.color ?? 'text-gray-400' }
  function statusBg(s: PayrollStatus) { return STATUS_META[s]?.bg ?? 'bg-gray-500/20' }

  function avatar(path: string | null | undefined): string {
    if (!path) return ''
    return path.startsWith('http') ? path : `/storage/${path}`
  }

  function initials(name?: string | null): string {
    return (name ?? '?').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  return { fmt, fmtDate, statusLabel, statusColor, statusBg, avatar, initials }
}
