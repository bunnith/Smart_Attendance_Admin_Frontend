<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight">Employees</h1>
        <p class="text-sm opacity-50 mt-0.5">Manage your team members and their information</p>
      </div>
      <div class="flex gap-2">
        <router-link
          to="/employee/create?mode=quick"
          class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white/80 text-sm font-medium hover:bg-white/15 transition"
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
              d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
            />
          </svg>
          Quick Add
        </router-link>
        <router-link
          to="/employee/create"
          class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transition-all"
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
              d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z"
            />
          </svg>
          Add Employee
        </router-link>
      </div>
    </div>

    <!-- Stats row -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div class="glass-card rounded-2xl p-4">
        <p class="text-[11px] uppercase tracking-wider opacity-50 mb-1">Total</p>
        <p class="text-2xl font-bold">{{ stats.total }}</p>
      </div>
      <div class="glass-card rounded-2xl p-4">
        <p class="text-[11px] uppercase tracking-wider opacity-50 mb-1">Active</p>
        <p class="text-2xl font-bold text-emerald-400">{{ stats.active }}</p>
      </div>
      <div class="glass-card rounded-2xl p-4">
        <p class="text-[11px] uppercase tracking-wider opacity-50 mb-1">Inactive</p>
        <p class="text-2xl font-bold text-red-400">{{ stats.inactive }}</p>
      </div>
      <div class="glass-card rounded-2xl p-4">
        <p class="text-[11px] uppercase tracking-wider opacity-50 mb-1">Departments</p>
        <p class="text-2xl font-bold text-blue-400">{{ stats.departments }}</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="glass-card rounded-2xl p-4">
      <div class="flex flex-wrap gap-3">
        <!-- Search -->
        <div class="relative flex-1 min-w-[200px]">
          <input
            v-model="filters.search"
            type="text"
            placeholder="Search name, email, phone, staff ID..."
            class="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm placeholder:opacity-30 focus:border-white/40 transition"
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

        <!-- Department -->
        <div class="relative">
          <select
            v-model="filters.department_id"
            class="pl-3 pr-8 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm appearance-none focus:border-white/40 transition"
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

        <!-- Position -->
        <div class="relative">
          <select
            v-model="filters.position_id"
            class="pl-3 pr-8 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm appearance-none focus:border-white/40 transition"
          >
            <option value="" class="bg-gray-900">All Positions</option>
            <option v-for="p in positions" :key="p.id" :value="p.id" class="bg-gray-900">
              {{ p.name }}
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

        <!-- Status -->
        <div class="relative">
          <select
            v-model="filters.is_active"
            class="pl-3 pr-8 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm appearance-none focus:border-white/40 transition"
          >
            <option value="" class="bg-gray-900">All Status</option>
            <option value="1" class="bg-gray-900">Active</option>
            <option value="0" class="bg-gray-900">Inactive</option>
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

        <!-- Show Resign -->
        <label
          class="flex items-center gap-2 cursor-pointer px-3 py-2.5 rounded-xl bg-white/8 border border-white/15"
        >
          <div
            class="relative w-8 h-4 rounded-full transition-colors"
            :class="filters.show_resign ? 'bg-blue-500' : 'bg-white/15'"
            @click="filters.show_resign = !filters.show_resign"
          >
            <div
              class="absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-white shadow transition-transform"
              :class="filters.show_resign ? 'translate-x-4' : ''"
            ></div>
          </div>
          <span class="text-xs opacity-60 whitespace-nowrap">Show Resign</span>
        </label>
      </div>
    </div>

    <!-- Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-[11px] uppercase tracking-wider opacity-50">
              <th class="text-left px-4 py-3 w-10">Nº</th>
              <th class="text-left px-4 py-3">Employee</th>
              <th class="text-left px-4 py-3">Phone</th>
              <th class="text-left px-4 py-3">Department</th>
              <th class="text-left px-4 py-3">Position</th>
              <th class="text-left px-4 py-3">Age</th>
              <th class="text-left px-4 py-3">Join Date</th>
              <th class="text-left px-4 py-3">Seniority</th>
              <th class="text-left px-4 py-3">Status</th>
              <th class="text-right px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="loading">
              <td colspan="10" class="text-center py-12">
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
            <tr v-else-if="!employees.length">
              <td colspan="10" class="text-center py-12 text-sm opacity-40">No employees found.</td>
            </tr>
            <tr
              v-else
              v-for="(emp, i) in employees"
              :key="emp.id"
              class="border-b border-white/5 hover:bg-white/5 transition group"
            >
              <td class="px-4 py-3 opacity-40 text-xs">
                {{ (pagination.current_page - 1) * pagination.per_page + i + 1 }}
              </td>

              <!-- Employee -->
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <div
                    class="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0 ring-2 ring-white/10 overflow-hidden"
                  >
                    <img
                      v-if="getEmployeeAvatarUrl(emp)"
                      :src="getEmployeeAvatarUrl(emp) ?? undefined"
                      :alt="emp.name"
                      class="w-full h-full object-cover"
                    />
                    <span v-else>{{ emp.name.charAt(0).toUpperCase() }}</span>
                  </div>
                  <div>
                    <p class="font-semibold leading-tight">{{ emp.name }}</p>
                    <p class="text-[11px] opacity-45 mt-0.5">{{ emp.email }}</p>
                    <p v-if="emp.staff_id" class="text-[10px] opacity-30 font-mono">
                      {{ emp.staff_id }}
                    </p>
                  </div>
                </div>
              </td>

              <td class="px-4 py-3 text-xs opacity-70">
                <div class="flex items-center gap-2">
                  <span>{{ emp.phone || '—' }}</span>
                  <a
                    v-if="telegramLinkFor(emp)"
                    :href="telegramLinkFor(emp)"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center w-5 h-5 rounded-md text-sky-400 hover:text-sky-300 hover:bg-sky-500/10 transition"
                    :aria-label="`Open Telegram chat for ${emp.name}`"
                    title="Open Telegram"
                  >
                    <svg
                      class="w-3.5 h-3.5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M9.04 15.44 8.7 20.2c.49 0 .7-.21.95-.46l2.28-2.18 4.73 3.46c.87.48 1.48.23 1.72-.8l3.11-14.58h.01c.29-1.34-.48-1.87-1.33-1.55L1.89 11.3c-1.28.5-1.26 1.22-.22 1.54l4.67 1.45 10.84-6.84c.51-.34.98-.15.59.19L9.04 15.44z"
                      />
                    </svg>
                  </a>
                  <span
                    v-else
                    class="inline-flex items-center justify-center w-5 h-5 rounded-md text-white/25"
                    title="No Telegram username"
                    aria-hidden="true"
                  >
                    <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M9.04 15.44 8.7 20.2c.49 0 .7-.21.95-.46l2.28-2.18 4.73 3.46c.87.48 1.48.23 1.72-.8l3.11-14.58h.01c.29-1.34-.48-1.87-1.33-1.55L1.89 11.3c-1.28.5-1.26 1.22-.22 1.54l4.67 1.45 10.84-6.84c.51-.34.98-.15.59.19L9.04 15.44z"
                      />
                    </svg>
                  </span>
                </div>
              </td>
              <td class="px-4 py-3 text-xs opacity-70">{{ emp.department?.name || '—' }}</td>
              <td class="px-4 py-3 text-xs opacity-70">{{ emp.position?.name || '—' }}</td>
              <td class="px-4 py-3">
                <span
                  v-if="emp.age != null"
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-violet-500/15 text-violet-300 text-[11px] font-semibold tabular-nums"
                >
                  {{ emp.age }} <span class="opacity-60 font-bold">yr</span>
                </span>
                <span v-else class="opacity-30 text-xs">—</span>
              </td>

              <!-- Join Date SECOND — formatted -->
              <td class="px-4 py-3 text-xs opacity-60 font-mono">
                {{ emp.join_date ? emp.join_date.slice(0, 10) : '—' }}
              </td>
              <td class="px-4 py-3 text-xs opacity-50">{{ formatSeniority(emp.seniority) }}</td>

              <!-- Status -->
              <td class="px-4 py-3">
                <span
                  class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                  :class="
                    emp.is_active
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-red-500/20 text-red-400'
                  "
                >
                  {{ emp.is_active ? 'Active' : 'Inactive' }}
                </span>
              </td>

              <!-- Actions -->
              <td class="px-4 py-3">
                <div
                  class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition"
                >
                  <router-link
                    :to="`/employee/${emp.id}`"
                    class="p-1.5 rounded-lg bg-white/8 hover:bg-cyan-500/25 hover:text-cyan-300 transition"
                    title="View Details"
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
                  </router-link>
                  <router-link
                    :to="`/employee/${emp.id}/edit`"
                    class="p-1.5 rounded-lg bg-white/8 hover:bg-amber-500/25 hover:text-amber-300 transition"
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
                  </router-link>
                  <button
                    @click="qrTarget = { id: emp.id, name: emp.name }"
                    class="p-1.5 rounded-lg bg-white/8 hover:bg-blue-500/25 hover:text-blue-300 transition"
                    title="Generate Login QR"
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
                        d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"
                      />
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75Z"
                      />
                    </svg>
                  </button>

                  <button
                    @click="handleResetDevice(emp.id)"
                    class="p-1.5 rounded-lg bg-white/8 hover:bg-orange-500/25 hover:text-orange-300 transition"
                    title="Reset Device"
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
                        d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
                      />
                    </svg>
                  </button>
                  <button
                    @click="handleDelete(emp.id)"
                    class="p-1.5 rounded-lg bg-white/8 hover:bg-red-500/25 hover:text-red-300 transition"
                    title="Deactivate"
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
                        d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                      />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Footer -->
      <div
        class="flex items-center justify-between px-4 py-3 border-t border-white/8 text-xs opacity-50"
      >
        <span>Showing {{ employees.length }} of {{ pagination.total }} employees</span>
        <div v-if="pagination.last_page > 1" class="flex items-center gap-1">
          <button
            @click="loadEmployees(pagination.current_page - 1)"
            :disabled="pagination.current_page <= 1"
            class="w-7 h-7 rounded-lg hover:bg-white/10 disabled:opacity-30 transition flex items-center justify-center"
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
                d="M15.75 19.5 8.25 12l7.5-7.5"
              />
            </svg>
          </button>
          <span class="px-2">{{ pagination.current_page }} / {{ pagination.last_page }}</span>
          <button
            @click="loadEmployees(pagination.current_page + 1)"
            :disabled="pagination.current_page >= pagination.last_page"
            class="w-7 h-7 rounded-lg hover:bg-white/10 disabled:opacity-30 transition flex items-center justify-center"
          >
            <svg
              class="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2.5"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
    <!-- Login QR Modal -->
    <LoginQrModal
      :visible="!!qrTarget"
      :employee-id="qrTarget?.id ?? 0"
      :employee-name="qrTarget?.name ?? ''"
      @close="qrTarget = null"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { employeeAPI, type Employee } from '@/api/admin/employees.api'
