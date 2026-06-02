<template>
  <div class="p-6 space-y-5">
    <div>
      <h1 class="text-2xl font-bold">Impersonation Logs</h1>
      <p class="text-sm opacity-40 mt-0.5">Permanent record of all impersonation sessions</p>
    </div>

    <div class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10">
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Impersonator
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Target Admin
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Company
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Reason
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Started
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Ended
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
            <tr v-else-if="!impersonationLogs.length">
              <td colspan="7" class="px-4 py-10 text-center opacity-40 text-sm">
                No impersonation sessions recorded.
              </td>
            </tr>
            <tr
              v-else
              v-for="log in impersonationLogs"
              :key="log.id"
              class="hover:bg-white/[0.03] transition"
              :class="!log.ended_at ? 'bg-violet-500/[0.04]' : ''"
            >
              <td class="px-4 py-3">
                <p class="font-medium">{{ log.impersonator?.name ?? '—' }}</p>
                <p class="text-xs opacity-40">{{ log.impersonator?.email }}</p>
              </td>
              <td class="px-4 py-3">
                <p class="font-medium">{{ log.impersonated?.name ?? '—' }}</p>
                <p class="text-xs opacity-40">{{ log.impersonated?.email }}</p>
              </td>
              <td class="px-4 py-3 text-xs opacity-60">{{ log.company?.name ?? '—' }}</td>
              <td class="px-4 py-3 max-w-[200px]">
                <p class="text-xs opacity-60 truncate" :title="log.reason ?? ''">
                  {{ log.reason ?? '—' }}
                </p>
              </td>
              <td class="px-4 py-3 text-xs opacity-40">{{ formatDateTime(log.started_at) }}</td>
              <td class="px-4 py-3 text-xs">
                <span v-if="log.ended_at" class="opacity-40">{{
                  formatDateTime(log.ended_at)
                }}</span>
                <span v-else class="flex items-center gap-1 text-violet-400 font-semibold">
                  <div class="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse"></div>
                  Active
                </span>
              </td>
              <td class="px-4 py-3">
                <button
                  v-if="!log.ended_at"
                  @click="onEnd(log)"
                  class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition"
                >
                  End Session
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="px-4 pb-4">
        <SuperAdminPagination
          :current-page="currentPage"
          :last-page="totalPages"
          :total="impersonationLogs.length"
          @change="changePage"
        />
      </div>
    </div>

    <ConfirmDialog
      v-model="showConfirm"
      title="End Impersonation Session"
      :message="`End the active impersonation session for ${targetLog?.impersonated?.name}?`"
      confirm-label="End Session"
      variant="warning"
      @confirm="doEnd"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSupport } from '@/composables/superadmin/useSupport'
import SuperAdminPagination from '@/components/superadmin/shared/SuperAdminPagination.vue'
import ConfirmDialog from '@/components/superadmin/shared/ConfirmDialog.vue'
import type { ImpersonationLog } from '@/api/superadmin/support.api'

const { impersonationLogs, loading, totalPages, fetchImpersonationLogs, endImpersonation } =
  useSupport()

const currentPage = ref(1)
const showConfirm = ref(false)
const targetLog = ref<ImpersonationLog | null>(null)

function onEnd(log: ImpersonationLog) {
  targetLog.value = log
  showConfirm.value = true
}

async function doEnd() {
  if (!targetLog.value) return
  await endImpersonation(targetLog.value.impersonated_id)
  showConfirm.value = false
}

function changePage(p: number) {
  currentPage.value = p
  fetchImpersonationLogs(p)
}

function formatDateTime(d: string) {
  return new Date(d).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

onMounted(() => fetchImpersonationLogs(1))
</script>
