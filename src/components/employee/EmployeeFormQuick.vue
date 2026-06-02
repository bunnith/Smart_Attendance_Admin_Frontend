<template>
  <div class="space-y-6">
    <!-- Step indicator -->
    <div class="glass-card rounded-2xl p-5">
      <div class="flex items-center gap-0">
        <div
          v-for="(step, i) in steps"
          :key="i"
          class="flex items-center"
          :class="i < steps.length - 1 ? 'flex-1' : ''"
        >
          <div
            class="flex flex-col items-center gap-1.5"
            :class="i <= maxReachedStep ? 'cursor-pointer' : 'cursor-not-allowed'"
            @click="goToStep(i)"
          >
            <div
              class="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all border-2"
              :class="
                savedSteps.includes(i)
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : i === currentStep
                    ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-white/8 border-white/20 text-white/40'
              "
            >
              <svg
                v-if="savedSteps.includes(i)"
                class="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="3"
                stroke="currentColor"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
              <span v-else>{{ i + 1 }}</span>
            </div>
            <span
              class="text-[11px] font-medium text-center whitespace-nowrap"
              :class="i === currentStep ? 'text-white' : 'opacity-40'"
            >
              {{ step }}
            </span>
          </div>
          <div
            v-if="i < steps.length - 1"
            class="flex-1 h-px mx-3 mt-[-14px]"
            :class="savedSteps.includes(i) ? 'bg-emerald-500/60' : 'bg-white/15'"
          ></div>
        </div>
      </div>
    </div>

    <!-- ── Step 0: Important Information ── -->
    <div v-show="currentStep === 0" class="glass-card rounded-2xl p-6 space-y-6">
      <h2 class="text-lg font-bold">Required Information</h2>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Photo -->
        <div class="flex flex-col items-center gap-3">
          <div
            class="w-28 h-28 rounded-full bg-white/8 border-2 border-dashed border-white/20 flex items-center justify-center overflow-hidden relative"
          >
            <img v-if="photoPreview" :src="photoPreview" class="w-full h-full object-cover" />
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
          </div>
          <label
            class="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-xs font-medium cursor-pointer hover:bg-white/15 transition"
          >
            Browse
            <input type="file" accept="image/*" class="hidden" @change="onPhotoChange" />
          </label>
          <p class="text-[10px] opacity-40">Profile photo (optional)</p>
        </div>

        <!-- Fields -->
        <div class="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Full Name" required :error="errors.name">
            <input v-model="form.name" type="text" placeholder="Full name" v-bind="inputClass" />
          </FormField>

          <FormField label="Gender" required :error="errors.gender">
            <SelectField
              v-model="form.gender"
              :options="genderOptions"
              placeholder="Select gender"
            />
          </FormField>

          <FormField label="Phone Number" required :error="errors.phone">
            <input
              v-model="form.phone"
              type="text"
              placeholder="Phone number"
              v-bind="inputClass"
            />
          </FormField>

          <FormField label="Join Date" required :error="errors.join_date">
            <input v-model="form.join_date" type="date" v-bind="inputClass" />
          </FormField>

          <FormField label="Main Branch / Department" :error="errors.department_id">
            <SelectField
              v-model="form.department_id"
              :options="deptOptions"
              placeholder="Select department"
            />
          </FormField>

          <FormField label="Birthday" required :error="errors.birthday">
            <input v-model="form.birthday" type="date" v-bind="inputClass" />
          </FormField>

          <FormField label="Position" :error="errors.position_id" class="sm:col-span-2">
            <SelectField
              v-model="form.position_id"
              :options="posOptions"
              placeholder="Select position"
            />
          </FormField>

          <FormField label="Line Manager" :error="errors.line_manager_id">
            <SelectField
              v-model="form.line_manager_id"
              :options="managerOptions"
              placeholder="Select manager"
            />
          </FormField>

          <FormField label="Role" required :error="errors.role">
            <SelectField v-model="form.role" :options="roleOptions" placeholder="Select role" />
          </FormField>
        </div>
      </div>

      <!-- Working Days -->
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-3"
          >Working Days</label
        >
        <div class="flex flex-wrap gap-2">
          <button
            v-for="day in allDays"
            :key="day"
            type="button"
            @click="toggleDay(day)"
            class="px-4 py-2 rounded-xl text-sm font-medium border transition"
            :class="
              form.working_days.includes(day)
                ? 'bg-blue-700/30 border-blue-600/60 text-blue-400'
                : 'bg-white/5 border-white/15 text-white/50 hover:border-white/30'
            "
          >
            {{ day }}
          </button>
        </div>
      </div>

      <!-- Check In / Out -->
      <div class="grid grid-cols-2 gap-4">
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
      </div>

      <!-- Step 0 Actions -->
      <div class="flex items-center justify-between pt-2 border-t border-white/8">
        <button
          @click="emit('cancel')"
          class="px-5 py-2.5 rounded-xl bg-white/8 border border-white/15 text-sm font-medium hover:bg-white/15 transition"
        >
          Cancel
        </button>
        <button
          @click="emit('save-important')"
          :disabled="saving"
          class="flex items-center gap-2 px-7 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition"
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
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
            />
          </svg>
          {{ saving ? 'Saving…' : 'Save & Continue' }}
        </button>
      </div>
    </div>

    <!-- ── Step 1: General Information ── -->
    <div v-show="currentStep === 1" class="glass-card rounded-2xl p-6 space-y-6">
      <h2 class="text-lg font-bold">General Information</h2>

      <!-- ID card photos -->
      <div class="grid grid-cols-2 gap-4">
        <div class="flex flex-col gap-2">
          <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50"
            >Identity Card (01)</label
          >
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
            </div>
          </div>
          <label
            class="text-center px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs font-medium cursor-pointer hover:bg-white/15 transition"
          >
            Browse
            <input type="file" accept="image/*" class="hidden" @change="onIdCard1Change" />
          </label>
        </div>

        <div class="flex flex-col gap-2">
          <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50"
            >Identity Card (02)</label
          >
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

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Name in Khmer" :error="errors.name_in_khmer" class="sm:col-span-2">
          <input
            v-model="form.name_in_khmer"
            type="text"
            placeholder="Name in Khmer"
            v-bind="inputClass"
          />
        </FormField>

        <FormField label="Email" :error="errors.email">
          <input
            v-model="form.email"
            type="email"
            placeholder="Email address (optional)"
            v-bind="inputClass"
          />
        </FormField>

        <FormField label="Staff ID" :error="errors.staff_id">
          <input v-model="form.staff_id" type="text" placeholder="Staff ID" v-bind="inputClass" />
        </FormField>

        <FormField label="Type of Employee" :error="errors.employment_type">
          <SelectField
            v-model="form.employment_type"
            :options="employmentTypeOptions"
            placeholder="Select an option"
          />
        </FormField>

        <FormField label="NSSF Number" :error="errors.nssf_number">
          <input
            v-model="form.nssf_number"
            type="text"
            placeholder="NSSF Number"
            v-bind="inputClass"
          />
        </FormField>

        <FormField label="Identity Card Number / Passport" :error="errors.identity_card_number">
          <input
            v-model="form.identity_card_number"
            type="text"
            placeholder="Identity Card Number / Passport"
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

        <FormField label="Check in/out Mode" :error="errors.checkin_mode">
          <CheckinModeSelect v-model="form.checkin_mode" :disabled-methods="disabledCheckinMethods" />
        </FormField>

        <FormField label="End Probation Date" :error="errors.end_probation_date">
          <input v-model="form.end_probation_date" type="date" v-bind="inputClass" />
        </FormField>

        <FormField label="End Contract Date" :error="errors.end_contract_date">
          <input v-model="form.end_contract_date" type="date" v-bind="inputClass" />
        </FormField>

        <FormField label="Address" :error="errors.address" class="sm:col-span-2">
          <input v-model="form.address" type="text" placeholder="Address" v-bind="inputClass" />
        </FormField>
      </div>

      <!-- Step 1 Actions -->
      <div class="flex items-center justify-between pt-2 border-t border-white/8">
        <button
          @click="currentStep = 0"
          class="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm font-medium hover:bg-white/15 transition"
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
          Back
        </button>
        <div class="flex items-center gap-3">
          <button
            @click="skipToNext(1)"
            class="px-5 py-2.5 rounded-xl bg-white/8 border border-white/15 text-sm font-medium hover:bg-white/15 transition"
          >
            Skip
          </button>
          <button
            @click="emit('save-general')"
            :disabled="saving"
            class="flex items-center gap-2 px-7 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition"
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
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
              />
            </svg>
            {{ saving ? 'Saving…' : 'Save & Continue' }}
          </button>
        </div>
      </div>
    </div>

    <!-- ── Step 2: Payslip Information ── -->
    <div v-show="currentStep === 2" class="glass-card rounded-2xl p-6 space-y-6">
      <h2 class="text-lg font-bold">Payslip Information</h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Bank Account Number" :error="errors.bank_account_number">
          <input
            v-model="form.bank_account_number"
            type="text"
            placeholder="Bank Account Number"
            v-bind="inputClass"
          />
        </FormField>

        <FormField label="Bank Account Name" :error="errors.bank_account_name">
          <input
            v-model="form.bank_account_name"
            type="text"
            placeholder="Bank Account Name"
            v-bind="inputClass"
          />
        </FormField>

        <FormField label="Bank Name" :error="errors.bank_name">
          <SelectField
            v-model="form.bank_name"
            :options="bankOptions"
            placeholder="Select an option"
          />
        </FormField>

        <FormField label="Salary" :error="errors.salary">
          <input v-model="form.salary" type="number" placeholder="Salary" v-bind="inputClass" />
        </FormField>
      </div>

      <!-- KHQR -->
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-2"
          >KHQR</label
        >
        <p class="text-[10px] opacity-40 mb-3">
          Max-Size: 2MB · Format: JPG, PNG, JPEG · Size: 500×500px
        </p>
        <div class="flex items-start gap-4">
          <div
            class="w-40 h-40 rounded-xl bg-white/8 border-2 border-dashed border-white/15 flex items-center justify-center overflow-hidden"
          >
            <img v-if="khqrPreview" :src="khqrPreview" class="w-full h-full object-cover" />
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
                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
          </div>
          <label
            class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium cursor-pointer transition"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"
              />
            </svg>
            Upload
            <input type="file" accept="image/*" class="hidden" @change="onKhqrChange" />
          </label>
        </div>
      </div>

      <!-- Step 2 Actions -->
      <div class="flex items-center justify-between pt-2 border-t border-white/8">
        <button
          @click="currentStep = 1"
          class="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm font-medium hover:bg-white/15 transition"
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
          Back
        </button>
        <div class="flex items-center gap-3">
          <button
            @click="emit('finish')"
            class="px-5 py-2.5 rounded-xl bg-white/8 border border-white/15 text-sm font-medium hover:bg-white/15 transition"
          >
            Skip & Finish
          </button>
          <button
            @click="emit('save-payslip')"
            :disabled="saving"
            class="flex items-center gap-2 px-7 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-60 text-white text-sm font-semibold shadow-lg shadow-emerald-600/25 transition"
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
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
              />
            </svg>
            {{ saving ? 'Saving…' : 'Save & Finish' }}
          </button>
        </div>
      </div>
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
  disabledCheckinMethods?: string[]
  // Which steps have been saved (so checkmarks appear)
  savedSteps?: number[]
  // Allows parent to force step navigation after a successful save
  step?: number
}>()

