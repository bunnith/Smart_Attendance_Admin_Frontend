<template>
  <div class="p-6 space-y-6">
    <!-- Back + Actions -->
    <div class="flex items-center justify-between flex-wrap gap-3">
      <button
        @click="router.push('/superadmin/admins')"
        class="flex items-center gap-2 text-sm opacity-50 hover:opacity-100 transition"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
          />
        </svg>
        Back to Admins
      </button>
      <div class="flex items-center gap-2" v-if="detail">
        <button
          @click="showEdit = true"
          class="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition"
        >
          Edit
        </button>
        <button
          @click="showReset = true"
          class="px-4 py-2 rounded-xl text-sm font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border border-amber-500/30 transition"
        >
          Reset Password
        </button>
        <button
          v-if="detail.admin.is_active"
          @click="showDisable = true"
          class="px-4 py-2 rounded-xl text-sm font-bold bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 transition"
        >
          Disable
        </button>
        <button
          v-else
          @click="doEnable"
          class="px-4 py-2 rounded-xl text-sm font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 transition"
        >
          Enable
        </button>
      </div>
    </div>

    <!-- Loading skeleton -->
    <div v-if="loading" class="glass-card rounded-2xl p-10 flex items-center justify-center">
      <div
        class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
      ></div>
    </div>

    <template v-else-if="detail">
      <!-- Profile Card -->
      <div class="glass-card rounded-2xl p-6 flex items-start gap-5">
        <div
          class="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/30 to-indigo-600/30 flex items-center justify-center text-xl font-bold text-purple-300 shrink-0"
        >
          {{ detail.admin.name.charAt(0).toUpperCase() }}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-3 flex-wrap">
            <h1 class="text-2xl font-bold">{{ detail.admin.name }}</h1>
            <SuperAdminBadge :value="detail.role" />
            <SuperAdminBadge
              :value="detail.admin.is_active ? 'enabled' : 'disabled'"
              :label="detail.admin.is_active ? 'Active' : 'Disabled'"
              dot
            />
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
            <div>
              <p class="text-xs opacity-40">Email</p>
              <p class="text-sm font-medium mt-0.5 truncate">{{ detail.admin.email }}</p>
            </div>
            <div>
              <p class="text-xs opacity-40">Company</p>
              <p class="text-sm font-medium mt-0.5">{{ detail.admin.company?.name ?? '—' }}</p>
            </div>
            <div>
              <p class="text-xs opacity-40">Member Since</p>
              <p class="text-sm font-medium mt-0.5">{{ formatDate(detail.admin.created_at) }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Login History + Activity -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Last 10 Logins -->
        <div class="glass-card rounded-2xl p-5">
          <h3 class="font-semibold mb-4 flex items-center gap-2">
            <svg
              class="w-4 h-4 opacity-50"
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
            Last 10 Login Attempts
          </h3>
          <div class="space-y-2">
            <div v-if="!detail.login_history.length" class="text-sm opacity-30 py-4 text-center">
              No login history.
            </div>
            <div
              v-for="(log, i) in detail.login_history"
              :key="i"
              class="flex items-center gap-3 py-2 border-b border-white/[0.06] last:border-0"
            >
              <SuperAdminBadge :value="log.status" />
              <div class="flex-1 min-w-0">
                <p class="text-xs opacity-50 truncate">
                  {{ log.ip_address ?? '—' }} · {{ log.os ?? '—' }}
                </p>
                <p v-if="log.failure_reason" class="text-xs text-red-400 mt-0.5 truncate">
                  {{ log.failure_reason }}
                </p>
              </div>
              <p class="text-xs opacity-30 shrink-0">{{ formatDateTime(log.logged_at) }}</p>
            </div>
          </div>
        </div>

        <!-- Last 20 Actions -->
        <div class="glass-card rounded-2xl p-5">
          <h3 class="font-semibold mb-4 flex items-center gap-2">
            <svg
              class="w-4 h-4 opacity-50"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            Last 20 Actions
          </h3>
          <div class="space-y-2">
            <div v-if="!detail.recent_activity.length" class="text-sm opacity-30 py-4 text-center">
              No activity yet.
            </div>
            <div
              v-for="(act, i) in detail.recent_activity"
              :key="i"
              class="flex items-center gap-3 py-2 border-b border-white/[0.06] last:border-0"
            >
              <span
                class="text-xs font-mono px-2 py-0.5 rounded-lg border shrink-0"
                :class="actionPillClass(act.action)"
              >
                {{ act.action }}
              </span>
              <p class="text-xs opacity-30 shrink-0 ml-auto">
                {{ formatDateTime(act.created_at) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Modals -->
    <AdminFormModal v-model="showEdit" :edit-data="detail?.admin" @saved="refresh" />
    <ResetPasswordModal v-model="showReset" :admin="detail?.admin" @done="refresh" />
    <ConfirmDialog
      v-model="showDisable"
      title="Disable Admin Account"
      :message="`Disable ${detail?.admin.name}? They will be force-logged out from all devices.`"
      confirm-label="Disable"
      variant="danger"
      @confirm="doDisable"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAdminDetail } from '@/composables/superadmin/useAdminDetail'
import { adminsAPI } from '@/api/superadmin/admins.api'
import SuperAdminBadge from '@/components/superadmin/shared/SuperAdminBadge.vue'
import AdminFormModal from '@/components/superadmin/admin/AdminFormModal.vue'
import ResetPasswordModal from '@/components/superadmin/admin/ResetPasswordModal.vue'
import ConfirmDialog from '@/components/superadmin/shared/ConfirmDialog.vue'
import { getActionColor } from '@/api/superadmin/auditlogs.api'

const route = useRoute()
const router = useRouter()
const id = Number(route.params.id)
const { detail, loading, fetchAdmin } = useAdminDetail()

const showEdit = ref(false)
const showReset = ref(false)
const showDisable = ref(false)

function refresh() {
  fetchAdmin(id)
}

async function doDisable() {
  if (!detail.value) return
  await adminsAPI.disable(detail.value.admin.id)
  showDisable.value = false
  refresh()
}

async function doEnable() {
  if (!detail.value) return
  await adminsAPI.enable(detail.value.admin.id)
  refresh()
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
function formatDateTime(d: string) {
  return new Date(d).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function actionPillClass(action: string) {
  const color = getActionColor(action)
  const map: Record<string, string> = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    red: 'bg-red-500/10 text-red-400 border-red-500/20',
    orange: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    green: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    gray: 'bg-white/5 text-white/40 border-white/10',
  }
  return map[color] ?? map.gray
}

onMounted(() => fetchAdmin(id))
</script>
