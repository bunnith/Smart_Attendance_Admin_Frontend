<template>
  <div class="space-y-4">
    <!-- Filter bar -->
    <div class="flex flex-wrap gap-2 items-center justify-between">
      <div class="flex flex-wrap gap-2 items-center">
        <select
          v-model="year"
          @change="load"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500/50 transition"
        >
          <option v-for="y in years" :key="y" :value="y">{{ y }}</option>
        </select>
        <select
          v-model="month"
          @change="load"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500/50 transition"
        >
          <option v-for="(m, i) in MONTHS" :key="i" :value="i + 1">{{ m }}</option>
        </select>
        <select
          v-model="status"
          @change="load"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500/50 transition"
        >
          <option value="">All Status</option>
          <option value="draft">Draft</option>
          <option value="approved">Approved</option>
          <option value="paid">Paid</option>
        </select>
      </div>

      <!-- Period info pill -->
      <div
        class="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/8 rounded-xl text-xs"
      >
        <svg
          class="w-3.5 h-3.5 text-white/40"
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
        <span class="text-white/40">Period:</span>
        <span class="text-white font-medium">{{ MONTHS[month - 1] }} {{ year }}</span>
        <span class="text-white/20">·</span>
        <span class="text-white/40">{{ totalCount }} records</span>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white/5 border border-white/8 rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/8">
              <th
                class="px-4 py-3 text-left text-[11px] font-semibold text-white/40 uppercase tracking-wide w-10"
              >
                #
              </th>
              <th
                class="px-4 py-3 text-left text-[11px] font-semibold text-white/40 uppercase tracking-wide"
              >
                Employee
              </th>
              <th
                class="px-4 py-3 text-center text-[11px] font-semibold text-white/40 uppercase tracking-wide"
              >
                Present
              </th>
              <th
                class="px-4 py-3 text-center text-[11px] font-semibold text-white/40 uppercase tracking-wide"
              >
                Absent
              </th>
              <th
                class="px-4 py-3 text-center text-[11px] font-semibold text-white/40 uppercase tracking-wide"
              >
                Leave
              </th>
              <th
                class="px-4 py-3 text-center text-[11px] font-semibold text-white/40 uppercase tracking-wide"
              >
                OT
              </th>
              <th
                class="px-4 py-3 text-right text-[11px] font-semibold text-white/40 uppercase tracking-wide"
              >
                Base
              </th>
              <th
                class="px-4 py-3 text-right text-[11px] font-semibold text-white/40 uppercase tracking-wide"
              >
                Allowances
              </th>
              <th
                class="px-4 py-3 text-right text-[11px] font-semibold text-white/40 uppercase tracking-wide"
              >
                Deductions
              </th>
              <th
                class="px-4 py-3 text-right text-[11px] font-semibold text-white/40 uppercase tracking-wide"
              >
                Net Salary
              </th>
              <th
                class="px-4 py-3 text-center text-[11px] font-semibold text-white/40 uppercase tracking-wide"
              >
                Status
              </th>
              <th
                class="px-4 py-3 text-center text-[11px] font-semibold text-white/40 uppercase tracking-wide"
              >
                Paid At
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="loading">
              <td colspan="12" class="py-16 text-center">
                <div class="flex flex-col items-center gap-2">
                  <div
                    class="w-5 h-5 border-2 border-purple-500/40 border-t-purple-500 rounded-full animate-spin"
                  ></div>
                  <span class="text-xs text-white/30">Loading history…</span>
                </div>
              </td>
            </tr>
            <tr
              v-for="(rec, i) in records"
              :key="rec.id"
              class="border-b border-white/5 hover:bg-white/4 transition"
            >
              <td class="px-4 py-3 text-xs text-white/30">{{ i + 1 }}</td>
              <td class="px-4 py-3">
                <EmployeeAvatar
                  :name="rec.user?.name"
                  :photo="rec.user?.profile_photo_path"
                  :sub="rec.user?.department?.name"
                  :show-info="true"
                />
              </td>
              <td class="px-4 py-3 text-center font-medium text-green-400">
                {{ rec.days_present }}
              </td>
              <td class="px-4 py-3 text-center font-medium text-red-400">{{ rec.days_absent }}</td>
              <td class="px-4 py-3 text-center font-medium text-yellow-400">
                {{ rec.days_on_leave }}
              </td>
              <td class="px-4 py-3 text-center text-blue-300">{{ rec.overtime_hours }}h</td>
              <td class="px-4 py-3 text-right text-white/70">{{ fmt(rec.base_salary) }}</td>
              <td class="px-4 py-3 text-right text-teal-400">{{ fmt(rec.allowances) }}</td>
              <td class="px-4 py-3 text-right text-red-400">
                {{ fmt(rec.absence_deduction + rec.late_deduction + rec.nssf_deduction) }}
              </td>
              <td class="px-4 py-3 text-right font-bold text-green-400">
                {{ fmt(rec.net_salary) }}
              </td>
              <td class="px-4 py-3 text-center"><PayrollStatusBadge :status="rec.status" /></td>
              <td class="px-4 py-3 text-center text-xs text-white/35">
                {{ fmtDate(rec.paid_at) }}
              </td>
            </tr>
            <tr v-if="!loading && !records.length">
              <td colspan="12" class="py-16 text-center">
                <div class="flex flex-col items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <svg
                      class="w-5 h-5 text-white/20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      />
                    </svg>
                  </div>
                  <p class="text-sm text-white/30">
                    No history for {{ MONTHS[month - 1] }} {{ year }}.
                  </p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Rollback -->
    <div v-if="records.length" class="flex items-center justify-between">
      <p class="text-xs text-white/30">
        Showing {{ records.length }} of {{ totalCount }} records for {{ MONTHS[month - 1] }}
        {{ year }}
      </p>
      <button
        @click="handleRollback"
        class="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 text-sm font-medium transition"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
          />
        </svg>
        Rollback This Period
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { payrollHistoryAPI } from '@/api/admin/payroll.api'
import { usePayrollFormatters } from '@/composables/usePayrollFormatters'
import { MONTHS } from '@/types/payroll.types'
import type { PayrollRecord } from '@/types/payroll.types'
import PayrollStatusBadge from './PayrollStatusBadge.vue'
import EmployeeAvatar from './Employeeavatar.vue'

const cur = ref('USD')
const { fmt, fmtDate } = usePayrollFormatters(cur)
const now = new Date()
const year = ref(now.getFullYear())
const month = ref(now.getMonth() + 1)
const status = ref('')
const years = Array.from({ length: 5 }, (_, i) => now.getFullYear() - i)
const records = ref<PayrollRecord[]>([])
const loading = ref(false)
const totalCount = ref(0)

async function load() {
  loading.value = true
  try {
    const res = await payrollHistoryAPI.getAll({
      year: year.value,
      month: month.value,
      status: status.value || undefined,
    })
    records.value = res.data.data
    totalCount.value = res.data.total
  } finally {
    loading.value = false
  }
}

async function handleRollback() {
  if (
    !confirm(
      `Rollback payroll for ${MONTHS[month.value - 1]} ${year.value}? This will revert all approved/paid records to draft.`,
    )
  )
    return
  await payrollHistoryAPI.rollback(year.value, month.value)
  await load()
}

onMounted(() => load())
</script>
