<template>
  <div class="glass-card rounded-2xl overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-white/10 text-[11px] uppercase tracking-wider">
            <th class="text-left px-4 py-3 opacity-50 w-10">#</th>
            <th class="text-left px-4 py-3 opacity-50">Employee</th>
            <th class="text-left px-4 py-3 opacity-50">Check In</th>
            <th class="text-left px-4 py-3 opacity-50">Check Out</th>
            <th class="text-left px-4 py-3 opacity-50">Status</th>
            <th class="text-left px-4 py-3 opacity-50">Hours</th>
            <th class="text-left px-4 py-3 opacity-50">Note</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td colspan="7" class="text-center py-12">
              <div class="flex items-center justify-center gap-2 opacity-40">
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
            </td>
          </tr>
          <tr v-else-if="!records.length">
            <td colspan="7" class="text-center py-12 text-sm opacity-40">
              No attendance records found.
            </td>
          </tr>
          <tr
            v-else
            v-for="(record, i) in records"
            :key="record.id"
            class="border-b border-white/5 hover:bg-white/5 transition"
          >
            <!-- # -->
            <td class="px-4 py-3 opacity-40 text-xs">{{ (page - 1) * perPage + i + 1 }}</td>

            <!-- Employee -->
            <td class="px-4 py-3">
              <div class="flex items-center gap-2.5">
                <div
                  class="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0"
                >
                  {{ record.employee.name.charAt(0).toUpperCase() }}
                </div>
                <div>
                  <p class="font-medium leading-tight">{{ record.employee.name }}</p>
                  <p class="text-[11px] opacity-45">{{ record.employee.department ?? '—' }}</p>
                </div>
              </div>
            </td>

            <!-- Check In -->
            <td class="px-4 py-3">
              <template v-if="record.check_in_time">
                <p class="font-mono text-xs">{{ formatDate(record.check_in_time) }}</p>
                <p class="font-mono text-xs opacity-50">
                  Time: {{ formatTime(record.check_in_time) }}
                </p>
                <div class="mt-1 flex items-center gap-1">
                  <StatusBadge :label="record.checkin_label" type="checkin" />
                  <span v-if="record.late_by_minutes" class="text-amber-400 text-[10px]">
                    ({{ record.late_by_minutes }} min)
                  </span>
                </div>
                <p
                  v-if="record.late_reason"
                  class="text-[10px] text-amber-300/80 truncate max-w-[170px]"
                  :title="record.late_reason"
                >
                  {{ record.late_reason }}
                </p>
              </template>
              <span v-else class="text-xs opacity-30">—</span>
            </td>

            <!-- Check Out -->
            <td class="px-4 py-3">
              <template v-if="record.check_out_time">
                <p class="font-mono text-xs">{{ formatDate(record.check_out_time) }}</p>
                <p class="font-mono text-xs opacity-50">
                  Time: {{ formatTime(record.check_out_time) }}
                </p>
                <div class="mt-1 flex items-center gap-1">
                  <StatusBadge :label="record.checkout_label" type="checkout" />
                  <span v-if="record.early_by_minutes" class="text-sky-400 text-[10px]">
                    ({{ record.early_by_minutes }} min)
                  </span>
                </div>
                <p
                  v-if="record.early_checkout_reason"
                  class="text-[10px] text-sky-300/80 truncate max-w-[170px]"
                  :title="record.early_checkout_reason"
                >
                  {{ record.early_checkout_reason }}
                </p>
              </template>
              <span v-else class="text-xs opacity-30">—</span>
            </td>

            <!-- Status -->
            <td class="px-4 py-3">
              <span
                class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wide"
                :class="{
                  'bg-emerald-500/20 text-emerald-400': record.status === 'present',
                  'bg-amber-500/20 text-amber-400': record.status === 'late',
                  'bg-red-500/20 text-red-400': record.status === 'absent',
                }"
                >{{ record.status }}</span
              >
            </td>

            <!-- Hours -->
            <td class="px-4 py-3 font-mono text-xs opacity-60">
              {{ record.hours_worked ?? '—' }}
            </td>

            <!-- Note -->
            <td class="px-4 py-3 text-xs opacity-50 max-w-[180px] truncate">
              {{ record.notes ?? '—' }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Footer: total + pagination -->
    <div
      class="flex items-center justify-between px-4 py-3 border-t border-white/8 text-xs opacity-50"
    >
      <span>Total : {{ total }} records</span>
      <div v-if="lastPage > 1" class="flex items-center gap-1">
        <button
          v-for="p in pageRange"
          :key="p"
          @click="emit('page-change', p)"
          class="w-7 h-7 rounded-lg text-xs font-medium transition"
          :class="p === page ? 'bg-white/20 text-white opacity-100' : 'hover:bg-white/10'"
        >
          {{ p }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AttendanceRecord } from '@/api/admin/attendance.api'
import StatusBadge from './StatusBadge.vue'

const props = defineProps<{
  records: AttendanceRecord[]
  loading?: boolean
  total?: number
  page?: number
  lastPage?: number
  perPage?: number
}>()

const emit = defineEmits<{ 'page-change': [page: number] }>()

const page = computed(() => props.page ?? 1)
const lastPage = computed(() => props.lastPage ?? 1)
const perPage = computed(() => props.perPage ?? 10)
const total = computed(() => props.total ?? 0)

const pageRange = computed(() => {
  const pages = []
  const start = Math.max(1, page.value - 2)
  const end = Math.min(lastPage.value, page.value + 2)
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})

function formatDate(dt: string) {
  return dt.split(' ')[0] ?? dt
}

function formatTime(dt: string) {
  const t = dt.split(' ')[1] ?? ''
  if (!t) return dt
  // format H:i:s to H:i AM/PM
  const [h, m] = t.split(':')
  const hour = parseInt(h)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const h12 = hour % 12 || 12
  return `${String(h12).padStart(2, '0')}:${m} ${ampm}`
}
</script>
