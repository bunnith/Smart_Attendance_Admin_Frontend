<template>
  <div class="space-y-4">
    <!-- ── Filters Bar ── -->
    <div class="glass-card rounded-2xl p-4 space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <!-- Branch / Department -->
        <div>
          <label class="block text-[11px] font-medium uppercase tracking-wide opacity-50 mb-1"
            >Department</label
          >
          <select
            v-model="filters.department_id"
            class="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-sm outline-none appearance-none text-inherit"
          >
            <option value="">Select an option</option>
            <option v-for="d in departments" :key="d.id" :value="d.id" class="bg-gray-900">
              {{ d.name }}
            </option>
          </select>
        </div>

        <!-- Position -->
        <div>
          <label class="block text-[11px] font-medium uppercase tracking-wide opacity-50 mb-1"
            >Position</label
          >
          <select
            v-model="filters.position_id"
            class="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-sm outline-none appearance-none text-inherit"
          >
            <option value="">Select an option</option>
            <option v-for="p in positions" :key="p.id" :value="p.id" class="bg-gray-900">
              {{ p.name }}
            </option>
          </select>
        </div>

        <!-- Week Start (date picker) -->
        <div>
          <label class="block text-[11px] font-medium uppercase tracking-wide opacity-50 mb-1"
            >Week</label
          >
          <input
            v-model="filters.week_start"
            type="date"
            class="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-sm outline-none text-inherit"
          />
        </div>

        <!-- Limit Row -->
        <div>
          <label class="block text-[11px] font-medium uppercase tracking-wide opacity-50 mb-1"
            >Limit Row</label
          >
          <select
            v-model.number="filters.per_page"
            class="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-sm outline-none appearance-none text-inherit"
          >
            <option :value="10">10</option>
            <option :value="20">20</option>
            <option :value="50">50</option>
            <option :value="100">100</option>
          </select>
        </div>
      </div>

      <!-- Search row -->
      <div class="flex items-center gap-2">
        <div class="relative flex-1 max-w-sm">
          <svg
            class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40"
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
          <input
            v-model="filters.search"
            placeholder="Search employee, staff ID…"
            class="w-full pl-9 pr-4 py-2 rounded-xl bg-white/10 border border-white/20 text-sm outline-none"
            @keyup.enter="applyFilters"
          />
        </div>
        <button
          @click="applyFilters"
          class="px-4 py-2 rounded-xl bg-teal-600/80 hover:bg-teal-500 text-white text-sm font-medium transition flex items-center gap-1.5"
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
              d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"
            />
          </svg>
          Filter
        </button>
        <button
          @click="clearFilters"
          class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-medium transition flex items-center gap-1.5"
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
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
            />
          </svg>
          Clear
        </button>
        <button
          @click="exportTable"
          class="px-4 py-2 rounded-xl bg-green-600/80 hover:bg-green-500 text-white text-sm font-medium transition flex items-center gap-1.5"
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
              d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
            />
          </svg>
          Export
        </button>
      </div>
    </div>

    <!-- ── Week Navigation ── -->
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <button @click="prevWeek" class="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition">
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>
        <span class="text-sm font-medium opacity-70">
          {{ weekRangeLabel }}
        </span>
        <button @click="nextWeek" class="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition">
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
        <button
          @click="goToCurrentWeek"
          class="px-3 py-1.5 text-xs rounded-lg bg-white/10 hover:bg-white/20 transition font-medium"
        >
          This Week
        </button>
      </div>

      <!-- Group buttons (right side) -->
      <div class="flex items-center gap-2">
        <button
          @click="openEditGroupModal"
          class="px-3 py-1.5 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-400 text-xs font-medium hover:bg-blue-600/30 transition flex items-center gap-1.5"
        >
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Z"
            />
          </svg>
          Edit Group
        </button>
        <!-- NOTE: The groupByDept toggle for the table is separate.
    If you want the button to BOTH open the modal AND toggle grouping,
    change to: @click="showGroupByDeptModal = true; groupByDept = true" -->
        <button
          @click="showGroupByDeptModal = true"
          class="px-3 py-1.5 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-400 text-xs font-medium hover:bg-blue-600/30 transition flex items-center gap-1.5"
        >
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z"
            />
          </svg>
          Group By Dept
        </button>
        <button
          class="px-3 py-1.5 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-400 text-xs font-medium hover:bg-blue-600/30 transition flex items-center gap-1.5"
        >
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
            />
          </svg>
          Group By Branch
        </button>
      </div>
    </div>

    <!-- ── Holiday notice for current week ── -->
    <div v-if="weekHolidays.length" class="flex flex-wrap gap-2">
      <div
        v-for="h in weekHolidays"
        :key="h.date"
        class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs"
      >
        <svg
          class="w-3.5 h-3.5"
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
        <span
          ><strong>{{ h.holiday_name }}</strong> — {{ formatDate(h.date) }}</span
        >
      </div>
    </div>

    <!-- ── Table ── -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <!-- Loading skeleton -->
      <div v-if="loading" class="p-8 flex justify-center">
        <div class="flex gap-2 items-center opacity-50">
          <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          Loading schedule data…
        </div>
      </div>

      <div v-else>
        <!-- Table header -->
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-white/10">
                <th
                  class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide opacity-50 w-8"
                >
                  #
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide opacity-50 min-w-[180px]"
                >
                  Employee
                </th>
                <th
                  v-for="col in dayHeaders"
                  :key="col.abbr"
                  class="px-3 py-3 text-center text-xs font-semibold uppercase tracking-wide min-w-[130px]"
                  :class="[
                    col.is_weekend ? 'text-red-400' : 'opacity-50',
                    col.is_today ? 'bg-white/5' : '',
                    col.is_holiday ? 'text-amber-400' : '',
                  ]"
                >
                  <div>{{ col.label }}</div>
                  <div class="text-[10px] font-normal mt-0.5 opacity-70">
                    {{ formatDateShort(col.date) }}
                  </div>
                  <div v-if="col.is_holiday" class="text-[9px] text-amber-400 mt-0.5 font-normal">
                    {{ col.holiday_name }}
                  </div>
                </th>
              </tr>
            </thead>

            <tbody>
              <!-- Department group header (when groupByDept is on) -->
              <template v-if="groupByDept">
                <template v-for="(group, deptName) in groupedEmployees" :key="deptName">
                  <tr class="bg-white/3 border-b border-white/8">
                    <td :colspan="2 + dayHeaders.length" class="px-4 py-2">
                      <div class="flex items-center gap-2">
                        <div class="w-2 h-2 rounded-full bg-indigo-400"></div>
                        <span class="text-xs font-bold uppercase tracking-wider opacity-60">{{
                          deptName || 'No Department'
                        }}</span>
                        <span class="text-xs opacity-30">({{ group.length }})</span>
                      </div>
                    </td>
                  </tr>
                  <tr
                    v-for="(row, idx) in group"
                    :key="row.employee_id"
                    class="border-b border-white/5 hover:bg-white/3 transition"
                  >
                    <EmployeeScheduleRow
                      :row="row"
                      :day-headers="dayHeaders"
                      :index="idx + 1"
                      @edit="openEditModal"
                    />
                  </tr>
                </template>
              </template>

              <!-- Flat list -->
              <template v-else>
                <tr
                  v-for="(row, idx) in employees"
                  :key="row.employee_id"
                  class="border-b border-white/5 hover:bg-white/3 transition"
                >
                  <EmployeeScheduleRow
                    :row="row"
                    :day-headers="dayHeaders"
                    :index="idx + 1 + (currentPage - 1) * filters.per_page"
                    @edit="openEditModal"
                  />
                </tr>
              </template>

              <!-- Empty -->
              <tr v-if="!employees.length">
                <td :colspan="2 + dayHeaders.length" class="text-center py-12 opacity-40 text-sm">
                  No employees found for the selected filters.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Footer: total + pagination -->
        <div
          class="px-4 py-3 border-t border-white/8 flex items-center justify-between text-xs opacity-60"
        >
          <span>Total : {{ total }} records</span>
          <div class="flex items-center gap-1">
            <button
              v-for="page in paginationPages"
              :key="page"
              @click="typeof page === 'number' && goToPage(page)"
              class="px-2.5 py-1 rounded-lg transition"
              :class="
                page === currentPage
                  ? 'bg-indigo-600 text-white opacity-100'
                  : page === '…'
                    ? 'cursor-default'
                    : 'hover:bg-white/10'
              "
            >
              {{ page }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <EmployeeScheduleEditModal
      v-model="showEditModal"
      :employee="editingEmployee"
      :day-headers="dayHeaders"
      @saved="onScheduleSaved"
    />
    <EditGroupModal
      v-model="showEditGroupModal"
      :employees="allEmployees"
      @saved="onScheduleSaved"
    />

    <GroupByDeptModal
      v-model="showGroupByDeptModal"
      :departments="departments"
      @saved="onScheduleSaved"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { type DashboardEmployee } from '@/api/admin/schedules.api'
import EmployeeScheduleEditModal from './EmployeeScheduleEditModal.vue'
import { format, addDays, startOfWeek, parseISO } from 'date-fns'
import { useScheduleDashboard } from '@/composables/useSchedules'
import EmployeeScheduleRow from './EmployeeScheduleRow.vue'
import { employeeAPI } from '@/api/admin/employees.api'
import EditGroupModal from './EditGroupModal.vue'
import GroupByDeptModal from './GroupByDeptModal.vue'

// Props
defineProps<{
  departments: { id: number; name: string }[]
  positions: { id: number; name: string }[]
}>()

// Composable
const {
  loading,
  employees,
  dayHeaders,
  currentPage,
  totalPages,
  total,
  filters,
  loadDashboard,
  goToPage,
  clearFilters,
} = useScheduleDashboard()

// Edit modal
const showEditModal = ref(false)
const editingEmployee = ref<DashboardEmployee | null>(null)

function openEditModal(employee: DashboardEmployee) {
  editingEmployee.value = employee
  showEditModal.value = true
}

async function onScheduleSaved() {
  await loadDashboard()
}

// Edit Group modal
const showEditGroupModal = ref(false)
const allEmployees = ref<{ id: number; name: string; staff_id?: string | null }[]>([])

// Group By Dept modal
const showGroupByDeptModal = ref(false)

// Load all employees for the Edit Group picker (once)
async function openEditGroupModal() {
  if (!allEmployees.value.length) {
    try {
      const res = await employeeAPI.getAll({ per_page: 500 })
      allEmployees.value = (res.data?.data ?? []).map((e: any) => ({
        id: e.id,
        name: e.name,
        staff_id: e.staff_id ?? null,
      }))
    } catch {}
  }
  showEditGroupModal.value = true
}

// Week navigation
function prevWeek() {
  const d = filters.week_start ? parseISO(filters.week_start) : new Date()
  d.setDate(d.getDate() - 7)
  filters.week_start = format(d, 'yyyy-MM-dd')
  loadDashboard()
}
function nextWeek() {
  const d = filters.week_start ? parseISO(filters.week_start) : new Date()
  d.setDate(d.getDate() + 7)
  filters.week_start = format(d, 'yyyy-MM-dd')
  loadDashboard()
}
function goToCurrentWeek() {
  filters.week_start = format(startOfWeek(new Date(), { weekStartsOn: 1 }), 'yyyy-MM-dd')
  loadDashboard()
}

const weekRangeLabel = computed(() => {
  if (!dayHeaders.value.length) return ''
  const first = dayHeaders.value[0].date
  const last = dayHeaders.value[6].date
  return `${format(parseISO(first), 'dd MMM')} – ${format(parseISO(last), 'dd MMM yyyy')}`
})

// Holiday notices
const weekHolidays = computed(() => dayHeaders.value.filter((d) => d.is_holiday))

// Grouping
const groupByDept = ref(false)
const groupedEmployees = computed(() => {
  const map: Record<string, typeof employees.value> = {}
  for (const row of employees.value) {
    const key = row.department ?? 'No Department'
    if (!map[key]) map[key] = []
    map[key].push(row)
  }
  return map
})

// Pagination
const paginationPages = computed<(number | '…')[]>(() => {
  const total = totalPages.value
  const cur = currentPage.value
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages: (number | '…')[] = [1]
  if (cur > 3) pages.push('…')
  for (let i = Math.max(2, cur - 1); i <= Math.min(total - 1, cur + 1); i++) pages.push(i)
  if (cur < total - 2) pages.push('…')
  pages.push(total)
  return pages
})

// Filter apply
function applyFilters() {
  filters.page = 1
  loadDashboard()
}

// Export (simple CSV)
function exportTable() {
  const headers = [
    '#',
    'Employee',
    'Department',
    'Position',
    ...dayHeaders.value.map((d) => d.label),
  ]
  const rows = employees.value.map((row, i) => [
    i + 1,
    row.employee_name,
    row.department ?? '',
    row.position ?? '',
    ...dayHeaders.value.map((d) => row.days[d.abbr]?.time_range ?? row.days[d.abbr]?.type ?? ''),
  ])
  const csv = [headers, ...rows].map((r) => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `work-schedule-${filters.week_start || 'week'}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

// Helpers
function formatDate(dateStr: string) {
  return format(parseISO(dateStr), 'EEE, dd MMM yyyy')
}
function formatDateShort(dateStr: string) {
  return format(parseISO(dateStr), 'dd/MM')
}

// Init
onMounted(() => {
  goToCurrentWeek()
})

import { ref } from 'vue'
</script>