const emit = defineEmits([
  'update:modelValue',
  'save-important',
  'save-general',
  'save-payslip',
  'finish',
  'cancel',
])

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

// currentStep is controlled both locally and by parent (via :step prop)
const currentStep = ref(props.step ?? 0)
const maxReachedStep = computed(() => Math.max(...(props.savedSteps ?? [0]), currentStep.value))

// Watch for parent telling us to advance
watch(
  () => props.step,
  (v) => {
    if (v !== undefined) currentStep.value = v
  },
)

const allDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const steps = ['Important Information', 'General Information', 'Payslip Information']

const photoPreview = ref<string | null>(null)
const idCard1Preview = ref<string | null>(null)
const idCard2Preview = ref<string | null>(null)
const khqrPreview = ref<string | null>(null)

function goToStep(i: number) {
  if (i <= maxReachedStep.value) currentStep.value = i
}

function skipToNext(current: number) {
  if (current + 1 < steps.length) currentStep.value = current + 1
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

function onPhotoChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  photoPreview.value = URL.createObjectURL(file)
  form.value.profile_photo = file
}
function onIdCard1Change(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  idCard1Preview.value = URL.createObjectURL(file)
  form.value.identity_card_photo_1 = file
}
function onIdCard2Change(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  idCard2Preview.value = URL.createObjectURL(file)
  form.value.identity_card_photo_2 = file
}
function onKhqrChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  khqrPreview.value = URL.createObjectURL(file)
  form.value.khqr_image = file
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
const checkinModeOptions = [
  { value: 'qr_code', label: 'QR Code' },
  { value: 'gps', label: 'GPS' },
  { value: 'manual', label: 'Manual' },
]
const employmentTypeOptions = [
  { value: 'full_time', label: 'Full Time' },
  { value: 'part_time', label: 'Part Time' },
  { value: 'contract', label: 'Contract' },
  { value: 'intern', label: 'Intern' },
]
const bankOptions = [
  { value: 'ABA Bank', label: 'ABA Bank' },
  { value: 'ACLEDA Bank', label: 'ACLEDA Bank' },
  { value: 'Canadia Bank', label: 'Canadia Bank' },
  { value: 'WING Bank', label: 'WING Bank' },
  { value: 'Prince Bank', label: 'Prince Bank' },
  { value: 'Other', label: 'Other' },
]
const deptOptions = computed(() => props.departments.map((d) => ({ value: d.id, label: d.name })))
const posOptions = computed(() => props.positions.map((p) => ({ value: p.id, label: p.name })))
const managerOptions = computed(() => props.employees.map((e) => ({ value: e.id, label: e.name })))
</script>
