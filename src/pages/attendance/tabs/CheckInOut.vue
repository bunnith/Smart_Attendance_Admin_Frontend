<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-bold">Check In / Out</h2>
      <button
        @click="showManualModal = true"
        class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium shadow-lg hover:shadow-blue-600/30 transition-all flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Manual Entry
      </button>
    </div>

    <!-- Today's Check-in/out Table -->
    <div class="glass-card rounded-2xl p-5">
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center gap-3">
          <input
            v-model="search"
            type="text"
            placeholder="Search employee..."
            class="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-sm text-inherit outline-none placeholder:opacity-40 w-64"
          />
          <select
            v-model="statusFilter"
            class="px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-inherit text-sm outline-none appearance-none"
          >
            <option value="" class="bg-gray-900">All Status</option>
            <option value="present" class="bg-gray-900">Present</option>
            <option value="late" class="bg-gray-900">Late</option>
            <option value="absent" class="bg-gray-900">Absent</option>
          </select>
        </div>
        <div class="flex items-center gap-3">
          <span
            class="flex items-center gap-1.5 text-xs font-medium"
            :class="isConnected ? 'text-emerald-400' : 'text-amber-400'"
          >
            <span
              class="w-2 h-2 rounded-full"
              :class="isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'"
            ></span>
            {{ isConnected ? 'Live' : 'Auto-refresh' }}
          </span>
          <button
            @click="loadToday()"
            class="px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-xs font-medium transition"
          >
            Refresh
          </button>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="flex items-center justify-center py-12 gap-2 opacity-40">
        <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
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
        <span class="text-sm">Loading...</span>
      </div>

      <div v-else class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-3">Employee</th>
              <th class="text-left p-3">Department</th>
              <th class="text-left p-3">Check In</th>
              <th class="text-left p-3">Check Out</th>
              <th class="text-left p-3">Status</th>
              <th class="text-left p-3">Hours</th>
              <th class="text-right p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="record in filteredRecords"
              :key="record.user_id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-3">
                <div class="flex items-center gap-2.5">
                  <div
                    class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold"
                  >
                    {{ record.employee_name.charAt(0).toUpperCase() }}
                  </div>
                  <span>{{ record.employee_name }}</span>
                </div>
              </td>
              <td class="p-3 opacity-60">{{ record.department || '—' }}</td>
              <td class="p-3 font-mono text-xs">{{ record.check_in || '—' }}</td>
              <td class="p-3 font-mono text-xs">{{ record.check_out || '—' }}</td>
              <td class="p-3">
                <span
                  class="px-2 py-0.5 rounded-full text-xs font-medium"
                  :class="statusClass(record.status)"
                  >{{ record.status }}</span
                >
              </td>
              <td class="p-3 opacity-60">{{ record.duration || '—' }}</td>
              <td class="p-3 text-right">
                <!-- Quick checkout button — calls backend manualCheckOut with the employee's user_id -->
                <button
                  v-if="!record.check_out"
                  @click="quickCheckOut(record)"
                  :disabled="checkingOut === record.user_id"
                  class="px-3 py-1 rounded-lg bg-orange-500/20 text-orange-300 text-xs font-medium hover:bg-orange-500/30 transition disabled:opacity-50"
                >
                  {{ checkingOut === record.user_id ? '...' : 'Check Out' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <p v-if="!filteredRecords.length" class="text-center text-sm opacity-40 py-8">
          No records for today
        </p>
      </div>
    </div>

    <!-- Error banner -->
    <div
      v-if="errorMsg"
      class="glass-card rounded-xl px-4 py-3 text-sm text-red-400 border border-red-500/20"
    >
      {{ errorMsg }}
    </div>

    <!-- Manual Check-in Modal -->
    <Teleport to="body">
      <div v-if="showManualModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="closeModal"></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-md relative z-10">
          <h3 class="text-lg font-bold mb-4">Manual Check-in</h3>

          <!-- Success message -->
          <div
            v-if="successMsg"
            class="mb-3 px-4 py-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 text-sm border border-emerald-500/20"
          >
            {{ successMsg }}
          </div>

          <form @submit.prevent="submitManual" class="space-y-3">
            <!-- Employee selector -->
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Employee</label>
              <select
                v-model="manualForm.user_id"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
                :class="formErrors.user_id ? 'border-red-500/60' : ''"
              >
                <option value="" disabled class="bg-gray-900">Select employee</option>
                <option v-for="emp in employees" :key="emp.id" :value="emp.id" class="bg-gray-900">
                  {{ emp.name }} — {{ emp.department?.name ?? 'No dept' }}
                </option>
              </select>
              <p v-if="formErrors.user_id" class="text-xs text-red-400 mt-1">
                {{ formErrors.user_id }}
              </p>
            </div>

            <!-- Date -->
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60"
                >Date (leave blank for today)</label
              >
              <input
                v-model="manualForm.date"
                type="date"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>

            <!-- Check In / Check Out times -->
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60"
                  >Check In <span class="text-red-400">*</span></label
                >
                <input
                  v-model="manualForm.check_in_time"
                  type="time"
                  required
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
                  :class="formErrors.check_in_time ? 'border-red-500/60' : ''"
                />
                <p v-if="formErrors.check_in_time" class="text-xs text-red-400 mt-1">
                  {{ formErrors.check_in_time }}
                </p>
              </div>
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60"
                  >Check Out (optional)</label
                >
                <input
                  v-model="manualForm.check_out_time"
                  type="time"
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
                />
              </div>
            </div>

            <!-- Notes -->
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Notes</label>
              <textarea
                v-model="manualForm.notes"
                rows="2"
                placeholder="Reason for manual entry..."
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm resize-none"
              ></textarea>
            </div>

            <!-- Actions -->
            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                @click="closeModal"
                class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="submitting"
                class="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-500 transition shadow-lg disabled:opacity-60"
              >
                {{ submitting ? 'Saving...' : 'Submit' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, onMounted, onUnmounted } from 'vue'
import { attendanceAPI } from '@/api/admin/attendance.api'
import type { Employee } from '@/api/admin/employees.api'
import { useAuthStore } from '@/stores/auth.store'
import { startAttendanceRealtime } from '@/services/attendanceRealtime'
import { getCachedEmployees } from '@/composables/useCachedAdminOptions'
import {
  getAttendanceTodayCache,
  setAttendanceTodayCache,
} from '@/composables/useAttendanceTodayCache'

// Types
interface CheckRecord {
  // attendance record id (may be null if employee has no record today)
  id: number | null
  // the employee's user id — used for manualCheckOut payload
  user_id: number
  employee_name: string
  department: string
  check_in: string
  check_out: string
  status: string
  duration: string
}

// State
const search = ref('')
const statusFilter = ref('')
const loading = ref(false)
const checkingOut = ref<number | null>(null)
const errorMsg = ref('')
const successMsg = ref('')
const submitting = ref(false)
const showManualModal = ref(false)
const isConnected = ref(false)

const authStore = useAuthStore()

const records = ref<CheckRecord[]>([])
const employees = ref<Employee[]>([])

let stopRealtime: (() => void) | null = null
let refreshTimer: ReturnType<typeof setTimeout> | null = null

const manualForm = reactive({
  user_id: '' as number | '',
  date: '',
  check_in_time: '',
  check_out_time: '',
  notes: '',
})

const formErrors = reactive<Record<string, string>>({})

// Computed
const filteredRecords = computed(() => {
  let list = records.value
  if (search.value) {
    const q = search.value.toLowerCase()
    list = list.filter((r) => r.employee_name.toLowerCase().includes(q))
  }
  if (statusFilter.value) list = list.filter((r) => r.status === statusFilter.value)
  return list
})

//  Helpers
function statusClass(status: string) {
  if (status === 'present') return 'bg-emerald-500/20 text-emerald-400'
  if (status === 'late') return 'bg-amber-500/20 text-amber-400'
  return 'bg-red-500/20 text-red-400'
}

function closeModal() {
  showManualModal.value = false
  successMsg.value = ''
  Object.assign(manualForm, {
    user_id: '',
    date: '',
    check_in_time: '',
    check_out_time: '',
    notes: '',
  })
  Object.keys(formErrors).forEach((k) => delete formErrors[k])
}
function mapTodayRecords(list: any[]): CheckRecord[] {
  return list.map((e: any) => ({
    id: e.record_id ?? e.attendance_id ?? null,
    user_id: e.id,
    employee_name: e.name ?? '—',
    department: e.department ?? '—',
    check_in: e.check_in_time ?? '',
    check_out: e.check_out_time ?? '',
    status: e.status ?? 'absent',
    duration: e.hours_worked ?? '',
  }))
}

function applyTodayCache() {
  const cached = getAttendanceTodayCache()
  if (!cached) return false

  records.value = mapTodayRecords(cached.records)
  return true
}

async function loadToday(options: { preferCache?: boolean; background?: boolean } = {}) {
  if (loading.value) {
    return
  }

  const hasCache = options.preferCache ? applyTodayCache() : false
  const showLoading = !options.background && !hasCache
  if (showLoading) {
    loading.value = true
  }
  errorMsg.value = ''
  try {
    const res = await attendanceAPI.getToday()
    const data = res.data?.data ?? res.data ?? {}

    const list = data.employees ?? data.attendances ?? (Array.isArray(data) ? data : [])

    records.value = mapTodayRecords(list)
    setAttendanceTodayCache({
      records: list,
      summary: {
        total: data.summary?.total ?? list.length,
        present: data.summary?.present ?? list.filter((e: any) => e.status === 'present').length,
        late: data.summary?.late ?? list.filter((e: any) => e.status === 'late').length,
        absent: data.summary?.absent ?? list.filter((e: any) => e.status === 'absent').length,
      },
    })
  } catch {
    if (!hasCache) {
      records.value = []
      errorMsg.value = "Failed to load today's attendance."
    }
  } finally {
    if (showLoading) {
      loading.value = false
    }
  }
}

function queueReload() {
  if (refreshTimer) {
    clearTimeout(refreshTimer)
  }

  refreshTimer = setTimeout(() => {
    void loadToday({ background: true })
  }, 250)
}

async function quickCheckOut(record: CheckRecord) {
  checkingOut.value = record.user_id
  errorMsg.value = ''
  try {
    const res = await attendanceAPI.manualCheckOut({ user_id: record.user_id })
    // Update the row locally so the button disappears immediately
    const checkout =
      res.data?.checkout_time ??
      new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
    record.check_out = checkout
  } catch (err: any) {
    errorMsg.value = err?.response?.data?.message ?? 'Checkout failed.'
  } finally {
    checkingOut.value = null
  }
}

// Submit manual check-in
async function submitManual() {
  Object.keys(formErrors).forEach((k) => delete formErrors[k])
  errorMsg.value = ''
  successMsg.value = ''

  if (!manualForm.user_id) {
    formErrors.user_id = 'Please select an employee.'
    return
  }
  if (!manualForm.check_in_time) {
    formErrors.check_in_time = 'Check-in time is required.'
    return
  }

  submitting.value = true
  try {
    await attendanceAPI.manualCheckIn({
      user_id: Number(manualForm.user_id),
      check_in_time: manualForm.check_in_time,
      check_out_time: manualForm.check_out_time || undefined,
      date: manualForm.date || undefined,
      notes: manualForm.notes || undefined,
    })
    successMsg.value = 'Check-in recorded successfully.'
    await loadToday()
    setTimeout(() => closeModal(), 1200)
  } catch (err: any) {
    const errors = err?.response?.data?.errors
    if (errors) {
      Object.assign(
        formErrors,
        Object.fromEntries(Object.entries(errors).map(([k, v]) => [k, (v as string[]).join(' ')])),
      )
    } else {
      errorMsg.value = err?.response?.data?.message ?? 'Failed to record check-in.'
    }
  } finally {
    submitting.value = false
  }
}

// Mount
onMounted(async () => {
  await loadToday({ preferCache: true })
  try {
    employees.value = await getCachedEmployees()
  } catch {
    employees.value = []
  }

  stopRealtime = startAttendanceRealtime({
    companyId: authStore.user?.company_id,
    onCheckIn: queueReload,
    onCheckOut: queueReload,
    onFallbackTick: () => loadToday({ background: true }),
    onConnectionChange: (connected) => {
      isConnected.value = connected
    },
    runFallbackImmediately: false,
  })
})

onUnmounted(() => {
  stopRealtime?.()
  stopRealtime = null

  if (refreshTimer) {
    clearTimeout(refreshTimer)
    refreshTimer = null
  }
})
</script>
