<template>
  <div class="max-w-[90%] mx-auto space-y-6 pb-12">
    <!-- Header -->
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div class="flex items-center gap-3">
        <router-link
          to="/employee"
          class="p-2 rounded-xl bg-white/8 border border-white/15 hover:bg-white/15 transition"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
            />
          </svg>
        </router-link>
        <div>
          <h1 class="text-2xl font-bold tracking-tight">Add Employee</h1>
          <p class="text-sm opacity-50 mt-0.5">Create a new employee record</p>
        </div>
      </div>

      <!-- Mode toggle -->
      <div class="flex items-center gap-1 p-1 rounded-xl bg-white/8 border border-white/15">
        <button
          @click="mode = 'full'"
          class="px-4 py-2 rounded-lg text-sm font-medium transition"
          :class="
            mode === 'full' ? 'bg-white/15 text-white shadow' : 'text-white/50 hover:text-white/80'
          "
        >
          Full Create
        </button>
        <button
          @click="mode = 'quick'"
          class="px-4 py-2 rounded-lg text-sm font-medium transition"
          :class="
            mode === 'quick' ? 'bg-white/15 text-white shadow' : 'text-white/50 hover:text-white/80'
          "
        >
          Quick Create
        </button>
      </div>
    </div>

    <!-- Error banner -->
    <div
      v-if="errors.general"
      class="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 text-sm"
    >
      <svg
        class="w-4 h-4 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="2"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
        />
      </svg>
      {{ errors.general }}
    </div>

    <!-- QUICK CREATE -->
    <template v-if="mode === 'quick'">
      <EmployeeFormQuick
        :departments="departments"
        :positions="positions"
        :employees="allEmployees"
        :errors="errors"
        :saving="saving"
        :saved-steps="quickSavedSteps"
        :step="quickCurrentStep"
        v-model="quickForm"
        @save-important="saveQuickImportant"
        @save-general="saveQuickGeneral"
        @save-payslip="saveQuickPayslip"
        @finish="router.push('/employee')"
        @cancel="router.push('/employee')"
      />
    </template>

    <!-- FULL CREATE  -->
    <template v-else>
      <EmployeeFormFull
        :departments="departments"
        :positions="positions"
        :employees="allEmployees"
        :errors="errors"
        :saving="saving"
        v-model="fullForm"
        @submit="submitFull"
        @cancel="router.push('/employee')"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { employeeAPI } from '@/api/admin/employees.api'
import { departmentAPI, type Department } from '@/api/admin/departments.api'
import { positionAPI, type Position } from '@/api/admin/positions.api'
import EmployeeFormFull from '@/components/employee/EmployeeFormFull.vue'
import EmployeeFormQuick from '@/components/employee/EmployeeFormQuick.vue'

const router = useRouter()
const route = useRoute()

const mode = ref<'full' | 'quick'>((route.query.mode as string) === 'quick' ? 'quick' : 'full')
const saving = ref(false)
const errors = reactive<Record<string, string>>({})
const departments = ref<Department[]>([])
const positions = ref<Position[]>([])
const allEmployees = ref<{ id: number; name: string }[]>([])

// Quick Create state
// The employee ID returned after Step 0 (Important Information) is saved
const quickCreatedEmployeeId = ref<number | null>(null)
// Which step the form is currently showing (0, 1, or 2)
const quickCurrentStep = ref(0)
// Which steps have been saved successfully (show checkmarks)
const quickSavedSteps = ref<number[]>([])

const quickForm = reactive({
  // Step 0 — Important Information
  name: '',
  gender: '',
  phone: '',
  birthday: '',
  join_date: '',
  department_id: '' as number | '',
  position_id: '' as number | '',
  role: 'employee',
  line_manager_id: '' as number | '',
  work_start_time: '08:00',
  work_end_time: '17:00',
  working_days: [] as string[],
  profile_photo: null as File | null,
  // Step 1 — General Information
  name_in_khmer: '',
  email: '',
  staff_id: '',
  employment_type: '',
  nssf_number: '',
  identity_card_number: '',
  other_phone: '',
  checkin_mode: [] as string[],
  end_probation_date: '',
  end_contract_date: '',
  address: '',
  identity_card_photo_1: null as File | null,
  identity_card_photo_2: null as File | null,
  // Step 2 — Payslip Information
  bank_account_number: '',
  bank_account_name: '',
  bank_name: '',
  salary: '' as number | '',
  khqr_image: null as File | null,
})

