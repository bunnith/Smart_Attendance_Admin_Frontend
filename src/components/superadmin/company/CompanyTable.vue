<template>
  <div class="overflow-x-auto">
    <table class="w-full text-sm">
      <thead>
        <tr class="border-b border-white/10">
          <th class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40">
            Company
          </th>
          <th class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40">
            Plan
          </th>
          <th class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40">
            Status
          </th>
          <th class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40">
            Employees
          </th>
          <th class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40">
            Locations
          </th>
          <th class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40">
            Departments
          </th>
          <th class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40">
            Created
          </th>
          <th class="px-4 py-3"></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-white/[0.06]">
        <tr v-if="loading">
          <td colspan="8" class="px-4 py-10 text-center opacity-40 text-sm">
            <div class="flex items-center justify-center gap-2">
              <div
                class="w-4 h-4 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
              ></div>
              Loading…
            </div>
          </td>
        </tr>
        <tr v-else-if="!companies.length">
          <td colspan="8" class="px-4 py-10 text-center opacity-40 text-sm">No companies found.</td>
        </tr>
        <tr
          v-else
          v-for="company in companies"
          :key="company.id"
          class="hover:bg-white/[0.03] transition group"
        >
          <td class="px-4 py-3">
            <div class="flex items-center gap-3">
              <div
                class="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500/30 to-purple-600/30 flex items-center justify-center shrink-0 text-xs font-bold text-violet-300"
              >
                {{ company.name.charAt(0).toUpperCase() }}
              </div>
              <div>
                <p class="font-semibold">{{ company.name }}</p>
                <p class="text-xs opacity-40 truncate max-w-[160px]">
                  {{ company.contact_email ?? '—' }}
                </p>
              </div>
            </div>
          </td>
          <td class="px-4 py-3">
            <SuperAdminBadge :value="company.plan" />
          </td>
          <td class="px-4 py-3">
            <SuperAdminBadge :value="company.status" dot />
          </td>
          <td class="px-4 py-3 font-medium">
            {{ company.employees_count ?? 0 }}
            <span v-if="company.max_employees" class="opacity-40"
              >/ {{ company.max_employees }}</span
            >
          </td>
          <td class="px-4 py-3 font-medium">
            {{ company.locations?.length ?? 0 }}
            <span v-if="company.max_locations" class="opacity-40">/ {{ company.max_locations }}</span>
          </td>
          <td class="px-4 py-3 font-medium">
            {{ company.departments?.length ?? 0 }}
            <span v-if="company.max_departments" class="opacity-40">/ {{ company.max_departments }}</span>
          </td>
          <td class="px-4 py-3 opacity-50 text-xs">{{ formatDate(company.created_at) }}</td>
          <td class="px-4 py-3">
            <div
              class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition"
            >
              <!-- View -->
              <button
                @click="emit('view', company)"
                class="p-1.5 rounded-lg hover:bg-white/10 transition"
                title="View"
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
                    d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.964-7.178Z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                </svg>
              </button>
              <!-- Edit -->
              <button
                @click="emit('edit', company)"
                class="p-1.5 rounded-lg hover:bg-white/10 transition"
                title="Edit"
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
                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z"
                  />
                </svg>
              </button>
              <!-- Plan -->
              <button
                @click="emit('plan', company)"
                class="p-1.5 rounded-lg hover:bg-violet-500/20 text-violet-400 transition"
                title="Manage Plan"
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
                    d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z"
                  />
                </svg>
              </button>
              <!-- Suspend / Activate -->
              <button
                v-if="company.status !== 'suspended'"
                @click="emit('suspend', company)"
                class="p-1.5 rounded-lg hover:bg-amber-500/20 text-amber-400 transition"
                title="Suspend"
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
                    d="M14.25 9v6m-4.5 0V9M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
              </button>
              <button
                v-else
                @click="emit('activate', company)"
                class="p-1.5 rounded-lg hover:bg-emerald-500/20 text-emerald-400 transition"
                title="Activate"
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
                    d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
                  />
                </svg>
              </button>
              <!-- Delete -->
              <button
                @click="emit('delete', company)"
                class="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400 transition"
                title="Delete"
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
</template>

<script setup lang="ts">
import SuperAdminBadge from '@/components/superadmin/shared/SuperAdminBadge.vue'
import type { Company } from '@/api/superadmin/companies.api'

defineProps<{
  companies: Company[]
  loading?: boolean
}>()

const emit = defineEmits<{
  (e: 'view', company: Company): void
  (e: 'edit', company: Company): void
  (e: 'plan', company: Company): void
  (e: 'suspend', company: Company): void
  (e: 'activate', company: Company): void
  (e: 'delete', company: Company): void
}>()

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
</script>
