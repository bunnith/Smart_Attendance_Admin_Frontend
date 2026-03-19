<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-bold">Attendance Management</h2>
      <div class="flex gap-2">
        <input
          v-model="dateFrom"
          type="date"
          class="px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-inherit text-sm outline-none"
        />
        <input
          v-model="dateTo"
          type="date"
          class="px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-inherit text-sm outline-none"
        />
        <button
          @click="fetchReport"
          class="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition"
        >
          Filter
        </button>
      </div>
    </div>

    <!-- Filters -->
    <div class="glass-card rounded-2xl p-5">
      <div class="flex flex-wrap gap-3 mb-4">
        <input
          v-model="search"
          type="text"
          placeholder="Search employee..."
          class="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-sm text-inherit outline-none placeholder:opacity-40 flex-1 min-w-[200px]"
        />
        <select
          v-model="departmentFilter"
          class="px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-inherit text-sm outline-none appearance-none"
        >
          <option value="" class="bg-gray-900">All Departments</option>
        </select>
        <select
          v-model="statusFilter"
          class="px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-inherit text-sm outline-none appearance-none"
        >
          <option value="" class="bg-gray-900">All Status</option>
          <option value="present" class="bg-gray-900">Present</option>
          <option value="late" class="bg-gray-900">Late</option>
          <option value="absent" class="bg-gray-900">Absent</option>
          <option value="early" class="bg-gray-900">Early Leave</option>
        </select>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-3">Employee</th>
              <th class="text-left p-3">Date</th>
              <th class="text-left p-3">Check In</th>
              <th class="text-left p-3">Check Out</th>
              <th class="text-left p-3">Status</th>
              <th class="text-left p-3">Work Hours</th>
              <th class="text-left p-3">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="record in filteredRecords"
              :key="record.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-3">
                <div class="flex items-center gap-2">
                  <div
                    class="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-[10px] font-bold"
                  >
                    {{ record.name.charAt(0) }}
                  </div>
                  <span>{{ record.name }}</span>
                </div>
              </td>
              <td class="p-3 opacity-60 text-xs">{{ record.date }}</td>
              <td class="p-3 font-mono text-xs">{{ record.check_in }}</td>
              <td class="p-3 font-mono text-xs">{{ record.check_out || '—' }}</td>
              <td class="p-3">
                <span
                  class="px-2 py-0.5 rounded-full text-xs font-medium"
                  :class="statusClass(record.status)"
                  >{{ record.status }}</span
                >
              </td>
              <td class="p-3 opacity-60">{{ record.work_hours }}</td>
              <td class="p-3 opacity-50 text-xs max-w-[150px] truncate">
                {{ record.notes || '—' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!filteredRecords.length" class="text-center text-sm opacity-40 py-8">
        No attendance records found
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface AttRecord {
  id: number
  name: string
  date: string
  check_in: string
  check_out: string
  status: string
  work_hours: string
  notes: string
}

const search = ref('')
const dateFrom = ref('')
const dateTo = ref('')
const departmentFilter = ref('')
const statusFilter = ref('')
const records = ref<AttRecord[]>([])

const filteredRecords = computed(() => {
  let list = records.value
  if (search.value) {
    const q = search.value.toLowerCase()
    list = list.filter((r) => r.name.toLowerCase().includes(q))
  }
  if (statusFilter.value) list = list.filter((r) => r.status === statusFilter.value)
  return list
})

function statusClass(status: string) {
  if (status === 'present') return 'bg-emerald-500/20 text-emerald-400'
  if (status === 'late') return 'bg-amber-500/20 text-amber-400'
  if (status === 'early') return 'bg-cyan-500/20 text-cyan-400'
  return 'bg-red-500/20 text-red-400'
}

function fetchReport() {
  /* TODO: call API with date range */
}
</script>
