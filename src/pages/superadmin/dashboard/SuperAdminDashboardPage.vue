<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between flex-wrap gap-3">
      <div>
        <h1 class="text-2xl font-bold">Platform Dashboard</h1>
        <p class="text-sm opacity-40 mt-0.5">SaaS command center — real-time overview</p>
      </div>
      <div class="flex items-center gap-2">
        <span v-if="lastUpdated" class="text-xs opacity-30">Updated {{ lastUpdated }}</span>
        <button
          @click="refreshAll"
          :disabled="loading"
          class="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition disabled:opacity-40"
        >
          <svg
            class="w-4 h-4"
            :class="loading ? 'animate-spin' : ''"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
            />
          </svg>
          Refresh
        </button>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading && !stats" class="flex items-center justify-center py-20">
      <div class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"></div>
    </div>

    <template v-else-if="stats">
      <!-- Alert Cards Row -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3" v-if="hasAlerts">
        <div
          v-if="stats.business?.pending_registrations"
          @click="$router.push('/superadmin/registrations')"
          class="glass-card rounded-2xl p-4 cursor-pointer hover:bg-white/[0.06] transition border-l-4 border-l-amber-400"
        >
          <p class="text-xs opacity-40">Pending Registrations</p>
          <p class="text-2xl font-bold text-amber-400 mt-1">{{ stats.business.pending_registrations }}</p>
          <p class="text-xs opacity-30 mt-1">Needs review →</p>
        </div>
        <div
          v-if="stats.business?.expiring_soon"
          class="glass-card rounded-2xl p-4 border-l-4 border-l-orange-400"
        >
          <p class="text-xs opacity-40">Expiring Soon</p>
          <p class="text-2xl font-bold text-orange-400 mt-1">{{ stats.business.expiring_soon }}</p>
          <p class="text-xs opacity-30 mt-1">Within 7 days</p>
        </div>
        <div
          v-if="stats.business?.overdue_invoices"
          @click="$router.push('/superadmin/subscriptions')"
          class="glass-card rounded-2xl p-4 cursor-pointer hover:bg-white/[0.06] transition border-l-4 border-l-red-400"
        >
          <p class="text-xs opacity-40">Overdue Invoices</p>
          <p class="text-2xl font-bold text-red-400 mt-1">{{ stats.business.overdue_invoices }}</p>
          <p class="text-xs opacity-30 mt-1">Action needed →</p>
        </div>
      </div>

      <!-- Main Stats Row -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard
          label="Total Companies"
          :value="stats.companies?.total ?? 0"
          icon-path="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
          icon-bg="bg-violet-500/20"
          icon-color="text-violet-400"
        />
        <StatCard
          label="Active"
          :value="stats.companies?.active ?? 0"
          icon-path="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          icon-bg="bg-emerald-500/20"
          icon-color="text-emerald-400"
        />
        <StatCard
          label="Trial"
          :value="stats.companies?.trial ?? 0"
          icon-path="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          icon-bg="bg-blue-500/20"
          icon-color="text-blue-400"
        />
        <StatCard
          label="Total Employees"
          :value="stats.employees?.total ?? 0"
          icon-path="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
          icon-bg="bg-cyan-500/20"
          icon-color="text-cyan-400"
        />
        <StatCard
          label="Check-ins Today"
          :value="stats.today?.checkins ?? 0"
          icon-path="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
          icon-bg="bg-teal-500/20"
          icon-color="text-teal-400"
        />
        <StatCard
          label="MRR"
          :value="'$' + (stats.business?.revenue?.mrr ?? 0)"
          icon-path="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          icon-bg="bg-green-500/20"
          icon-color="text-green-400"
        />
      </div>

      <!-- Charts Row -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Growth Trend (CSS Bar Chart — 2/3 width) -->
        <div class="lg:col-span-2 glass-card rounded-2xl p-5">
          <h3 class="font-semibold mb-4">Platform Growth — 12 Months</h3>
          <div v-if="growthData.length" class="space-y-4">
            <!-- Legend -->
            <div class="flex items-center gap-4 text-xs">
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-violet-400"></span> Companies</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> Employees</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> Attendance</span>
            </div>
            <!-- Bars -->
            <div class="flex items-end gap-1 h-48">
              <div
                v-for="(g, i) in growthData"
                :key="i"
                class="flex-1 flex flex-col items-center gap-0.5 group relative"
              >
                <!-- Tooltip -->
                <div class="absolute -top-16 left-1/2 -translate-x-1/2 glass-card rounded-lg px-2.5 py-1.5 text-[10px] opacity-0 group-hover:opacity-100 transition pointer-events-none z-10 whitespace-nowrap shadow-xl border border-white/10">
                  <p class="font-semibold mb-0.5">{{ g.month }}</p>
                  <p><span class="text-violet-400">●</span> {{ g.companies }}</p>
                  <p><span class="text-cyan-400">●</span> {{ g.employees }}</p>
                  <p><span class="text-emerald-400">●</span> {{ g.attendance }}</p>
                </div>
                <!-- Stacked bars -->
                <div class="w-full flex flex-col justify-end h-full gap-px">
                  <div
                    class="w-full rounded-t bg-emerald-400/60 transition-all duration-500"
                    :style="{ height: barHeight(g.attendance, growthMax) }"
                  ></div>
                  <div
                    class="w-full bg-cyan-400/60 transition-all duration-500"
                    :style="{ height: barHeight(g.employees, growthMax) }"
                  ></div>
                  <div
                    class="w-full rounded-b bg-violet-400/60 transition-all duration-500"
                    :style="{ height: barHeight(g.companies, growthMax) }"
                  ></div>
                </div>
                <!-- Label -->
                <span class="text-[9px] opacity-30 mt-1 truncate w-full text-center">{{ g.month.split(' ')[0] }}</span>
              </div>
            </div>
          </div>
          <div v-else class="flex items-center justify-center h-48 opacity-20 text-sm">No growth data</div>
        </div>

        <!-- Plan Distribution (1/3 width) -->
        <div class="glass-card rounded-2xl p-5">
          <h3 class="font-semibold mb-4">Plan Distribution</h3>
          <!-- Donut-like visual with CSS -->
          <div v-if="stats.by_plan" class="flex flex-col items-center gap-5">
            <div class="relative w-40 h-40">
              <svg viewBox="0 0 36 36" class="w-full h-full -rotate-90">
                <circle
                  v-for="(seg, i) in planSegments"
                  :key="i"
                  cx="18" cy="18" r="14"
                  fill="none"
                  :stroke="seg.color"
                  stroke-width="5"
                  :stroke-dasharray="seg.dashArray"
                  :stroke-dashoffset="seg.dashOffset"
                  class="transition-all duration-700"
                />
                <circle cx="18" cy="18" r="11" fill="rgba(0,0,0,0.3)" />
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <span class="text-2xl font-bold">{{ planTotal }}</span>
                <span class="text-[10px] opacity-40">Total</span>
              </div>
            </div>
            <div class="space-y-2 w-full">
              <div v-for="(count, plan) in stats.by_plan" :key="plan" class="flex items-center justify-between text-sm">
                <span class="flex items-center gap-2">
                  <span
                    class="w-2.5 h-2.5 rounded-full"
                    :class="{
                      'bg-emerald-400': plan === 'free',
                      'bg-violet-400': plan === 'pro',
                      'bg-amber-400': plan === 'enterprise',
                    }"
                  ></span>
                  <span class="capitalize opacity-60">{{ plan }}</span>
                </span>
                <span class="font-medium">{{ count }}</span>
              </div>
            </div>
          </div>
          <div v-else class="flex items-center justify-center h-48 opacity-20 text-sm">No data</div>
        </div>
      </div>

      <!-- Quick Actions + Recent Activity -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Quick Actions -->
        <div class="glass-card rounded-2xl p-5">
          <h3 class="font-semibold mb-4">Quick Actions</h3>
          <div class="space-y-2">
            <button
              @click="$router.push('/superadmin/companies')"
              class="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 transition text-left"
            >
              <div class="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center shrink-0">
                <svg class="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
              <div>
                <p class="text-sm font-medium">Create Company</p>
                <p class="text-xs opacity-30">Onboard a new tenant</p>
              </div>
            </button>
            <button
              @click="$router.push('/superadmin/registrations')"
              class="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 transition text-left"
            >
              <div class="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center shrink-0">
                <svg class="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
              </div>
              <div>
                <p class="text-sm font-medium">Review Registrations</p>
                <p class="text-xs opacity-30">
                  {{ stats.business?.pending_registrations ? `${stats.business.pending_registrations} pending` : 'None pending' }}
                </p>
              </div>
            </button>
            <button
              @click="$router.push('/superadmin/subscriptions')"
              class="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 transition text-left"
            >
              <div class="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center shrink-0">
                <svg class="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                </svg>
              </div>
              <div>
                <p class="text-sm font-medium">Manage Subscriptions</p>
                <p class="text-xs opacity-30">Billing & invoices</p>
              </div>
            </button>
            <button
              @click="$router.push('/superadmin/security')"
              class="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 transition text-left"
            >
              <div class="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center shrink-0">
                <svg class="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                </svg>
              </div>
              <div>
                <p class="text-sm font-medium">Security Center</p>
                <p class="text-xs opacity-30">Login logs & threats</p>
              </div>
            </button>
          </div>
        </div>

        <!-- Recent Activity (2/3 width) -->
        <div class="lg:col-span-2 glass-card rounded-2xl p-5">
          <h3 class="font-semibold mb-4">Recent Activity</h3>
          <div v-if="!stats.recent_activity?.length" class="text-sm opacity-30 py-8 text-center">
            No recent activity
          </div>
          <div v-else class="space-y-1">
            <div
              v-for="activity in stats.recent_activity"
              :key="activity.id"
              class="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.03] transition"
            >
              <div class="w-2 h-2 rounded-full mt-1.5 shrink-0" :class="getActivityColor(activity.action)"></div>
              <div class="flex-1 min-w-0">
                <p class="text-sm">
                  <span class="font-medium">{{ activity.user_name }}</span>
                  <span class="opacity-50"> {{ formatAction(activity.action) }} </span>
                  <span class="opacity-40">@ {{ activity.company_name }}</span>
                </p>
              </div>
              <span class="text-xs opacity-30 shrink-0 whitespace-nowrap">{{ activity.created_at }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Revenue Summary -->
      <div v-if="stats.business?.revenue" class="glass-card rounded-2xl p-5">
        <h3 class="font-semibold mb-4">Revenue Summary</h3>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="p-4 rounded-xl bg-white/[0.03] border border-white/10">
            <p class="text-xs opacity-40">Monthly Revenue</p>
            <p class="text-xl font-bold text-green-400 mt-1">${{ stats.business.revenue.monthly }}</p>
          </div>
          <div class="p-4 rounded-xl bg-white/[0.03] border border-white/10">
            <p class="text-xs opacity-40">MRR</p>
            <p class="text-xl font-bold text-emerald-400 mt-1">${{ stats.business.revenue.mrr }}</p>
          </div>
          <div class="p-4 rounded-xl bg-white/[0.03] border border-white/10">
            <p class="text-xs opacity-40">Total Revenue</p>
            <p class="text-xl font-bold text-violet-400 mt-1">${{ stats.business.revenue.total }}</p>
          </div>
          <div class="p-4 rounded-xl bg-white/[0.03] border border-white/10">
            <p class="text-xs opacity-40">Subscription Status</p>
            <div class="flex flex-wrap gap-1 mt-2">
              <span
                v-for="(count, status) in stats.business.subscriptions"
                :key="status"
                class="text-[10px] px-2 py-0.5 rounded-full border"
                :class="{
                  'bg-emerald-500/15 text-emerald-300 border-emerald-500/30': status === 'active',
                  'bg-blue-500/15 text-blue-300 border-blue-500/30': status === 'trialing',
                  'bg-red-500/15 text-red-300 border-red-500/30': status === 'expired' || status === 'cancelled',
                  'bg-amber-500/15 text-amber-300 border-amber-500/30': status === 'past_due',
                }"
              >
                {{ status }}: {{ count }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { companiesAPI } from '@/api/superadmin/companies.api'
import StatCard from '@/components/superadmin/shared/StatCard.vue'

const stats = ref<Record<string, any> | null>(null)
const loading = ref(false)
const lastUpdated = ref('')
let pollTimer: ReturnType<typeof setInterval> | null = null

const hasAlerts = computed(() => {
  if (!stats.value?.business) return false
  const b = stats.value.business
  return (b.pending_registrations ?? 0) > 0 || (b.expiring_soon ?? 0) > 0 || (b.overdue_invoices ?? 0) > 0
})

// ── Growth Chart Data ──────────────────────────────────────────────
const growthData = computed(() => {
  if (!stats.value?.growth) return []
  return stats.value.growth as Array<{ month: string; companies: number; employees: number; attendance: number }>
})

const growthMax = computed(() => {
  if (!growthData.value.length) return 1
  let max = 0
  for (const g of growthData.value) {
    max = Math.max(max, g.companies, g.employees, g.attendance)
  }
  return max || 1
})

function barHeight(value: number, max: number): string {
  if (!value || !max) return '2px'
  return Math.max(2, (value / max) * 100) + '%'
}

// ── Plan Donut ─────────────────────────────────────────────────────
const planTotal = computed(() => {
  if (!stats.value?.by_plan) return 0
  return Object.values(stats.value.by_plan as Record<string, number>).reduce((a: number, b: number) => a + b, 0)
})

const planSegments = computed(() => {
  if (!stats.value?.by_plan || planTotal.value === 0) return []
  const circumference = 2 * Math.PI * 14 // r=14
  const plans = stats.value.by_plan as Record<string, number>
  const colorMap: Record<string, string> = { free: '#10b981', pro: '#8b5cf6', enterprise: '#f59e0b' }
  const segments: Array<{ color: string; dashArray: string; dashOffset: number }> = []
  let offset = 0

  for (const [plan, count] of Object.entries(plans)) {
    const pct = (count as number) / planTotal.value
    const length = pct * circumference
    segments.push({
      color: colorMap[plan] || '#666',
      dashArray: `${length} ${circumference - length}`,
      dashOffset: -offset,
    })
    offset += length
  }
  return segments
})

// ── Helpers ────────────────────────────────────────────────────────
function getActivityColor(action: string): string {
  if (action.includes('create') || action.includes('approve')) return 'bg-emerald-400'
  if (action.includes('delete') || action.includes('suspend') || action.includes('reject')) return 'bg-red-400'
  if (action.includes('update') || action.includes('renew')) return 'bg-blue-400'
  if (action.includes('login') || action.includes('impersonat')) return 'bg-amber-400'
  return 'bg-white/30'
}

function formatAction(action: string): string {
  return action.replace(/[._]/g, ' ')
}

// ── Data Fetching ──────────────────────────────────────────────────
async function refreshAll() {
  loading.value = true
  try {
    const res = await companiesAPI.dashboard()
    stats.value = res.data as any
    lastUpdated.value = new Date().toLocaleTimeString()
  } catch (e) {
    console.error('Dashboard fetch failed:', e)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  refreshAll()
  pollTimer = setInterval(refreshAll, 60_000)
})

onBeforeUnmount(() => {
  if (pollTimer) clearInterval(pollTimer)
})
</script>