//  Full Create state
const fullForm = reactive({
  name: '',
  name_in_khmer: '',
  gender: '',
  staff_id: '',
  birthday: '',
  email: '',
  password: '',
  phone: '',
  other_phone: '',
  identity_card_number: '',
  nssf_number: '',
  address: '',
  department_id: '' as number | '',
  position_id: '' as number | '',
  role: 'employee',
  join_date: '',
  end_probation_date: '',
  end_contract_date: '',
  employment_type: '',
  checkin_mode: [] as string[],
  work_start_time: '08:00',
  work_end_time: '17:00',
  working_days: [] as string[],
  line_manager_id: '' as number | '',
  profile_photo: null as File | null,
  identity_card_photo_1: null as File | null,
  identity_card_photo_2: null as File | null,
})

// ─── Helpers ─────────────────────────────────────────────────────────────────
function clearErrors() {
  Object.keys(errors).forEach((k) => delete errors[k])
}

function handleApiErrors(err: any) {
  const data = err?.response?.data
  if (data?.errors) {
    const normalized = Object.fromEntries(
      Object.entries(data.errors).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]),
    )
    Object.assign(errors, normalized)

    // Surface the first backend validation message in the banner for easier debugging.
    const firstMessage = Object.values(normalized)[0]
    if (typeof firstMessage === 'string' && firstMessage) {
      errors.general = firstMessage
    }
  } else {
    errors.general = data?.message ?? 'Something went wrong. Please try again.'
  }
}

// ─── Quick Create: Step 0 — Important Information ────────────────────────────
// Creates the employee record and stores the returned ID for subsequent steps.
async function saveQuickImportant() {
  clearErrors()
  saving.value = true
  try {
    const payload: Record<string, any> = {
      name: quickForm.name,
      gender: quickForm.gender,
      phone: quickForm.phone,
      birthday: quickForm.birthday,
      join_date: quickForm.join_date,
      role: quickForm.role,
      work_start_time: quickForm.work_start_time,
      work_end_time: quickForm.work_end_time,
      working_days: quickForm.working_days,
    }
    if (quickForm.department_id) payload.department_id = quickForm.department_id
    if (quickForm.position_id) payload.position_id = quickForm.position_id
    if (quickForm.line_manager_id) payload.line_manager_id = quickForm.line_manager_id

    const res = await employeeAPI.createQuick(payload)
    quickCreatedEmployeeId.value = res.data.employee?.id ?? res.data.id

    // Mark step 0 as saved and advance to step 1
    if (!quickSavedSteps.value.includes(0)) quickSavedSteps.value.push(0)
    quickCurrentStep.value = 1
  } catch (err) {
    handleApiErrors(err)
  } finally {
    saving.value = false
  }
}

// ─── Quick Create: Step 1 — General Information
async function saveQuickGeneral() {
  if (!quickCreatedEmployeeId.value) {
    errors.general = 'Employee not created yet. Please complete Step 1 first.'
    return
  }
  clearErrors()
  saving.value = true
  try {
    const fd = new FormData()
    if (quickForm.name_in_khmer) fd.append('name_in_khmer', quickForm.name_in_khmer)
    if (quickForm.email) fd.append('email', quickForm.email)
    if (quickForm.staff_id) fd.append('staff_id', quickForm.staff_id)
    if (quickForm.employment_type) fd.append('employment_type', quickForm.employment_type)
    if (quickForm.nssf_number) fd.append('nssf_number', quickForm.nssf_number)
    if (quickForm.identity_card_number)
      fd.append('identity_card_number', quickForm.identity_card_number)
    if (quickForm.other_phone) fd.append('other_phone', quickForm.other_phone)
    if (Array.isArray(quickForm.checkin_mode)) {
      quickForm.checkin_mode.forEach((mode) => {
        if (mode) fd.append('checkin_mode[]', mode)
      })
    }
    if (quickForm.end_probation_date) fd.append('end_probation_date', quickForm.end_probation_date)
    if (quickForm.end_contract_date) fd.append('end_contract_date', quickForm.end_contract_date)
    if (quickForm.address) fd.append('address', quickForm.address)
    if (quickForm.identity_card_photo_1)
      fd.append('identity_card_photo_1', quickForm.identity_card_photo_1)
    if (quickForm.identity_card_photo_2)
      fd.append('identity_card_photo_2', quickForm.identity_card_photo_2)

    await employeeAPI.updateSection(quickCreatedEmployeeId.value, 'general', fd)

    if (!quickSavedSteps.value.includes(1)) quickSavedSteps.value.push(1)
    quickCurrentStep.value = 2
  } catch (err) {
    handleApiErrors(err)
  } finally {
    saving.value = false
  }
}

