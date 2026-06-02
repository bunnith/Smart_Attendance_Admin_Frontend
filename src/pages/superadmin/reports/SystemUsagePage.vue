<template>
  <div class="p-6 space-y-6">
    <div>
      <h1 class="text-2xl font-bold">System Usage</h1>
      <p class="text-sm opacity-40 mt-0.5">Platform data accumulation and activity overview</p>
    </div>

    <div v-if="loading" class="flex items-center justify-center py-20">
      <div
        class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
      ></div>
    </div>

    <template v-else-if="systemUsage">
      <!-- Database totals -->
      <div>
        <h2 class="text-xs font-bold uppercase tracking-widest opacity-40 mb-3">
          Database Records
        </h2>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Attendance Records"
            :value="systemUsage.database_records.total_attendance"
            icon-path="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            icon-bg="bg-violet-500/20"
            icon-color="text-violet-400"
          />
          <StatCard
            label="Leave Requests"
            :value="systemUsage.database_records.total_leave"
            icon-path="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
            icon-bg="bg-blue-500/20"
            icon-color="text-blue-400"
          />
          <StatCard
            label="Overtime Records"
            :value="systemUsage.database_records.total_overtime"
            icon-path="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            icon-bg="bg-amber-500/20"
            icon-color="text-amber-400"
          />
          <StatCard
            label="Audit Log Entries"
            :value="systemUsage.database_records.total_audit_logs"
            icon-path="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z"
            icon-bg="bg-rose-500/20"
            icon-color="text-rose-400"
          />
        </div>
      </div>

      <!-- Today activity -->
      <div>
        <h2 class="text-xs font-bold uppercase tracking-widest opacity-40 mb-3">
          Today's Activity
        </h2>
        <div class="grid grid-cols-3 gap-4">
          <StatCard
            label="Audit Logs Today"
            :value="systemUsage.recent_activity.audit_logs_today"
            icon-path="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            icon-bg="bg-cyan-500/20"
            icon-color="text-cyan-400"
          />
          <StatCard
            label="Logins Today"
            :value="systemUsage.recent_activity.logins_today"
            icon-path="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
            icon-bg="bg-emerald-500/20"
            icon-color="text-emerald-400"
          />
          <StatCard
            label="Attendance Today"
            :value="systemUsage.recent_activity.attendance_today"
            icon-path="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            icon-bg="bg-violet-500/20"
            icon-color="text-violet-400"
          />
        </div>
      </div>

      <!-- Top 10 companies today -->
      <div class="glass-card rounded-2xl overflow-hidden">
        <div class="px-5 py-4 border-b border-white/10">
          <h3 class="font-semibold">Top 10 Active Companies Today</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-white/10">
                <th
                  class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
                >
                  #
                </th>
                <th
                  class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
                >
                  Company
                </th>
                <th
                  class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
                >
                  Plan
                </th>
                <th
                  class="text-right px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
                >
                  Check-ins
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/[0.06]">
              <tr v-if="!systemUsage.top_active_companies.length">
                <td colspan="4" class="px-4 py-8 text-center opacity-40 text-sm">
                  No check-ins today.
                </td>
              </tr>
              <tr
                v-else
                v-for="(co, i) in systemUsage.top_active_companies"
                :key="co.id"
                class="hover:bg-white/[0.03] transition"
              >
                <td class="px-4 py-3 opacity-30 font-mono text-xs">{{ i + 1 }}</td>
                <td class="px-4 py-3 font-medium">{{ co.name }}</td>
                <td class="px-4 py-3"><SuperAdminBadge :value="co.plan" /></td>
                <td class="px-4 py-3 text-right font-bold text-violet-400">
                  {{ co.attendance_records_count }}
                </td>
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
import { useReports } from '@/composables/superadmin/useReports'
import StatCard from '@/components/superadmin/shared/StatCard.vue'
import SuperAdminBadge from '@/components/superadmin/shared/SuperAdminBadge.vue'

const { systemUsage, loading, fetchSystemUsage } = useReports()
onMounted(fetchSystemUsage)
</script>
