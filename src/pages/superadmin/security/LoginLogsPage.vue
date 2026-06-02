<template>
  <div class="p-6 space-y-5">
    <div>
      <h1 class="text-2xl font-bold">Login Logs</h1>
      <p class="text-sm opacity-40 mt-0.5">All login attempts across every company</p>
    </div>

    <!-- Filters -->
    <div class="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-3">
      <input
        v-model="filters.ip_address"
        @input="debouncedFetch"
        type="text"
        placeholder="Filter by IP…"
        class="flex-1 min-w-[140px] bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition placeholder:opacity-30"
      />
      <select
        v-model="filters.status"
        @change="onFilter"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      >
        <option :value="undefined">All Status</option>
        <option value="success">Success</option>
        <option value="failed">Failed</option>
        <option value="locked">Locked</option>
      </select>
      <input
        v-model="filters.start_date"
        @change="onFilter"
        type="date"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      />
      <input
        v-model="filters.end_date"
        @change="onFilter"
        type="date"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      />
      <label class="flex items-center gap-2 cursor-pointer select-none text-sm">
        <div
          @click="toggleSuspicious"
          class="w-9 h-5 rounded-full transition-colors flex items-center px-0.5"
          :class="filters.suspicious ? 'bg-red-500/40' : 'bg-white/10'"
        >
          <div
            class="w-4 h-4 rounded-full bg-white shadow transition-transform"
            :class="filters.suspicious ? 'translate-x-4' : 'translate-x-0'"
          ></div>
        </div>
        <span :class="filters.suspicious ? 'text-red-400' : 'opacity-50'">Suspicious only</span>
      </label>
    </div>

    <!-- Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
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
                Company
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Status
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                IP
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Device / OS
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Time
              </th>
              <th class="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            <tr v-if="loading">
              <td colspan="7" class="px-4 py-10 text-center opacity-40 text-sm">
                <div class="flex items-center justify-center gap-2">
                  <div
                    class="w-4 h-4 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
                  ></div>
                  Loading…
                </div>
              </td>
            </tr>
            <tr v-else-if="!loginLogs.length">
              <td colspan="7" class="px-4 py-10 text-center opacity-40 text-sm">
                No login logs found.
              </td>
            </tr>
            <tr
              v-else
              v-for="log in loginLogs"
              :key="log.id"
              class="transition"
              :class="
                log.is_suspicious
                  ? 'bg-red-500/[0.05] hover:bg-red-500/10'
                  : 'hover:bg-white/[0.03]'
              "
            >
              <td class="px-4 py-3">
                <p class="font-medium">{{ log.user?.name ?? log.email }}</p>
                <p class="text-xs opacity-40">{{ log.user ? log.email : '—' }}</p>
              </td>
              <td class="px-4 py-3 text-xs opacity-60">{{ log.company?.name ?? '—' }}</td>
              <td class="px-4 py-3">
                <div class="flex items-center gap-1.5">
                  <SuperAdminBadge :value="log.status" />
                  <span
                    v-if="log.is_suspicious"
                    class="text-[10px] font-bold bg-red-500/20 text-red-400 border border-red-500/20 px-1.5 py-0.5 rounded-full"
                    >⚠ Suspicious</span
                  >
                </div>
              </td>
              <td class="px-4 py-3 font-mono text-xs opacity-60">{{ log.ip_address ?? '—' }}</td>
              <td class="px-4 py-3 text-xs opacity-50">{{ log.os ?? '—' }}</td>
              <td class="px-4 py-3 text-xs opacity-40">{{ formatDateTime(log.logged_at) }}</td>
              <td class="px-4 py-3">
                <button
                  v-if="log.user_id"
                  @click="onForceLogout(log)"
                  class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition"
                >
                  Force Logout
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="px-4 pb-4">
        <SuperAdminPagination
          :current-page="filters.page!"
          :last-page="totalPages"
          :total="total"
          @change="setPage"
        />
      </div>
    </div>

    <!-- Force logout confirm -->
    <ConfirmDialog
      v-model="showConfirm"
      title="Force Logout User"
      :message="`Force logout ${targetLog?.user?.name ?? targetLog?.email}? All their active sessions will be terminated.`"
      confirm-label="Force Logout"
      variant="danger"
      :loading="actionLoading"
      @confirm="doForceLogout"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSecurity } from '@/composables/superadmin/useSecurity'
import SuperAdminBadge from '@/components/superadmin/shared/SuperAdminBadge.vue'
import SuperAdminPagination from '@/components/superadmin/shared/SuperAdminPagination.vue'
import ConfirmDialog from '@/components/superadmin/shared/ConfirmDialog.vue'
import type { LoginLog } from '@/api/superadmin/security.api'

const { loginLogs, loading, filters, totalPages, total, fetchLoginLogs, forceLogout, setPage } =
  useSecurity()

const showConfirm = ref(false)
const actionLoading = ref(false)
const targetLog = ref<LoginLog | null>(null)

let debTimer: ReturnType<typeof setTimeout>
function debouncedFetch() {
  clearTimeout(debTimer)
  debTimer = setTimeout(() => {
    filters.page = 1
    fetchLoginLogs()
  }, 350)
}
function onFilter() {
  filters.page = 1
  fetchLoginLogs()
}
function toggleSuspicious() {
  filters.suspicious = filters.suspicious ? undefined : true
  onFilter()
}

function onForceLogout(log: LoginLog) {
  targetLog.value = log
  showConfirm.value = true
}

async function doForceLogout() {
  if (!targetLog.value?.user_id) return
  actionLoading.value = true
  await forceLogout(targetLog.value.user_id)
  actionLoading.value = false
  showConfirm.value = false
}

function formatDateTime(d: string) {
  return new Date(d).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

onMounted(fetchLoginLogs)
</script>