// ─── Quick Create: Step 2 — Payslip Information
async function saveQuickPayslip() {
  if (!quickCreatedEmployeeId.value) {
    errors.general = 'Employee not created yet. Please complete Step 1 first.'
    return
  }
  clearErrors()
  saving.value = true
  try {
    const fd = new FormData()
    if (quickForm.bank_account_number)
      fd.append('bank_account_number', quickForm.bank_account_number)
    if (quickForm.bank_account_name) fd.append('bank_account_name', quickForm.bank_account_name)
    if (quickForm.bank_name) fd.append('bank_name', quickForm.bank_name)
    if (quickForm.salary !== '') fd.append('salary', String(quickForm.salary))
    if (quickForm.khqr_image) fd.append('khqr_image', quickForm.khqr_image)

    await employeeAPI.updateSection(quickCreatedEmployeeId.value, 'payslip', fd)

    if (!quickSavedSteps.value.includes(2)) quickSavedSteps.value.push(2)
    // All done — navigate to employee list
    router.push('/employee')
  } catch (err) {
    handleApiErrors(err)
  } finally {
    saving.value = false
  }
}

// ─── Full Create
async function submitFull() {
  clearErrors()
  saving.value = true
  try {
    const fd = new FormData()
    const textFields = [
      'name',
      'name_in_khmer',
      'gender',
      'staff_id',
      'birthday',
      'email',
      'password',
      'phone',
      'other_phone',
      'identity_card_number',
      'nssf_number',
      'address',
      'join_date',
      'end_probation_date',
      'end_contract_date',
      'employment_type',
      'work_start_time',
      'work_end_time',
      'role',
    ] as const
    textFields.forEach((f) => {
      if (fullForm[f]) fd.append(f, fullForm[f] as string)
    })
    if (Array.isArray(fullForm.checkin_mode)) {
      fullForm.checkin_mode.forEach((mode) => {
        if (mode) fd.append('checkin_mode[]', mode)
      })
    }

    if (fullForm.department_id) fd.append('department_id', String(fullForm.department_id))
    if (fullForm.position_id) fd.append('position_id', String(fullForm.position_id))
    if (fullForm.line_manager_id) fd.append('line_manager_id', String(fullForm.line_manager_id))
    fullForm.working_days.forEach((d) => fd.append('working_days[]', d))

    if (fullForm.profile_photo) fd.append('profile_photo', fullForm.profile_photo)
    if (fullForm.identity_card_photo_1)
      fd.append('identity_card_photo_1', fullForm.identity_card_photo_1)
    if (fullForm.identity_card_photo_2)
      fd.append('identity_card_photo_2', fullForm.identity_card_photo_2)

    await employeeAPI.createFull(fd)
    router.push('/employee')
  } catch (err) {
    handleApiErrors(err)
  } finally {
    saving.value = false
  }
}

// ─── Bootstrap
onMounted(async () => {
  try {
    const [dRes, pRes, eRes] = await Promise.all([
      departmentAPI.getAll(),
      positionAPI.getAll(),
      employeeAPI.getAll({ per_page: 200 }),
    ])
    departments.value = dRes.data?.data ?? dRes.data ?? []
    positions.value = pRes.data?.data ?? pRes.data ?? []
    allEmployees.value = (eRes.data?.data ?? []).map((e: any) => ({ id: e.id, name: e.name }))
  } catch {
    /* silently fail */
  }
})
</script>
