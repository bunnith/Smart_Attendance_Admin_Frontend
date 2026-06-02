<template>
  <div class="p-6 space-y-6">
    <div>
      <h1 class="text-2xl font-bold">Search User</h1>
      <p class="text-sm opacity-40 mt-0.5">
        Find any user on the platform to impersonate or force-logout
      </p>
    </div>

    <!-- Search -->
    <div class="glass-card rounded-2xl p-4">
      <div class="relative">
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
          v-model="query"
          @input="debouncedSearch"
          type="text"
          placeholder="Search by name or email…"
          class="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 transition placeholder:opacity-30"
        />
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="flex items-center justify-center py-10">
      <div
        class="w-6 h-6 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
      ></div>
    </div>

    <!-- Results -->
    <div v-else-if="searchResults.length" class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10">
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                User
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Role
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Company
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Status
              </th>
              <th class="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            <tr
              v-for="user in searchResults"
              :key="user.id"
              class="hover:bg-white/[0.03] transition"
            >
              <td class="px-4 py-3">
                <p class="font-medium">{{ user.name }}</p>
                <p class="text-xs opacity-40">{{ user.email }}</p>
              </td>
              <td class="px-4 py-3"><SuperAdminBadge :value="user.role" /></td>
              <td class="px-4 py-3 text-xs opacity-60">{{ user.company?.name ?? '—' }}</td>
              <td class="px-4 py-3">
                <SuperAdminBadge
                  :value="user.is_active ? 'enabled' : 'disabled'"
                  :label="user.is_active ? 'Active' : 'Disabled'"
                  dot
                />
              </td>
              <td class="px-4 py-3">
                <div class="flex items-center justify-end gap-2">
                  <button
                    v-if="user.role === 'admin'"
                    @click="startImpersonate(user)"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-500/10 hover:bg-violet-500/20 text-violet-400 border border-violet-500/20 transition"
                  >
                    Impersonate
                  </button>
                  <button
                    @click="onForceLogout(user)"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition"
                  >
                    Force Logout
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-else-if="query && !loading" class="text-center py-10 opacity-40 text-sm">
      No users found for "{{ query }}".
    </div>

    <!-- Impersonate modal -->
    <ImpersonateModal v-model="showImpersonate" :target="impersonateTarget" @done="() => {}" />

    <!-- Force logout confirm -->
    <ConfirmDialog
      v-model="showLogoutConfirm"
      title="Force Logout User"
      :message="`Force logout ${logoutTarget?.name}? All their sessions will be terminated.`"
      confirm-label="Force Logout"
      variant="danger"
      :loading="actionLoading"
      @confirm="doForceLogout"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useSupport } from '@/composables/superadmin/useSupport'
import { securityAPI } from '@/api/superadmin/security.api'
import SuperAdminBadge from '@/components/superadmin/shared/SuperAdminBadge.vue'
import ImpersonateModal from '@/components/superadmin/support/ImpersonateModal.vue'
import ConfirmDialog from '@/components/superadmin/shared/ConfirmDialog.vue'
import type { SearchUserResult } from '@/api/superadmin/support.api'

const { searchResults, loading, searchUser } = useSupport()

const query = ref('')
const showImpersonate = ref(false)
const impersonateTarget = ref<SearchUserResult | null>(null)
const showLogoutConfirm = ref(false)
const logoutTarget = ref<SearchUserResult | null>(null)
const actionLoading = ref(false)

let debTimer: ReturnType<typeof setTimeout>
function debouncedSearch() {
  clearTimeout(debTimer)
  debTimer = setTimeout(() => searchUser(query.value), 350)
}

function startImpersonate(user: SearchUserResult) {
  impersonateTarget.value = user
  showImpersonate.value = true
}
function onForceLogout(user: SearchUserResult) {
  logoutTarget.value = user
  showLogoutConfirm.value = true
}

async function doForceLogout() {
  if (!logoutTarget.value) return
  actionLoading.value = true
  await securityAPI.forceLogout(logoutTarget.value.id)
  actionLoading.value = false
  showLogoutConfirm.value = false
}
</script>
