import { ref, reactive } from 'vue'
import { payrollAPI } from '@/api/admin/payroll.api'
import type { PayrollSettings } from '@/types/payroll.types'

const DEFAULT_SETTINGS: PayrollSettings = {
  overtime_rate: 1.5,
  holiday_work_rate: 2.0,
  deduct_late: false,
  late_deduction_threshold_minutes: 30,
  late_deduction_amount: 0,
  early_checkin_bonus_amount: 0,
  deduct_early_checkout: false,
  early_checkout_deduction_amount: 0,
  nssf_employee_rate: 0.02,
  nssf_employer_rate: 0.026,
  salary_tax_rate: 0,
  bonus_tax_rate: 0,
  currency: 'USD',
}

export function usePayrollSettings() {
  const settings = reactive<PayrollSettings>({ ...DEFAULT_SETTINGS })
  const loading = ref(false)
  const saving = ref(false)
  const error = ref<string | null>(null)

  async function loadSettings() {
    loading.value = true
    error.value = null
    try {
      const res = await payrollAPI.getSettings()
      Object.assign(settings, res.data)
    } catch (e: any) {
      error.value = e?.response?.data?.message ?? 'Failed to load settings'
    } finally {
      loading.value = false
    }
  }

  async function saveSettings(): Promise<boolean> {
    saving.value = true
    error.value = null
    try {
      const res = await payrollAPI.updateSettings({ ...settings })
      Object.assign(settings, res.data.settings)
      return true
    } catch (e: any) {
      error.value = e?.response?.data?.message ?? 'Failed to save settings'
      return false
    } finally {
      saving.value = false
    }
  }

  function reset() {
    Object.assign(settings, DEFAULT_SETTINGS)
  }

  return { settings, loading, saving, error, loadSettings, saveSettings, reset }
}
