<template>
  <div class="p-6 space-y-6">
    <div>
      <h1 class="text-2xl font-bold">Security Stats</h1>
      <p class="text-sm opacity-40 mt-0.5">Today's login summary and active session management</p>
    </div>

    <div v-if="loading && !stats" class="flex items-center justify-center py-20">
      <div
        class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
      ></div>
    </div>

    <template v-else>
      <!-- Today's Stats -->
      <div class="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          label="Total Logins"
          :value="stats?.today.total_logins ?? 0"
          icon-path="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
          icon-bg="bg-violet-500/20"
          icon-color="text-violet-400"
        />
        <StatCard
          label="Successful"
          :value="stats?.today.successful ?? 0"
          icon-path="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          icon-bg="bg-emerald-500/20"
          icon-color="text-emerald-400"
        />
        <StatCard
          label="Failed"
          :value="stats?.today.failed ?? 0"
          icon-path="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
          icon-bg="bg-red-500/20"
          icon-color="text-red-400"
        />
        <StatCard
          label="Locked Out"
          :value="stats?.today.locked ?? 0"
          icon-path="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
          icon-bg="bg-amber-500/20"
          icon-color="text-amber-400"
        />
        <StatCard
          label="Suspicious"
          :value="stats?.today.suspicious ?? 0"
          icon-path="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
          icon-bg="bg-rose-500/20"
          icon-color="text-rose-400"
        />
        <StatCard
          label="Active Sessions"
          :value="stats?.total_active_tokens ?? 0"
          icon-path="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0H3"
          icon-bg="bg-cyan-500/20"
          icon-color="text-cyan-400"
        />
      </div>

      <!-- Force logout tools -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <!-- Force logout user -->
        <div class="glass-card rounded-2xl p-5 space-y-3">
          <h3 class="font-semibold flex items-center gap-2">
            <svg
              class="w-4 h-4 text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
              />
            </svg>
            Force Logout User
          </h3>
          <p class="text-xs opacity-40">Revoke all tokens for a specific user by their ID.</p>
          <div class="flex items-center gap-2">
            <input
              v-model.number="logoutUserId"
              type="number"
              placeholder="User ID"
              class="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-red-400/50 transition placeholder:opacity-30"
            />
            <button
              @click="onForceLogoutUser"
              :disabled="!logoutUserId || actionLoading"
              class="px-4 py-2 rounded-xl text-sm font-bold bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 transition disabled:opacity-30"
            >
              Logout
            </button>
          </div>
          <p v-if="userMsg" class="text-xs text-emerald-400">{{ userMsg }}</p>
        </div>

        <!-- Force logout company -->
        <div class="glass-card rounded-2xl p-5 space-y-3">
          <h3 class="font-semibold flex items-center gap-2">
            <svg
              class="w-4 h-4 text-amber-400"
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
            Force Logout Entire Company
          </h3>
          <p class="text-xs opacity-40">Revoke all tokens for every user in a company.</p>
          <div class="flex items-center gap-2">
            <input
              v-model.number="logoutCompanyId"
              type="number"
              placeholder="Company ID"
              class="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-amber-400/50 transition placeholder:opacity-30"
            />
            <button
              @click="showCompanyConfirm = true"
              :disabled="!logoutCompanyId"
              class="px-4 py-2 rounded-xl text-sm font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border border-amber-500/30 transition disabled:opacity-30"
            >
              Logout All
            </button>
          </div>
          <p v-if="companyMsg" class="text-xs text-emerald-400">{{ companyMsg }}</p>
        </div>
      </div>
    </template>

    <ConfirmDialog
      v-model="showCompanyConfirm"
      title="Force Logout Entire Company"
      :message="`This will immediately revoke all active sessions for every user in company #${logoutCompanyId}. Are you sure?`"
      confirm-label="Force Logout All"
      variant="danger"
      :loading="actionLoading"
      @confirm="doForceLogoutCompany"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSecurity } from '@/composables/superadmin/useSecurity'
import StatCard from '@/components/superadmin/shared/StatCard.vue'
import ConfirmDialog from '@/components/superadmin/shared/ConfirmDialog.vue'

const { stats, loading, fetchStats, forceLogout, forceLogoutCompany } = useSecurity()

const logoutUserId = ref<number | undefined>()
const logoutCompanyId = ref<number | undefined>()
const showCompanyConfirm = ref(false)
const actionLoading = ref(false)
const userMsg = ref('')
const companyMsg = ref('')

async function onForceLogoutUser() {
  if (!logoutUserId.value) return
  actionLoading.value = true
  userMsg.value = ''
  userMsg.value = await forceLogout(logoutUserId.value)
  actionLoading.value = false
  logoutUserId.value = undefined
}

async function doForceLogoutCompany() {
  if (!logoutCompanyId.value) return
  actionLoading.value = true
  companyMsg.value = ''
  companyMsg.value = await forceLogoutCompany(logoutCompanyId.value)
  actionLoading.value = false
  showCompanyConfirm.value = false
  logoutCompanyId.value = undefined
}

onMounted(fetchStats)
</script>
