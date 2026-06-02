<template>
  <div class="max-w-[90%] mx-auto space-y-6 pb-12">
    <!-- Header -->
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
        <h1 class="text-2xl font-bold tracking-tight">Edit Employee</h1>
        <p class="text-sm opacity-50 mt-0.5">{{ employee?.name ?? 'Loading…' }}</p>
      </div>
    </div>

    <!-- Loading -->
    <div
      v-if="loadingEmployee"
      class="glass-card rounded-2xl py-16 flex items-center justify-center gap-2 opacity-40"
    >
      <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
      <span>Loading employee data…</span>
    </div>

    <template v-else>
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

      <EmployeeFormFull
        :departments="departments"
        :positions="positions"
        :employees="allEmployees"
        :errors="errors"
        :saving="saving"
        :disabled-checkin-methods="disabledCheckinMethods"
        :existing-profile-photo-url="existingProfilePhotoUrl"
        :existing-id-card1-url="existingIdCard1Url"
        :existing-id-card2-url="existingIdCard2Url"
        :existing-khqr-url="existingKhqrUrl"
        v-model="editForm"
        @submit="submitEdit"
        @cancel="router.push('/employee')"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { employeeAPI, type Employee } from '@/api/admin/employees.api'
import { departmentAPI, type Department } from '@/api/admin/departments.api'
import { positionAPI, type Position } from '@/api/admin/positions.api'
import { companyAPI } from '@/api/admin/company.api'
import EmployeeFormFull from '@/components/employee/EmployeeFormFull.vue'

const router = useRouter()
const route = useRoute()
const id = Number(route.params.id)

const employee = ref<Employee | null>(null)
const loadingEmployee = ref(true)
const saving = ref(false)
const errors = reactive<Record<string, string>>({})
const departments = ref<Department[]>([])
const positions = ref<Position[]>([])
const allEmployees = ref<{ id: number; name: string }[]>([])
const disabledCheckinMethods = ref<string[]>([])

const METHOD_FEATURE_MAP: Record<string, string> = {
  auto_geofence: 'auto_geofence',
  gps_wifi: 'gps_wifi',
  qr: 'qr_attendance',
}

// Existing image URLs for preview in edit mode
const existingProfilePhotoUrl = ref<string | null>(null)
const existingIdCard1Url = ref<string | null>(null)
const existingIdCard2Url = ref<string | null>(null)
const existingKhqrUrl = ref<string | null>(null)

const editForm = reactive<Record<string, any>>({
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
  department_id: '',
  position_id: '',
  role: 'employee',
  join_date: '',
  end_probation_date: '',
  end_contract_date: '',
  employment_type: '',
  checkin_mode: [] as string[],
  work_start_time: '08:00',
  work_end_time: '17:00',
  late_come_minutes: null as number | null,
  early_go_minutes: null as number | null,
  working_days: [],
  line_manager_id: '',
  profile_photo: null,
  identity_card_photo_1: null,
  identity_card_photo_2: null,
  bank_account_number: '',
  bank_account_name: '',
  bank_name: '',
  salary: '' as number | '',
  khqr_image: null,
})

function normalizeCheckinMode(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((v): v is string => typeof v === 'string' && v.length > 0)
  }
  if (typeof value === 'string' && value.length > 0) {
    return [value]
  }
  return []
}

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

    const firstMessage = Object.values(normalized)[0]
    if (typeof firstMessage === 'string' && firstMessage) {
      errors.general = firstMessage
    }
  } else {
    errors.general = data?.message ?? 'Something went wrong. Please try again.'
  }
}

