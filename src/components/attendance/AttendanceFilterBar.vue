<template>
  <div class="glass-card rounded-2xl p-5 space-y-4">
    <!-- Row 1: Date range + conditional status dropdowns -->
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      <!-- From Date -->
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
          >From Date</label
        >
        <input
          type="date"
          :value="modelValue.from_date"
          @input="
            emit('update:modelValue', {
              ...modelValue,
              from_date: ($event.target as HTMLInputElement).value,
            })
          "
          class="w-full px-3 py-2 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm focus:border-white/40 transition"
        />
      </div>

      <!-- To Date -->
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
          >To Date</label
        >
        <input
          type="date"
          :value="modelValue.to_date"
          @input="
            emit('update:modelValue', {
              ...modelValue,
              to_date: ($event.target as HTMLInputElement).value,
            })
          "
          class="w-full px-3 py-2 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm focus:border-white/40 transition"
        />
      </div>

      <!-- Check In status — only shown for "All" tab -->
      <div v-if="showCheckinStatus">
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
          >Check In</label
        >
        <div class="relative">
          <select
            :value="modelValue.checkin_status"
            @change="
              emit('update:modelValue', {
                ...modelValue,
                checkin_status: ($event.target as HTMLSelectElement).value as any,
              })
            "
            class="w-full px-3 py-2 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm appearance-none pr-8 focus:border-white/40 transition"
          >
            <option value="" class="bg-gray-900">All</option>
            <option value="early" class="bg-gray-900">Early</option>
            <option value="fine" class="bg-gray-900">Fine</option>
            <option value="late" class="bg-gray-900">Late</option>
          </select>
          <svg
            class="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-40 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>

      <!-- Check Out status — only shown for "All" tab -->
      <div v-if="showCheckoutStatus">
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
          >Check Out</label
        >
        <div class="relative">
          <select
            :value="modelValue.checkout_status"
            @change="
              emit('update:modelValue', {
                ...modelValue,
                checkout_status: ($event.target as HTMLSelectElement).value as any,
              })
            "
            class="w-full px-3 py-2 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm appearance-none pr-8 focus:border-white/40 transition"
          >
            <option value="" class="bg-gray-900">All</option>
            <option value="early" class="bg-gray-900">Early</option>
            <option value="fine" class="bg-gray-900">Fine</option>
            <option value="over" class="bg-gray-900">Over</option>
          </select>
          <svg
            class="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-40 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>

      <!-- Department -->
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
          >Department</label
        >
        <div class="relative">
          <select
            :value="modelValue.department_id"
            @change="
              emit('update:modelValue', {
                ...modelValue,
                department_id: ($event.target as HTMLSelectElement).value
                  ? Number(($event.target as HTMLSelectElement).value)
                  : '',
              })
            "
            class="w-full px-3 py-2 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm appearance-none pr-8 focus:border-white/40 transition"
          >
            <option value="" class="bg-gray-900">All Departments</option>
            <option v-for="d in departments" :key="d.id" :value="d.id" class="bg-gray-900">
              {{ d.name }}
            </option>
          </select>
          <svg
            class="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-40 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>

      <!-- Employee -->
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
          >Employee</label
        >
        <div class="relative">
          <select
            :value="modelValue.employee_id"
            @change="
              emit('update:modelValue', {
                ...modelValue,
                employee_id: ($event.target as HTMLSelectElement).value
                  ? Number(($event.target as HTMLSelectElement).value)
                  : '',
              })
            "
            class="w-full px-3 py-2 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm appearance-none pr-8 focus:border-white/40 transition"
          >
            <option value="" class="bg-gray-900">All Employees</option>
            <option v-for="e in employees" :key="e.id" :value="e.id" class="bg-gray-900">
              {{ e.name }}
            </option>
          </select>
          <svg
            class="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-40 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Row 2: Search + Show Resign + Show/Page + Action Buttons -->
    <div class="flex flex-wrap items-end gap-3">
      <!-- Search -->
      <div class="flex-1 min-w-[200px]">
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
          >Search</label
        >
        <div class="relative">
          <input
            type="text"
            :value="modelValue.search"
            @input="
              emit('update:modelValue', {
                ...modelValue,
                search: ($event.target as HTMLInputElement).value,
              })
            "
            placeholder="Search by name..."
            class="w-full pl-9 pr-3 py-2 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm placeholder:opacity-30 focus:border-white/40 transition"
          />
          <svg
            class="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-35"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </div>
      </div>

      <!-- Show/Page -->
      <div class="w-36">
        <label class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
          >Show / Page</label
        >
        <div class="relative">
          <select
            :value="modelValue.per_page"
            @change="
              emit('update:modelValue', {
                ...modelValue,
                per_page: Number(($event.target as HTMLSelectElement).value),
              })
            "
            class="w-full px-3 py-2 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm appearance-none pr-8 focus:border-white/40 transition"
          >
            <option value="10" class="bg-gray-900">10 records</option>
            <option value="25" class="bg-gray-900">25 records</option>
            <option value="50" class="bg-gray-900">50 records</option>
            <option value="100" class="bg-gray-900">100 records</option>
          </select>
          <svg
            class="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-40 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>

      <!-- Show Resign toggle -->
      <label class="flex items-center gap-2 cursor-pointer pb-2">
        <div
          class="relative w-9 h-5 rounded-full transition-colors"
          :class="modelValue.show_resign ? 'bg-blue-500' : 'bg-white/15'"
          @click="
            emit('update:modelValue', { ...modelValue, show_resign: !modelValue.show_resign })
          "
        >
          <div
            class="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform"
            :class="modelValue.show_resign ? 'translate-x-4' : 'translate-x-0'"
          ></div>
        </div>
        <span class="text-xs opacity-60">Show Resign</span>
      </label>

      <!-- Spacer -->
      <div class="flex-1"></div>

      <!-- Action Buttons -->
      <div class="flex gap-2 pb-0">
        <button
          @click="emit('filter')"
          :disabled="loading"
          class="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition shadow-lg shadow-blue-600/20 disabled:opacity-60"
        >
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"
            />
          </svg>
          Filter
        </button>

        <button
          @click="emit('clear')"
          class="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white/80 text-sm font-medium transition"
        >
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
            />
          </svg>
          Clear
        </button>

        <button
          @click="emit('print')"
          class="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white/80 text-sm font-medium transition"
        >
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Zm-3 0h.008v.008H15V10.5Z"
            />
          </svg>
          Print
        </button>

        <button
          @click="emit('export')"
          :disabled="exporting"
          class="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition shadow-lg shadow-emerald-600/20 disabled:opacity-60"
        >
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
            />
          </svg>
          {{ exporting ? 'Exporting…' : 'Export' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { departmentAPI, type Department } from '@/api/admin/departments.api'
import { employeeAPI, type Employee } from '@/api/admin/employees.api'
import { ref } from 'vue'

export interface FilterState {
  from_date: string
  to_date: string
  checkin_status: string
  checkout_status: string
  department_id: number | ''
  employee_id: number | ''
  search: string
  per_page: number
  show_resign: boolean
}

const props = defineProps<{
  modelValue: FilterState
  loading?: boolean
  exporting?: boolean
  showCheckinStatus?: boolean
  showCheckoutStatus?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: FilterState]
  filter: []
  clear: []
  print: []
  export: []
}>()

const departments = ref<Department[]>([])
const employees = ref<Employee[]>([])

onMounted(async () => {
  try {
    const [dRes, eRes] = await Promise.all([
      departmentAPI.getAll(),
      employeeAPI.getAll({ per_page: 200 }),
    ])
    departments.value = dRes.data?.data ?? dRes.data ?? []
    employees.value = eRes.data?.data ?? eRes.data?.data ?? []
  } catch {
    // silently fail — dropdowns just stay empty
  }
})
</script>
