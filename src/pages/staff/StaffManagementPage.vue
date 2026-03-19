<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl font-bold">Staff Management</h1>
        <p class="text-sm opacity-50 mt-1">
          Overview of all staff members and their current status
        </p>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card rounded-2xl p-5">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center"
          >
            <svg
              class="w-5 h-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
              />
            </svg>
          </div>
          <div>
            <p class="text-xs opacity-50">Total Staff</p>
            <p class="text-xl font-bold">{{ stats.total }}</p>
          </div>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-5">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center"
          >
            <svg
              class="w-5 h-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
          <div>
            <p class="text-xs opacity-50">Active</p>
            <p class="text-xl font-bold text-green-400">{{ stats.active }}</p>
          </div>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-5">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center"
          >
            <svg
              class="w-5 h-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
          <div>
            <p class="text-xs opacity-50">Inactive</p>
            <p class="text-xl font-bold text-red-400">{{ stats.inactive }}</p>
          </div>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-5">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center"
          >
            <svg
              class="w-5 h-5 text-white"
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
          </div>
          <div>
            <p class="text-xs opacity-50">Departments</p>
            <p class="text-xl font-bold">{{ stats.departments }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Filters & Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <div class="p-5 border-b border-white/10">
        <div class="flex flex-wrap gap-3">
          <input
            type="text"
            v-model="search"
            placeholder="Search staff..."
            class="flex-1 min-w-[200px] px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm placeholder-white/30"
          />
          <select
            v-model="statusFilter"
            class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
          >
            <option value="" class="bg-gray-900">All Status</option>
            <option value="active" class="bg-gray-900">Active</option>
            <option value="inactive" class="bg-gray-900">Inactive</option>
          </select>
          <select
            v-model="deptFilter"
            class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
          >
            <option value="" class="bg-gray-900">All Departments</option>
          </select>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-4">Employee</th>
              <th class="text-left p-4">Code</th>
              <th class="text-left p-4">Position</th>
              <th class="text-left p-4">Department</th>
              <th class="text-left p-4">Hire Date</th>
              <th class="text-left p-4">Status</th>
              <th class="text-left p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="emp in filteredStaff"
              :key="emp.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <div
                    class="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold"
                  >
                    {{ emp.name.charAt(0) }}
                  </div>
                  <div>
                    <p class="font-medium">{{ emp.name }}</p>
                    <p class="text-xs opacity-50">{{ emp.email }}</p>
                  </div>
                </div>
              </td>
              <td class="p-4 font-mono text-xs">{{ emp.employee_code }}</td>
              <td class="p-4">{{ emp.position }}</td>
              <td class="p-4">{{ emp.department_id }}</td>
              <td class="p-4">{{ emp.hire_date }}</td>
              <td class="p-4">
                <span
                  :class="
                    emp.status === 'active'
                      ? 'bg-green-500/20 text-green-300'
                      : 'bg-red-500/20 text-red-300'
                  "
                  class="px-2.5 py-1 rounded-lg text-xs font-medium"
                  >{{ emp.status }}</span
                >
              </td>
              <td class="p-4">
                <div class="flex gap-2">
                  <button
                    class="p-1.5 rounded-lg bg-white/10 hover:bg-blue-500/30 transition"
                    title="View"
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
                        d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                      />
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                      />
                    </svg>
                  </button>
                  <button
                    class="p-1.5 rounded-lg bg-white/10 hover:bg-yellow-500/30 transition"
                    title="Edit"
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
                        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                      />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!filteredStaff.length" class="text-center text-sm opacity-40 py-8">
        No staff members found.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { employeeAPI, type Employee } from '@/api/admin/employees.api'

const employees = ref<Employee[]>([])
const search = ref('')
const statusFilter = ref('')
const deptFilter = ref('')

const stats = ref({ total: 0, active: 0, inactive: 0, departments: 0 })

const filteredStaff = computed(() => {
  return employees.value.filter((e) => {
    const matchSearch =
      !search.value ||
      e.name.toLowerCase().includes(search.value.toLowerCase()) ||
      e.email.toLowerCase().includes(search.value.toLowerCase())
    const matchStatus = !statusFilter.value || e.status === statusFilter.value
    return matchSearch && matchStatus
  })
})

onMounted(async () => {
  try {
    const res = await employeeAPI.getAll()
    employees.value = res.data.data || []
    stats.value.total = employees.value.length
    stats.value.active = employees.value.filter((e) => e.status === 'active').length
    stats.value.inactive = employees.value.filter((e) => e.status === 'inactive').length
    const uniqueDepts = new Set(employees.value.map((e) => e.department?.id).filter(Boolean))
    stats.value.departments = uniqueDepts.size
  } catch {
    /* handled by interceptor */
  }
})
</script>
