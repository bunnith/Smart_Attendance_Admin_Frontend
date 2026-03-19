<template>
  <div class="space-y-6">
    <!-- ── Employee Information section ── -->
    <div class="glass-card rounded-2xl p-6 space-y-6">
      <h2 class="text-lg font-bold border-b border-white/8 pb-3">Employee Information</h2>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <!-- Left: profile photo + ID card photos -->
        <div class="space-y-5">
          <!-- Profile photo -->
          <div class="flex flex-col items-center gap-2">
            <div
              class="fle flex-col w-28 h-28 rounded-full bg-white/8 border-2 border-dashed border-white/20 flex items-center justify-center overflow-hidden"
            >
              <img v-if="profilePreview" :src="profilePreview" class="w-full h-full object-cover" />
              <svg
                v-else
                class="w-10 h-10 opacity-20"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                />
              </svg>
              <span class="text-[12px] opacity-50">Profile</span>
            </div>
            <label
              class="px-4 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs font-medium cursor-pointer hover:bg-white/15 transition"
            >
              Browse
              <input type="file" accept="image/*" class="hidden" @change="onProfileChange" />
            </label>
          </div>

          <!-- Identity card 1 -->
          <div class="flex flex-col gap-2">
            <div
              class="aspect-video rounded-xl bg-white/8 border-2 border-dashed border-white/15 flex items-center justify-center overflow-hidden"
            >
              <img v-if="idCard1Preview" :src="idCard1Preview" class="w-full h-full object-cover" />
              <div v-else class="flex flex-col items-center gap-1 opacity-30">
                <svg
                  class="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                <span class="text-[20px] font-bold">Identity Card </span>
              </div>
            </div>
            <label
              class="text-center px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs font-medium cursor-pointer hover:bg-white/15 transition"
            >
              Browse
              <input type="file" accept="image/*" class="hidden" @change="onIdCard1Change" />
            </label>
          </div>

          <!-- Identity card 2 -->
          <div class="flex flex-col gap-2">
            <div
              class="aspect-video rounded-xl bg-white/8 border-2 border-dashed border-white/15 flex items-center justify-center overflow-hidden"
            >
              <img v-if="idCard2Preview" :src="idCard2Preview" class="w-full h-full object-cover" />
              <div v-else class="flex flex-col items-center gap-1 opacity-30">
                <svg
                  class="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                <span class="text-[20px] font-bold">Passport</span>
              </div>
            </div>
            <label
              class="text-center px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs font-medium cursor-pointer hover:bg-white/15 transition"
            >
              Browse
              <input type="file" accept="image/*" class="hidden" @change="onIdCard2Change" />
            </label>
          </div>
        </div>

        <!-- Right: fields grid -->
        <div class="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Full Name" required :error="errors.name">
            <input v-model="form.name" type="text" placeholder="Full Name" v-bind="inputClass" />
          </FormField>

          <FormField label="Name in Khmer" :error="errors.name_in_khmer">
            <input
              v-model="form.name_in_khmer"
              type="text"
              placeholder="Name in Khmer"
              v-bind="inputClass"
            />
          </FormField>

          <FormField label="Gender" required :error="errors.gender">
            <SelectField
              v-model="form.gender"
              :options="genderOptions"
              placeholder="Select an option"
            />
          </FormField>

          <FormField label="Staff ID" :error="errors.staff_id">
            <input v-model="form.staff_id" type="text" placeholder="Staff ID" v-bind="inputClass" />
          </FormField>

          <FormField label="Birthday" required :error="errors.birthday">
            <input v-model="form.birthday" type="date" v-bind="inputClass" />
          </FormField>

          <FormField label="Identity Card Number / Passport" :error="errors.identity_card_number">
            <input
              v-model="form.identity_card_number"
              type="text"
              placeholder="Identity Card Number / Passport"
              v-bind="inputClass"
            />
          </FormField>

          <FormField label="Email" :error="errors.email">
            <input v-model="form.email" type="email" placeholder="Email" v-bind="inputClass" />
          </FormField>

          <FormField label="NSSF Number" :error="errors.nssf_number">
            <input
              v-model="form.nssf_number"
              type="text"
              placeholder="NSSF Number"
              v-bind="inputClass"
            />
          </FormField>

          <FormField label="Phone Number" required :error="errors.phone">
            <input
              v-model="form.phone"
              type="text"
              placeholder="Phone Number"
              v-bind="inputClass"
            />
          </FormField>

          <FormField label="Other Phone" :error="errors.other_phone">
            <input
              v-model="form.other_phone"
              type="text"
              placeholder="Other Phone"
              v-bind="inputClass"
            />
          </FormField>

          <FormField label="Position" :error="errors.position_id">
            <div class="flex gap-2">
              <SelectField
                v-model="form.position_id"
                :options="posOptions"
                placeholder="Select an option"
                class="flex-1"
              />
            </div>
          </FormField>

          <FormField label="Role" required :error="errors.role">
            <SelectField v-model="form.role" :options="roleOptions" placeholder="Select role" />
          </FormField>

          <FormField label="Address" :error="errors.address" class="sm:col-span-2">
            <input v-model="form.address" type="text" placeholder="Address" v-bind="inputClass" />
          </FormField>

          <!-- <FormField label="Password" :error="errors.password">
            <input
              v-model="form.password"
              type="password"
              placeholder="Leave blank to auto-generate"
              v-bind="inputClass"
            />
          </FormField> -->
        </div>
      </div>
    </div>

    <!-- ── Working Information section ── -->
    <div class="glass-card rounded-2xl p-6 space-y-5">
      <h2 class="text-lg font-bold border-b border-white/8 pb-3">
        Working Information
        <span class="text-xs font-normal opacity-40 ml-2">(Optional)</span>
      </h2>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Working Days (left column) -->
        <div>
          <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-3"
            >Working Day</label
          >
          <div class="space-y-2">
            <div
              v-for="day in allDays"
              :key="day"
              class="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/8 cursor-pointer transition"
              @click="toggleDay(day)"
            >
              <span class="text-sm">{{ day }}</span>
              <div
                class="w-5 h-5 rounded flex items-center justify-center border transition pointer-events-none"
                :class="
                  form.working_days.includes(day)
                    ? 'bg-blue-600 border-blue-500'
                    : 'bg-white/8 border-white/25'
                "
              >
                <svg
                  v-if="form.working_days.includes(day)"
                  class="w-3 h-3 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="3"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: work fields -->
        <div class="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Department (Main Branch)" :error="errors.department_id">
            <SelectField
              v-model="form.department_id"
              :options="deptOptions"
              placeholder="Select an option"
            />
          </FormField>

          <FormField label="Other Branch" :error="errors.other_branch">
            <input type="text" placeholder="Select other branch" v-bind="inputClass" />
          </FormField>

          <FormField label="End Probation Date" :error="errors.end_probation_date">
            <input v-model="form.end_probation_date" type="date" v-bind="inputClass" />
          </FormField>

          <FormField label="End Contract Date" :error="errors.end_contract_date">
            <input v-model="form.end_contract_date" type="date" v-bind="inputClass" />
          </FormField>

          <FormField label="Join Date" required :error="errors.join_date">
            <input v-model="form.join_date" type="date" v-bind="inputClass" />
          </FormField>

          <FormField label="Check in/out Mode" :error="errors.checkin_mode">
            <CheckinModeSelect v-model="form.checkin_mode" />
          </FormField>

          <FormField
            label="Type of Employment"
            :error="errors.employment_type"
            class="sm:col-span-2"
          >
            <SelectField
              v-model="form.employment_type"
              :options="employmentTypeOptions"
              placeholder="Select an option"
            />
          </FormField>

          <FormField label="Check In Time" :error="errors.work_start_time">
            <input v-model="form.work_start_time" type="time" v-bind="inputClass" />
            <div class="flex items-center gap-2 mt-2">
              <span class="text-[11px] text-orange-300 font-bold opacity-80 whitespace-nowrap"
                >Can Come Late</span
              >
              <input
                v-model.number="form.late_come_minutes"
                type="number"
                min="0"
                max="480"
                placeholder="—"
                class="w-16 px-2 py-1.5 rounded-lg bg-white/8 border border-white/15 text-inherit outline-none text-xs text-center focus:border-white/40 transition"
              />
              <span class="text-[11px] font-bold opacity-90">Min</span>
            </div>
          </FormField>

          <FormField label="Check Out Time" :error="errors.work_end_time">
            <input v-model="form.work_end_time" type="time" v-bind="inputClass" />
            <div class="flex items-center gap-2 mt-2">
              <span class="text-[11px] text-orange-300 font-bold opacity-80 whitespace-nowrap"
                >Can Go Early</span
              >
              <input
                v-model.number="form.early_go_minutes"
                type="number"
                min="0"
                max="480"
                placeholder="—"
                class="w-16 px-2 py-1.5 rounded-lg bg-white/8 border border-white/15 text-inherit outline-none text-xs text-center focus:border-white/40 transition"
              />
              <span class="text-[11px] font-bold opacity-90">Min</span>
            </div>
          </FormField>

          <FormField label="Line Manager" :error="errors.line_manager_id" class="sm:col-span-2">
            <SelectField
              v-model="form.line_manager_id"
              :options="managerOptions"
              placeholder="Select Employee"
            />
          </FormField>
        </div>
      </div>
    </div>

    <!-- Action buttons -->
    <div class="flex items-center justify-between">
      <button
        @click="emit('cancel')"
        class="px-5 py-2.5 rounded-xl bg-white/8 border border-white/15 text-sm font-medium hover:bg-white/15 transition"
      >
        Cancel
      </button>
      <button
        @click="emit('submit')"
        :disabled="saving"
        class="flex items-center gap-2 px-8 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition"
      >
        <svg v-if="saving" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          />
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
        <svg
          v-else
          class="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2.5"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
          />
        </svg>
        {{ saving ? 'Saving…' : 'Save Employee' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import FormField from '@/components/employee/FormField.vue'
import SelectField from '@/components/employee/SelectField.vue'
import CheckinModeSelect from '@/components/employee/CheckinModeSelect.vue'
import type { Department } from '@/api/admin/departments.api'
import type { Position } from '@/api/admin/positions.api'

const props = defineProps<{
  modelValue: Record<string, any>
  departments: Department[]
  positions: Position[]
  employees: { id: number; name: string }[]
  errors: Record<string, string>
  saving: boolean
}>()
const emit = defineEmits(['update:modelValue', 'submit', 'cancel'])

const form = ref({ ...props.modelValue })

watch(
  () => props.modelValue,
  (val) => {
    Object.assign(form.value, val)
  },
  { deep: true },
)
watch(
  form,
  (val) => {
    emit('update:modelValue', { ...val })
  },
  { deep: true },
)

const profilePreview = ref<string | null>(null)
const idCard1Preview = ref<string | null>(null)
const idCard2Preview = ref<string | null>(null)

const allDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function makePreview(file: File, target: typeof profilePreview) {
  target.value = URL.createObjectURL(file)
}

function onProfileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  makePreview(file, profilePreview)
  emit('update:modelValue', { ...form.value, profile_photo: file })
}
function onIdCard1Change(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  makePreview(file, idCard1Preview)
  emit('update:modelValue', { ...form.value, identity_card_photo_1: file })
}
function onIdCard2Change(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  makePreview(file, idCard2Preview)
  emit('update:modelValue', { ...form.value, identity_card_photo_2: file })
}

function toggleDay(day: string) {
  const days: string[] = [...(form.value.working_days ?? [])]
  const idx = days.indexOf(day)
  if (idx === -1) {
    days.push(day)
  } else {
    days.splice(idx, 1)
  }
  form.value.working_days = days
}

const inputClass = {
  class:
    'w-full px-3 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm focus:border-white/40 transition',
}

const genderOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
]
const roleOptions = [
  { value: 'employee', label: 'Employee' },
  { value: 'hr', label: 'HR' },
  { value: 'admin', label: 'Admin' },
]
// const checkinModeOptions = [
//   { value: 'qr_code', label: 'QR Code' },
//   { value: 'gps', label: 'GPS' },
//   { value: 'manual', label: 'Manual' },
// ]
const employmentTypeOptions = [
  { value: 'full_time', label: 'Full Time' },
  { value: 'part_time', label: 'Part Time' },
  { value: 'contract', label: 'Contract' },
  { value: 'intern', label: 'Intern' },
]
const deptOptions = computed(() => props.departments.map((d) => ({ value: d.id, label: d.name })))
const posOptions = computed(() => props.positions.map((p) => ({ value: p.id, label: p.name })))
const managerOptions = computed(() => props.employees.map((e) => ({ value: e.id, label: e.name })))
</script>