import { departmentAPI, type Department } from '@/api/admin/departments.api'
import { positionAPI, type Position } from '@/api/admin/positions.api'
import LoginQrModal from '@/components/employee/LoginQrModal.vue'

const apiBaseUrl = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || ''

function resolveStoragePath(path: string): string {
  if (path.startsWith('http')) return path
  const baseUrl = apiBaseUrl.replace(/\/api$/, '')
  return `${baseUrl}/storage/${path}`
}

function getEmployeeAvatarUrl(emp: Employee): string | null {
  if (emp.profile_photo_url) return resolveStoragePath(emp.profile_photo_url)
  if (emp.profile_photo_path) return resolveStoragePath(emp.profile_photo_path)
  return null
}

function normalizePhoneForTelegram(phone: string | null | undefined): string {
  const raw = (phone ?? '').trim()
  if (!raw || raw === '-') return ''
  const cleaned = raw.replace(/[^\d+]/g, '')
  if (!cleaned) return ''
  return cleaned.startsWith('+') ? cleaned.slice(1) : cleaned
}

function normalizeTelegramInput(value: string): string {
  const input = value.trim()
  if (!input) return ''

  const tMeMatch = input.match(/(?:https?:\/\/)?(?:www\.)?t\.me\/(.+)$/i)
  const handle = tMeMatch?.[1] ?? input

  const [firstSegment = ''] = handle.replace(/^@+/, '').split(/[/?#]/)
  return firstSegment.trim()
}

function formatSeniority(s: string | null | undefined): string {
  if (!s) return '—'
  const y = parseInt(s.match(/(\d+)\s*Year/i)?.[1] ?? '0')
  const m = parseInt(s.match(/(\d+)\s*Month/i)?.[1] ?? '0')
  const d = parseInt(s.match(/(\d+)\s*Day/i)?.[1] ?? '0')
  if (y > 0) return `${y}y ${m}m`
  if (m > 0) return `${m}m ${d}d`
  if (d > 0) return `${d}d`
  return 'New'
}

function telegramChatUrl(username: string | null | undefined): string {
  const normalized = normalizeTelegramInput(username ?? '')
  return `https://t.me/${encodeURIComponent(normalized)}`
}

function telegramPhoneUrl(phone: string | null | undefined): string {
  const normalizedPhone = normalizePhoneForTelegram(phone)
  return normalizedPhone ? `https://t.me/+${encodeURIComponent(normalizedPhone)}` : ''
}

const employees = ref<Employee[]>([])
const departments = ref<Department[]>([])
const positions = ref<Position[]>([])
const loading = ref(false)
const qrTarget = ref<{ id: number; name: string } | null>(null)
const pagination = reactive({ current_page: 1, last_page: 1, total: 0, per_page: 20 })

const filters = reactive({
  search: '',
  department_id: '' as number | '',
  position_id: '' as number | '',
  is_active: '' as string,
  show_resign: false,
})

const stats = computed(() => ({
  total: pagination.total,
  active: employees.value.filter((e) => e.is_active).length,
  inactive: employees.value.filter((e) => !e.is_active).length,
  departments: new Set(employees.value.map((e) => e.department?.id).filter(Boolean)).size,
}))

type EmployeeTelegramAliases = Employee & {
  telegramUsername?: string | null
  telegram_user_name?: string | null
  telegram?: string | null
  username_telegram?: string | null
  user?: {
    telegram_username?: string | null
    telegram?: string | null
  } | null
}

function findTelegramCandidate(obj: unknown): string | null {
  if (!obj || typeof obj !== 'object') return null

  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    if (/telegram/i.test(key) && typeof value === 'string' && value.trim()) {
      return value
    }
  }

  for (const value of Object.values(obj as Record<string, unknown>)) {
    if (value && typeof value === 'object') {
      const nested = findTelegramCandidate(value)
      if (nested) return nested
    }
  }

  return null
}

function telegramUsernameOf(employee: EmployeeTelegramAliases): string | null {
  const direct =
    employee.telegram_username ??
    employee.telegramUsername ??
    employee.telegram_user_name ??
    employee.telegram ??
    employee.username_telegram ??
    employee.user?.telegram_username ??
    employee.user?.telegram ??
    null

  const candidate = direct ?? findTelegramCandidate(employee)

  if (!candidate) return null
  const normalized = normalizeTelegramInput(candidate)
  return normalized.length > 0 ? normalized : null
}

function telegramLinkFor(employee: EmployeeTelegramAliases): string {
  const username = telegramUsernameOf(employee)
  if (username) return telegramChatUrl(username)
  return telegramPhoneUrl(employee.phone)
}

// Debounce search
let searchTimer: ReturnType<typeof setTimeout>
watch(
  () => filters.search,
  () => {
    clearTimeout(searchTimer)
    searchTimer = setTimeout(() => loadEmployees(1), 400)
  },
)
watch(
  () => [filters.department_id, filters.position_id, filters.is_active, filters.show_resign],
  () => loadEmployees(1),
)

async function loadEmployees(page = 1) {
  loading.value = true
  try {
    const res = await employeeAPI.getAll({
      page,
      per_page: 20,
      search: filters.search || undefined,
      department_id: filters.department_id || undefined,
      position_id: filters.position_id || undefined,
      is_active: filters.is_active !== '' ? Boolean(Number(filters.is_active)) : undefined,
      show_resign: filters.show_resign || undefined,
    })
    employees.value = res.data.data ?? []
    const meta = res.data.meta ?? res.data
    pagination.current_page = meta.current_page ?? 1
    pagination.last_page = meta.last_page ?? 1
    pagination.total = meta.total ?? 0
    pagination.per_page = meta.per_page ?? 20
  } catch {
    employees.value = []
  } finally {
    loading.value = false
  }
}

async function handleDelete(id: number) {
  if (!confirm('Deactivate this employee? Their attendance history will be preserved.')) return
  try {
    await employeeAPI.delete(id)
    await loadEmployees(pagination.current_page)
  } catch {
    /* handled by interceptor */
  }
}

async function handleResetDevice(id: number) {
  if (!confirm('Reset device binding for this employee? They will need to log in again.')) return
  try {
    await employeeAPI.resetDevice(id)
  } catch {
    /* handled by interceptor */
  }
}

onMounted(async () => {
  await loadEmployees()
  try {
    const [dRes, pRes] = await Promise.all([departmentAPI.getAll(), positionAPI.getAll()])
    departments.value = dRes.data?.data ?? dRes.data ?? []
    positions.value = pRes.data?.data ?? pRes.data ?? []
  } catch {
    /* silently fail */
  }
})
</script>