function populateForm(emp: Employee) {
  // Set existing image URLs for preview
  existingProfilePhotoUrl.value = emp.profile_photo_url ?? null
  existingIdCard1Url.value = emp.identity_card_photo_1_url ?? null
  existingIdCard2Url.value = emp.identity_card_photo_2_url ?? null
  existingKhqrUrl.value = emp.khqr_image_url ?? emp.khqr_image ?? null

  Object.assign(editForm, {
    name: emp.name ?? '',
    name_in_khmer: emp.name_in_khmer ?? '',
    gender: emp.gender ?? '',
    staff_id: emp.staff_id ?? '',
    birthday: emp.birthday ?? '',
    email: emp.email ?? '',
    password: '',
    phone: emp.phone ?? '',
    other_phone: emp.other_phone ?? '',
    identity_card_number: emp.identity_card_number ?? '',
    nssf_number: emp.nssf_number ?? '',
    address: emp.address ?? '',
    department_id: emp.department?.id ?? '',
    position_id: emp.position?.id ?? '',
    role: emp.role ?? 'employee',
    join_date: emp.join_date ?? '',
    end_probation_date: emp.end_probation_date ?? '',
    end_contract_date: emp.end_contract_date ?? '',
    employment_type: emp.employment_type ?? '',
    checkin_mode: normalizeCheckinMode(emp.checkin_mode),
    work_start_time: emp.work_start_time ?? '08:00',
    work_end_time: emp.work_end_time ?? '17:00',
    late_come_minutes: emp.late_come_minutes ?? null,
    early_go_minutes: emp.early_go_minutes ?? null,
    working_days: emp.working_days ?? [],
    line_manager_id: emp.line_manager?.id ?? '',
    bank_account_number: emp.bank_account_number ?? '',
    bank_account_name: emp.bank_account_name ?? '',
    bank_name: emp.bank_name ?? '',
    salary: emp.salary ?? '',
    khqr_image: null,
  })
}

async function submitEdit() {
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
      'bank_account_number',
      'bank_account_name',
      'bank_name',
    ]
    textFields.forEach((f) => {
      if (editForm[f]) fd.append(f, editForm[f])
    })
    if (Array.isArray(editForm.checkin_mode)) {
      editForm.checkin_mode.forEach((mode: string) => {
        if (mode) fd.append('checkin_mode[]', mode)
      })
    }
    if (editForm.department_id) fd.append('department_id', String(editForm.department_id))
    if (editForm.position_id) fd.append('position_id', String(editForm.position_id))
    if (editForm.line_manager_id) fd.append('line_manager_id', String(editForm.line_manager_id))
    editForm.working_days.forEach((d: string) => fd.append('working_days[]', d))

    if (editForm.late_come_minutes !== null && editForm.late_come_minutes !== '')
      fd.append('late_come_minutes', String(editForm.late_come_minutes))
    if (editForm.early_go_minutes !== null && editForm.early_go_minutes !== '')
      fd.append('early_go_minutes', String(editForm.early_go_minutes))

    if (editForm.profile_photo) fd.append('profile_photo', editForm.profile_photo)
    if (editForm.identity_card_photo_1)
      fd.append('identity_card_photo_1', editForm.identity_card_photo_1)
    if (editForm.identity_card_photo_2)
      fd.append('identity_card_photo_2', editForm.identity_card_photo_2)
    if (editForm.salary !== null && editForm.salary !== '') fd.append('salary', String(editForm.salary))
    if (editForm.khqr_image) fd.append('khqr_image', editForm.khqr_image)

    await employeeAPI.update(id, fd)
    router.push('/employee')
  } catch (err) {
    handleApiErrors(err)
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  try {
    const [empRes, dRes, pRes, eRes] = await Promise.all([
      employeeAPI.getById(id),
      departmentAPI.getAll(),
      positionAPI.getAll(),
      employeeAPI.getAll({ per_page: 200 }),
    ])
    employee.value = empRes.data?.data ?? empRes.data
    departments.value = dRes.data?.data ?? dRes.data ?? []
    positions.value = pRes.data?.data ?? pRes.data ?? []
    allEmployees.value = (eRes.data?.data ?? []).map((e: any) => ({ id: e.id, name: e.name }))
    populateForm(employee.value!)
  } catch {
    errors.general = 'Failed to load employee data.'
  } finally {
    loadingEmployee.value = false
  }

  // Fetch plan features to determine disabled methods
  try {
    const pfRes = await companyAPI.getPlanFeatures()
    const features = pfRes.data?.features
    if (features) {
      const disabled: string[] = []
      for (const [method, featureKey] of Object.entries(METHOD_FEATURE_MAP)) {
        if (!features[featureKey]) {
          disabled.push(method)
        }
      }
      disabledCheckinMethods.value = disabled
    }
  } catch {
    // If API fails, allow all methods
  }
})
</script>
