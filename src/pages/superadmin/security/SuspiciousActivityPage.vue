<template>
  <div class="p-6 space-y-6">
    <div>
      <h1 class="text-2xl font-bold">Suspicious Activity</h1>
      <p class="text-sm opacity-40 mt-0.5">
        IPs and events flagged by the system in the last 24 hours
      </p>
    </div>

    <div v-if="loading" class="flex items-center justify-center py-20">
      <div
        class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
      ></div>
    </div>

    <template v-else-if="suspiciousActivity">
      <!-- Summary pills -->
      <div class="flex items-center gap-3 flex-wrap">
        <div class="glass-card rounded-xl px-4 py-2.5 flex items-center gap-2 text-sm">
          <div class="w-2 h-2 rounded-full bg-red-400"></div>
          <span class="font-bold text-red-400">{{
            suspiciousActivity.summary.suspicious_ips_count
          }}</span>
          <span class="opacity-50">suspicious IPs</span>
        </div>
        <div class="glass-card rounded-xl px-4 py-2.5 flex items-center gap-2 text-sm">
          <div class="w-2 h-2 rounded-full bg-amber-400"></div>
          <span class="font-bold text-amber-400">{{
            suspiciousActivity.summary.suspicious_logs_count
          }}</span>
          <span class="opacity-50">flagged events</span>
        </div>
        <div class="text-xs opacity-30">{{ suspiciousActivity.summary.period }}</div>
      </div>

      <!-- Suspicious IPs -->
      <div class="glass-card rounded-2xl overflow-hidden">
        <div class="px-5 py-4 border-b border-white/10 flex items-center gap-2">
          <div class="w-2 h-2 rounded-full bg-red-400 animate-pulse"></div>
          <h3 class="font-semibold">IPs with 5+ Failed Attempts (Last 24h)</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-white/10">
                <th
                  class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
                >
                  IP Address
                </th>
                <th
                  class="text-right px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
                >
                  Failed Attempts
                </th>
                <th
                  class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
                >
                  Last Attempt
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/[0.06]">
              <tr v-if="!suspiciousActivity.suspicious_ips.length">
                <td colspan="3" class="px-4 py-8 text-center opacity-40 text-sm">
                  No suspicious IPs detected.
                </td>
              </tr>
              <tr
                v-else
                v-for="ip in suspiciousActivity.suspicious_ips"
                :key="ip.ip_address"
                class="hover:bg-red-500/[0.04] transition"
              >
                <td class="px-4 py-3 font-mono font-medium text-red-300">{{ ip.ip_address }}</td>
                <td class="px-4 py-3 text-right font-bold text-red-400">{{ ip.failure_count }}</td>
                <td class="px-4 py-3 text-xs opacity-50">{{ formatDateTime(ip.last_attempt) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Flagged Events -->
      <div class="glass-card rounded-2xl overflow-hidden">
        <div class="px-5 py-4 border-b border-white/10">
          <h3 class="font-semibold">Flagged Login Events</h3>
        </div>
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
                  IP
                </th>
                <th
                  class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
                >
                  Status
                </th>
                <th
                  class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
                >
                  Time
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/[0.06]">
              <tr v-if="!suspiciousActivity.suspicious_logs.length">
                <td colspan="5" class="px-4 py-8 text-center opacity-40 text-sm">
                  No flagged events.
                </td>
              </tr>
              <tr
                v-else
                v-for="log in suspiciousActivity.suspicious_logs"
                :key="log.id"
                class="bg-red-500/[0.03] hover:bg-red-500/[0.07] transition"
              >
                <td class="px-4 py-3">
                  <p class="font-medium">{{ log.user?.name ?? log.email }}</p>
                  <p class="text-xs opacity-40">{{ log.email }}</p>
                </td>
                <td class="px-4 py-3 text-xs opacity-60">{{ log.company?.name ?? '—' }}</td>
                <td class="px-4 py-3 font-mono text-xs text-red-300">
                  {{ log.ip_address ?? '—' }}
                </td>
                <td class="px-4 py-3"><SuperAdminBadge :value="log.status" /></td>
                <td class="px-4 py-3 text-xs opacity-40">{{ formatDateTime(log.logged_at) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useSecurity } from '@/composables/superadmin/useSecurity'
import SuperAdminBadge from '@/components/superadmin/shared/SuperAdminBadge.vue'

const { suspiciousActivity, loading, fetchSuspiciousActivity } = useSecurity()

function formatDateTime(d: string) {
  return new Date(d).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

onMounted(fetchSuspiciousActivity)
</script>
