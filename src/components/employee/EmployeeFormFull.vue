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
            <p v-if="profilePhotoError" class="text-xs text-red-300 text-center max-w-[170px]">
              {{ profilePhotoError }}
            </p>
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
            <p v-if="identityCardPhoto1Error" class="text-xs text-red-300">
              {{ identityCardPhoto1Error }}
            </p>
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
            <p v-if="identityCardPhoto2Error" class="text-xs text-red-300">
              {{ identityCardPhoto2Error }}
            </p>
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
            <CheckinModeSelect v-model="form.checkin_mode" :disabled-methods="disabledCheckinMethods" />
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

    <!-- ── Payslip Information section ── -->
    <div class="glass-card rounded-2xl p-6 space-y-6">
      <h2 class="text-lg font-bold border-b border-white/8 pb-3">
        Payslip Information
        <span class="text-xs font-normal opacity-40 ml-2">(Optional)</span>
      </h2>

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

      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-2"
          >KHQR</label
        >
        <p class="text-[10px] opacity-40 mb-3">Max-Size: 2MB · Format: JPG, PNG, JPEG</p>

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
        <p v-if="khqrImageError" class="text-xs text-red-300 mt-2">
          {{ khqrImageError }}
        </p>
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
  disabledCheckinMethods?: string[]
  // Existing image URLs for edit mode
  existingProfilePhotoUrl?: string | null
  existingIdCard1Url?: string | null
  existingIdCard2Url?: string | null
  existingKhqrUrl?: string | null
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

// Previews: use existing URLs as defaults, then update when new file is selected
const profilePreview = ref<string | null>(props.existingProfilePhotoUrl ?? null)
const idCard1Preview = ref<string | null>(props.existingIdCard1Url ?? null)
const idCard2Preview = ref<string | null>(props.existingIdCard2Url ?? null)
const khqrPreview = ref<string | null>(props.existingKhqrUrl ?? null)

// Watch for prop changes (when employee data loads after component mount)
watch(
  () => props.existingProfilePhotoUrl,
  (url) => {
    if (url && !profilePreview.value) profilePreview.value = url
  },
)
watch(
  () => props.existingIdCard1Url,
  (url) => {
    if (url && !idCard1Preview.value) idCard1Preview.value = url
  },
)
watch(
  () => props.existingIdCard2Url,
  (url) => {
    if (url && !idCard2Preview.value) idCard2Preview.value = url
  },
)
watch(
  () => props.existingKhqrUrl,
  (url) => {
    if (url && !khqrPreview.value) khqrPreview.value = url
  },
)

const allDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MAX_IMAGE_UPLOAD_BYTES = 1900 * 1024
const JPEG_QUALITIES = [0.9, 0.82, 0.74, 0.66, 0.58, 0.5]

const localFileErrors = ref<Record<string, string>>({
  profile_photo: '',
  identity_card_photo_1: '',
  identity_card_photo_2: '',
  khqr_image: '',
})

const profilePhotoError = computed(() => localFileErrors.value.profile_photo || props.errors.profile_photo)
const identityCardPhoto1Error = computed(
  () => localFileErrors.value.identity_card_photo_1 || props.errors.identity_card_photo_1,
)
const identityCardPhoto2Error = computed(
  () => localFileErrors.value.identity_card_photo_2 || props.errors.identity_card_photo_2,
)
const khqrImageError = computed(() => localFileErrors.value.khqr_image || props.errors.khqr_image)

function setLocalFileError(
  field: 'profile_photo' | 'identity_card_photo_1' | 'identity_card_photo_2' | 'khqr_image',
  message: string,
) {
  localFileErrors.value[field] = message
}

function toJpegFileName(name: string): string {
  const dot = name.lastIndexOf('.')
  const base = dot > 0 ? name.slice(0, dot) : name
  return `${base}.jpg`
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    const objectUrl = URL.createObjectURL(file)

    image.onload = () => {
      URL.revokeObjectURL(objectUrl)
      resolve(image)
    }

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('Image decoding failed'))
    }

    image.src = objectUrl
  })
}

function canvasToJpegBlob(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Image conversion failed'))
          return
        }
        resolve(blob)
      },
      'image/jpeg',
      quality,
    )
  })
}

async function compressImageForUpload(file: File): Promise<File> {
  if (file.size <= MAX_IMAGE_UPLOAD_BYTES) {
    return file
  }

  const image = await loadImage(file)
  let maxDimension = 1800
  let bestBlob: Blob | null = null

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const scale = Math.min(1, maxDimension / Math.max(image.width, image.height))
    const width = Math.max(1, Math.round(image.width * scale))
    const height = Math.max(1, Math.round(image.height * scale))

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height

    const ctx = canvas.getContext('2d')
    if (!ctx) {
      throw new Error('Canvas context unavailable')
    }

    ctx.drawImage(image, 0, 0, width, height)

    for (const quality of JPEG_QUALITIES) {
      const blob = await canvasToJpegBlob(canvas, quality)
      bestBlob = blob

      if (blob.size <= MAX_IMAGE_UPLOAD_BYTES) {
        return new File([blob], toJpegFileName(file.name), {
          type: 'image/jpeg',
          lastModified: Date.now(),
        })
      }
    }

    maxDimension = Math.max(640, Math.round(maxDimension * 0.8))
  }

  if (!bestBlob) {
    throw new Error('Image compression failed')
  }

  return new File([bestBlob], toJpegFileName(file.name), {
    type: 'image/jpeg',
    lastModified: Date.now(),
  })
}

async function prepareImageFile(
  file: File,
  field: 'profile_photo' | 'identity_card_photo_1' | 'identity_card_photo_2' | 'khqr_image',
): Promise<File | null> {
  if (!file.type.startsWith('image/')) {
    setLocalFileError(field, 'Please choose a valid image file.')
    return null
  }

  try {
    const compressed = await compressImageForUpload(file)
    if (compressed.size > MAX_IMAGE_UPLOAD_BYTES) {
      setLocalFileError(field, 'Image is too large. Please choose a smaller image.')
      return null
    }

    setLocalFileError(field, '')
    return compressed
  } catch {
    setLocalFileError(field, 'Unable to process this image. Please try another file.')
    return null
  }
}

function makePreview(file: File, target: typeof profilePreview) {
  target.value = URL.createObjectURL(file)
}

async function onProfileChange(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  const prepared = await prepareImageFile(file, 'profile_photo')
  if (!prepared) {
    input.value = ''
    return
  }

  form.value.profile_photo = prepared
  makePreview(prepared, profilePreview)
  emit('update:modelValue', { ...form.value, profile_photo: prepared })
}
async function onIdCard1Change(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  const prepared = await prepareImageFile(file, 'identity_card_photo_1')
  if (!prepared) {
    input.value = ''
    return
  }

  form.value.identity_card_photo_1 = prepared
  makePreview(prepared, idCard1Preview)
  emit('update:modelValue', { ...form.value, identity_card_photo_1: prepared })
}
async function onIdCard2Change(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  const prepared = await prepareImageFile(file, 'identity_card_photo_2')
  if (!prepared) {
    input.value = ''
    return
  }

  form.value.identity_card_photo_2 = prepared
  makePreview(prepared, idCard2Preview)
  emit('update:modelValue', { ...form.value, identity_card_photo_2: prepared })
}
async function onKhqrChange(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  const prepared = await prepareImageFile(file, 'khqr_image')
  if (!prepared) {
    input.value = ''
    return
  }

  form.value.khqr_image = prepared
  makePreview(prepared, khqrPreview)
  emit('update:modelValue', { ...form.value, khqr_image: prepared })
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
