export type PayrollTab = 'payroll' | 'setup' | 'bonus' | 'allowance' | 'deduct' | 'history'

export interface TabDef {
  key: PayrollTab
  label: string
  icon: string
}

export const PAYROLL_TABS: TabDef[] = [
  { key: 'payroll', label: 'New Payroll', icon: 'calculator' },
  { key: 'setup', label: 'Setup Salary', icon: 'settings' },
  { key: 'bonus', label: 'Bonus/Incentive', icon: 'gift' },
  { key: 'allowance', label: 'Allowance', icon: 'plus-circle' },
  { key: 'deduct', label: 'Deduct Salary', icon: 'minus-circle' },
  { key: 'history', label: 'History', icon: 'clock' },
]

// Core employee (used everywhere)
export interface PayrollUser {
  id: number
  name: string
  staff_id: string | null
  email: string
  profile_photo_path: string | null
  salary: number
  gender?: string | null
  bank_account_number?: string | null
  bank_account_name?: string | null
  bank_name?: string | null
  department?: { id: number; name: string }
  position?: { id: number; name: string }
}

// Setup Salary
export interface SetupSalaryRecord {
  id: number
  user: PayrollUser
  base_salary: number
  daily_rate: number
  allowances: number
  has_spouse: boolean
  is_resident: boolean
  number_of_dependents: number
}

export interface SetupSalaryPayload {
  user_id: number
  base_salary: number
  allowances?: number
  has_spouse?: boolean
  is_resident?: boolean
  number_of_dependents?: number
}

// Bonus / Incentive
export interface BonusRecord {
  id: number
  user_id: number
  user?: PayrollUser
  title: string
  amount: number
  date: string
  notes?: string | null
  created_at?: string
}

export interface BonusPayload {
  user_ids: number[]
  title: string
  amount: number
  date: string
  notes?: string
}

// Allowance
export interface AllowanceRecord {
  id: number
  user_id: number
  user?: PayrollUser
  title: string
  amount: number
  is_active: boolean
  created_at?: string
}

export interface AllowancePayload {
  user_ids: number[]
  title: string
  amount: number
  is_active?: boolean
}

// Deduct Salary
export type DeductAmountType = 'amount' | 'percentage'

export interface DeductRecord {
  id: number
  user_id: number
  user?: PayrollUser
  title: string
  amount: number
  amount_type: DeductAmountType
  percentage_from: string
  date: string
  repeat: boolean
  created_at?: string
}

export interface DeductPayload {
  user_ids: number[]
  title: string
  amount: number
  amount_type: DeductAmountType
  percentage_from?: string
  date: string
  repeat?: boolean
}

// Payroll Record (main calculation result)
export interface PayrollRecord {
  id: number
  user_id: number
  company_id: number
  year: number
  month: number
  total_working_days: number
  days_present: number
  days_absent: number
  days_on_leave: number
  days_holiday: number
  days_worked_on_holiday: number
  late_occurrences: number
  early_checkin_count: number
  early_checkout_count: number
  overtime_hours: number
  base_salary: number
  daily_rate: number
  absence_deduction: number
  unpaid_leave_deduction: number
  late_deduction: number
  early_checkout_deduction: number
  custom_deductions: number
  overtime_pay: number
  holiday_bonus: number
  allowances: number
  bonuses: number
  early_checkin_bonus: number
  nssf_deduction: number
  salary_tax: number
  bonus_tax: number
  gross_salary: number
  net_salary: number
  status: 'draft' | 'approved' | 'paid'
  notes: string | null
  approved_by?: number | null
  approved_at: string | null
  paid_at: string | null
  user?: PayrollUser
  approvedBy?: { id: number; name: string }
}

export interface PayrollTotals {
  total_employees: number
  total_net_salary: number
  total_base_salary: number
  total_absence_deduction: number
  total_overtime: number
  total_holiday_bonus: number
  total_nssf: number
  total_allowances: number
  total_bonuses: number
  total_early_checkin_bonus: number
  total_unpaid_leave: number
  total_late_deduction: number
  total_early_checkout: number
  total_custom_deductions: number
  total_salary_tax: number
  total_bonus_tax: number
  draft_count: number
  approved_count: number
  paid_count: number
}

// Settings
export interface PayrollSettings {
  id?: number
  company_id?: number
  overtime_rate: number
  holiday_work_rate: number
  deduct_late: boolean
  late_deduction_threshold_minutes: number
  late_deduction_amount: number
  early_checkin_bonus_amount: number
  deduct_early_checkout: boolean
  early_checkout_deduction_amount: number
  nssf_employee_rate: number
  nssf_employer_rate: number
  salary_tax_rate: number
  bonus_tax_rate: number
  currency: string
}

// History
export interface PayrollHistoryRecord extends PayrollRecord {
  period_label: string
}

// Shared helpers
export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

export type PayrollStatus = 'draft' | 'approved' | 'paid'

export const STATUS_META: Record<PayrollStatus, { label: string; color: string; bg: string }> = {
  draft: { label: 'Draft', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  approved: { label: 'Approved', color: 'text-blue-400', bg: 'bg-blue-500/20' },
  paid: { label: 'Paid', color: 'text-green-400', bg: 'bg-green-500/20' },
}
