<template>
  <div class="overflow-x-auto">
    <table class="w-full text-sm">
      <thead>
        <tr class="border-b border-white/10">
          <th class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40">
            Admin
          </th>
          <th class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40">
            Role
          </th>
          <th class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40">
            Company
          </th>
          <th class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40">
            Status
          </th>
          <th class="px-4 py-3"></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-white/[0.06]">
        <tr v-if="loading">
          <td colspan="5" class="px-4 py-10 text-center opacity-40 text-sm">
            <div class="flex items-center justify-center gap-2">
              <div
                class="w-4 h-4 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
              ></div>
              Loading…
            </div>
          </td>
        </tr>
        <tr v-else-if="!admins.length">
          <td colspan="5" class="px-4 py-10 text-center opacity-40 text-sm">No admins found.</td>
        </tr>
        <tr
          v-else
          v-for="admin in admins"
          :key="admin.id"
          class="hover:bg-white/[0.03] transition group"
        >
          <td class="px-4 py-3">
            <div class="flex items-center gap-3">
              <div
                class="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/30 to-indigo-600/30 flex items-center justify-center text-xs font-bold text-purple-300 shrink-0"
              >
                {{ admin.name.charAt(0).toUpperCase() }}
              </div>
              <div>
                <p class="font-semibold">{{ admin.name }}</p>
                <p class="text-xs opacity-40">{{ admin.email }}</p>
              </div>
            </div>
          </td>
          <td class="px-4 py-3"><SuperAdminBadge :value="admin.role" /></td>
          <td class="px-4 py-3">
            <span class="text-xs opacity-60">{{ admin.company?.name ?? '—' }}</span>
          </td>
          <td class="px-4 py-3">
            <SuperAdminBadge
              :value="admin.is_active ? 'enabled' : 'disabled'"
              :label="admin.is_active ? 'Active' : 'Disabled'"
              dot
            />
          </td>
          <td class="px-4 py-3">
            <div
              class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition"
            >
              <button
                @click="emit('view', admin)"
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
              <button
                @click="emit('edit', admin)"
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
              <button
                @click="emit('reset-password', admin)"
                class="p-1.5 rounded-lg hover:bg-amber-500/20 text-amber-400 transition"
                title="Reset Password"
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
                    d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 0 1 21.75 8.25Z"
                  />
                </svg>
              </button>
              <button
                v-if="admin.is_active"
                @click="emit('disable', admin)"
                class="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400 transition"
                title="Disable"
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
                    d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636"
                  />
                </svg>
              </button>
              <button
                v-else
                @click="emit('enable', admin)"
                class="p-1.5 rounded-lg hover:bg-emerald-500/20 text-emerald-400 transition"
                title="Enable"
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
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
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
import type { AdminUser } from '@/api/superadmin/admins.api'

defineProps<{ admins: AdminUser[]; loading?: boolean }>()
const emit = defineEmits<{
  (e: 'view', admin: AdminUser): void
  (e: 'edit', admin: AdminUser): void
  (e: 'reset-password', admin: AdminUser): void
  (e: 'disable', admin: AdminUser): void
  (e: 'enable', admin: AdminUser): void
}>()
</script>
