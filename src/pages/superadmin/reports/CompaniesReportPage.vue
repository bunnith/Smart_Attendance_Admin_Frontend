<template>
  <div class="p-6 space-y-5">
    <div>
      <h1 class="text-2xl font-bold">Companies Report</h1>
      <p class="text-sm opacity-40 mt-0.5">Per-company attendance performance</p>
    </div>

    <!-- Filters -->
    <div class="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-3">
      <input
        v-model="params.search"
        @input="debouncedFetch"
        type="text"
        placeholder="Search company…"
        class="flex-1 min-w-[160px] bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition placeholder:opacity-30"
      />
      <input
        v-model="params.start_date"
        @change="fetch"
        type="date"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      />
      <input
        v-model="params.end_date"
        @change="fetch"
        type="date"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      />
      <select
        v-model="params.status"
        @change="fetch"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      >
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="trial">Trial</option>
        <option value="suspended">Suspended</option>
        <option value="expired">Expired</option>
      </select>
      <select
        v-model="params.plan"
        @change="fetch"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      >
        <option value="">All Plans</option>
        <option value="free">Free</option>
        <option value="pro">Pro</option>
        <option value="enterprise">Enterprise</option>
      </select>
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
                Company
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Plan
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Status
              </th>
              <th
                class="text-right px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Employees
              </th>
              <th
                class="text-right px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Check-ins
              </th>
              <th class="px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40">
                Attendance Rate
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            <tr v-if="loading">
              <td colspan="6" class="px-4 py-10 text-center opacity-40 text-sm">
                <div class="flex items-center justify-center gap-2">
                  <div
                    class="w-4 h-4 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
                  ></div>
                  Loading…
                </div>
              </td>
            </tr>
            <tr v-else-if="!rows.length">
              <td colspan="6" class="px-4 py-10 text-center opacity-40 text-sm">No data found.</td>
            </tr>
            <tr v-else v-for="row in rows" :key="row.id" class="hover:bg-white/[0.03] transition">
              <td class="px-4 py-3 font-medium">{{ row.name }}</td>
              <td class="px-4 py-3"><SuperAdminBadge :value="row.plan" /></td>
              <td class="px-4 py-3"><SuperAdminBadge :value="row.status" dot /></td>
              <td class="px-4 py-3 text-right opacity-70">{{ row.total_employees }}</td>
              <td class="px-4 py-3 text-right opacity-70">{{ row.attendance_count }}</td>
              <td class="px-4 py-3 min-w-[160px]">
                <div class="flex items-center gap-2">
                  <div class="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      class="h-full rounded-full transition-all duration-500"
                      :class="rateBarColor(row.attendance_rate)"
                      :style="`width: ${row.attendance_rate}`"
                    ></div>
                  </div>
                  <span
                    class="text-xs font-semibold w-10 text-right"
                    :class="rateTextColor(row.attendance_rate)"
                  >
                    {{ row.attendance_rate }}
                  </span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="px-4 pb-4">
        <SuperAdminPagination
          :current-page="page"
          :last-page="lastPage"
          :total="total"
          @change="changePage"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { reportsAPI } from '@/api/superadmin/reports.api'
import SuperAdminBadge from '@/components/superadmin/shared/SuperAdminBadge.vue'
import SuperAdminPagination from '@/components/superadmin/shared/SuperAdminPagination.vue'

const rows = ref<any[]>([])
const loading = ref(false)
const page = ref(1)
const lastPage = ref(1)
const total = ref(0)

const params = reactive({ search: '', start_date: '', end_date: '', status: '', plan: '', page: 1 })

async function fetch() {
  loading.value = true
  try {
    const p: Record<string, unknown> = { page: params.page }
    if (params.search) p.search = params.search
    if (params.start_date) p.start_date = params.start_date
    if (params.end_date) p.end_date = params.end_date
    if (params.status) p.status = params.status
    if (params.plan) p.plan = params.plan
    const res = await reportsAPI.companies(p as any)
    const data = res.data as any
    rows.value = data.companies?.data ?? []
    lastPage.value = data.companies?.last_page ?? 1
    total.value = data.companies?.total ?? 0
    page.value = params.page
  } finally {
    loading.value = false
  }
}

let debTimer: ReturnType<typeof setTimeout>
function debouncedFetch() {
  clearTimeout(debTimer)
  debTimer = setTimeout(() => {
    params.page = 1
    fetch()
  }, 350)
}

function changePage(p: number) {
  params.page = p
  fetch()
}

function rateNum(rate: string) {
  return parseFloat(rate)
}
function rateBarColor(rate: string) {
  const n = rateNum(rate)
  if (n >= 80) return 'bg-emerald-400'
  if (n >= 60) return 'bg-amber-400'
  return 'bg-red-400'
}
function rateTextColor(rate: string) {
  const n = rateNum(rate)
  if (n >= 80) return 'text-emerald-400'
  if (n >= 60) return 'text-amber-400'
  return 'text-red-400'
}

onMounted(fetch)
</script>
