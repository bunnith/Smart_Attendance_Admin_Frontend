<template>
  <div class="space-y-0">
    <div class="flex items-center justify-between flex-wrap gap-3 mb-4">
      <div>
        <h1 class="text-xl font-bold">Payroll</h1>
        <p class="text-sm opacity-50">Monthly salary calculation and management</p>
      </div>

      <!-- Action buttons — only show on main payroll tab -->
      <div v-if="activeTab === 'payroll'" class="flex items-center gap-2 flex-wrap">
        <button
          @click="showSettings = true"
          class="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-sm font-medium hover:bg-white/15 transition"
        >
          ⚙️ Settings
        </button>
        <button
          @click="doExport"
          class="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-sm font-medium hover:bg-white/15 transition"
        >
          ⬇ Export CSV
        </button>
        <button
          v-if="payroll.hasDraft.value"
          @click="approveAll"
          :disabled="payroll.saving.value"
          class="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600/80 hover:bg-blue-600 disabled:opacity-50 text-sm font-medium transition"
        >
          ✓ Approve All
        </button>
        <button
          @click="doCalculate"
          :disabled="payroll.calculating.value"
          class="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-sm font-medium transition"
        >
          <svg
            v-if="payroll.calculating.value"
            class="w-4 h-4 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          {{ payroll.calculating.value ? 'Calculating…' : ' Calculate Payroll' }}
        </button>
      </div>
    </div>

    <div
      class="bg-white/5 border border-white/10 rounded-2xl px-2 py-1.5 flex items-center gap-1 flex-wrap mb-5"
    >
      <button
        v-for="tab in PAYROLL_TABS"
        :key="tab.key"
        @click="activeTab = tab.key"
        :class="[
          'flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition whitespace-nowrap',
          activeTab === tab.key
            ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/30'
            : 'text-white/60 hover:text-white hover:bg-white/10',
        ]"
      >
        <component :is="tabIcons[tab.key]" class="w-3.5 h-3.5" />
        {{ tab.label }}
      </button>
    </div>

    <!-- ══════════════════════════════════════════════════════════════
         TAB CONTENT
    ══════════════════════════════════════════════════════════════ -->

    <!-- ── New Payroll ─────────────────────────────────────────── -->
    <div v-if="activeTab === 'payroll'" class="space-y-4">
      <!-- 4-Step Progress Stepper (matching reference images 8-10) -->
      <div class="bg-white/5 border border-white/10 rounded-2xl px-6 py-4">
        <div class="flex items-center justify-between relative">
          <!-- connector line -->
          <div
            class="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-white/10 z-0 mx-12"
          ></div>
          <div
            v-for="(step, idx) in payrollSteps"
            :key="step.key"
            class="relative z-10 flex flex-col items-center gap-1.5"
          >
            <div
              :class="[
                'w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition',
                currentStep > idx
                  ? 'bg-green-500 border-green-500 text-white'
                  : currentStep === idx
                    ? 'bg-purple-600 border-purple-600 text-white'
                    : 'bg-white/5 border-white/20 text-white/40',
              ]"
            >
              <span v-if="currentStep > idx">✓</span>
              <span v-else>{{ idx + 1 }}</span>
            </div>
            <span
              :class="[
                'text-xs font-medium whitespace-nowrap',
                currentStep >= idx ? 'text-white' : 'opacity-30',
              ]"
            >
              {{ step.label }}
            </span>
          </div>
        </div>
      </div>

      <!-- Period meta info (matching reference images 8-9) -->
      <div
        v-if="payrollPeriodMeta"
        class="bg-white/5 border border-white/10 rounded-2xl px-5 py-3 flex flex-wrap items-start justify-between gap-4"
      >
        <div class="space-y-0.5">
          <p class="text-sm font-semibold">
            {{ payrollPeriodMeta.start }} to {{ payrollPeriodMeta.end }}
          </p>
          <p class="text-xs opacity-50">Working Days: {{ payrollPeriodMeta.working_days }}</p>
          <p class="text-xs">
            Total Net Salary:
            <span class="font-semibold text-green-400">{{
              fmt(payrollPeriodMeta.total_net_salary)
            }}</span>
          </p>
        </div>
        <div class="text-right text-xs opacity-40 space-y-0.5">
          <p>Generated By: {{ payrollPeriodMeta.generated_by }}</p>
          <p>Generated At: {{ payrollPeriodMeta.generated_at }}</p>
          <p v-if="payrollPeriodMeta.completed_by">
            Completed By: {{ payrollPeriodMeta.completed_by }}
          </p>
          <p v-if="payrollPeriodMeta.completed_at">
            Completed At: {{ payrollPeriodMeta.completed_at }}
          </p>
        </div>
      </div>

      <!-- Period + filter bar -->
      <div
        class="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-wrap items-center gap-3"
      >
        <select
          v-model="selectedYear"
          @change="loadPayroll"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
        >
          <option v-for="y in years" :key="y" :value="y">{{ y }}</option>
        </select>
        <select
          v-model="selectedMonth"
          @change="loadPayroll"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
        >
          <option v-for="(m, i) in MONTHS" :key="i" :value="i + 1">{{ m }}</option>
        </select>
        <input
          v-model="search"
          @input="loadPayroll"
          type="text"
          placeholder="Search employee…"
          class="flex-1 min-w-[160px] bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-white/30"
        />
        <select
          v-model="departmentFilter"
          @change="onFilterChange"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
        >
          <option value="">Select Department</option>
          <option v-for="d in departments" :key="d.id" :value="d.id">{{ d.name }}</option>
        </select>
        <select
          v-model="branchFilter"
          @change="onFilterChange"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
        >
          <option value="">Select Branch</option>
          <option v-for="b in branches" :key="b.id" :value="b.id">{{ b.name }}</option>
        </select>
        <!-- Checked / Verification filter (reference image 9) -->
        <select
          v-model="verificationFilter"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
        >
          <option value="">Verification — All</option>
          <option value="verified">Verified</option>
          <option value="pending">Pending</option>
        </select>
        <!-- Status tabs -->
        <div class="flex gap-1 bg-white/5 rounded-xl p-1">
          <button
            v-for="tab in STATUS_TABS"
            :key="tab.key"
            @click="setStatus(tab.key)"
            :class="[
              'px-3 py-1 rounded-lg text-xs font-medium transition',
              statusFilter === tab.key ? tab.activeClass : 'opacity-50 hover:opacity-80',
            ]"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <!-- Summary cards -->
      <div v-if="payroll.totals.value" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div
          v-for="c in summaryCards"
          :key="c.label"
          class="rounded-xl bg-white/5 border border-white/10 p-4"
        >
          <div class="text-xs opacity-50 mb-1">{{ c.label }}</div>
          <div :class="['text-base font-bold', c.color]">{{ c.value }}</div>
          <div v-if="c.sub" class="text-[10px] opacity-40 mt-0.5">{{ c.sub }}</div>
        </div>
      </div>

      <!-- Error -->
      <div
        v-if="payroll.error.value"
        class="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 text-sm"
      >
        {{ payroll.error.value }}
      </div>

      <!-- Table with total count header -->
      <div class="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div class="px-4 py-2.5 border-b border-white/10 text-xs opacity-50">
          Total: {{ payroll.totalCount.value }} records
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-white/10 text-xs uppercase opacity-40">
                <th class="px-3 py-3 text-center sticky left-0 bg-[#0d1117]">Check</th>
                <th class="px-4 py-3 text-left sticky left-10 bg-[#0d1117]">Employee</th>
                <th class="px-3 py-3 text-center">Gross Salary</th>
                <th class="px-3 py-3 text-center">Daily Salary</th>
                <th class="px-3 py-3 text-center">Workday</th>
                <th class="px-3 py-3 text-center">Attend</th>
                <th class="px-3 py-3 text-center">Holiday</th>
                <th class="px-3 py-3 text-center">Absent</th>
                <th class="px-3 py-3 text-center">Leave</th>
                <th class="px-3 py-3 text-center">OT Time</th>
                <th class="px-3 py-3 text-right">Salary</th>
                <th class="px-3 py-3 text-right">Checkin Early</th>
                <th class="px-3 py-3 text-center">Holiday</th>
                <th class="px-3 py-3 text-center">Public Holiday</th>
                <th class="px-3 py-3 text-right">OT</th>
                <th class="px-3 py-3 text-right">Bonus</th>
                <th class="px-3 py-3 text-right">Allowance</th>
                <th class="px-3 py-3 text-right text-red-400/70">Absent</th>
                <th class="px-3 py-3 text-right text-red-400/70">Unpaid Leave</th>
                <th class="px-3 py-3 text-right text-red-400/70">Checkin Late</th>
                <th class="px-3 py-3 text-right text-red-400/70">Checkout Early</th>
                <th class="px-3 py-3 text-right text-red-400/70">Deduct</th>
                <th class="px-3 py-3 text-right text-red-400/70">Bonus Tax</th>
                <th class="px-3 py-3 text-right text-red-400/70">Salary Tax</th>
                <th class="px-3 py-3 text-right text-orange-400/70">NSSF</th>
                <th class="px-3 py-3 text-right text-green-400/80 font-semibold">Net Salary</th>
                <th class="px-3 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              <!-- Loading skeletons -->
              <tr
                v-if="payroll.loading.value"
                v-for="i in 5"
                :key="i"
                class="border-b border-white/5"
              >
                <td colspan="26" class="px-4 py-3">
                  <div class="h-8 bg-white/5 rounded animate-pulse" />
                </td>
              </tr>

              <!-- Rows -->
              <tr
                v-else
                v-for="rec in payroll.records.value"
                :key="rec.id"
                class="border-b border-white/5 hover:bg-white/5 transition"
              >
                <!-- Verify checkbox (reference images 8-9) -->
                <td class="px-3 py-3 text-center sticky left-0 bg-[#0d1117]">
                  <input
                    type="checkbox"
                    :checked="checkedIds.has(rec.id)"
                    @change="toggleCheck(rec.id)"
                    class="accent-purple-500 w-4 h-4"
                  />
                </td>
                <td class="px-4 py-3 sticky left-10 bg-[#0d1117]">
                  <EmployeeAvatar
                    :name="rec.user?.name"
                    :photo="rec.user?.profile_photo_path"
                    :sub="rec.user?.staff_id ?? rec.user?.department?.name"
                    :show-info="true"
                  />
                </td>
                <td class="px-3 py-3 text-center">{{ fmt(rec.gross_salary) }}</td>
                <td class="px-3 py-3 text-center">{{ fmt(rec.daily_rate) }}</td>
                <td class="px-3 py-3 text-center">{{ rec.total_working_days }}</td>
                <td class="px-3 py-3 text-center text-green-400">{{ rec.days_present }}</td>
                <td class="px-3 py-3 text-center">{{ rec.days_holiday }}</td>
                <td class="px-3 py-3 text-center text-red-400">{{ rec.days_absent }}</td>
                <td class="px-3 py-3 text-center text-yellow-400">{{ rec.days_on_leave }}</td>
                <td class="px-3 py-3 text-center text-blue-300">
                  {{ rec.overtime_hours }}h {{ Math.round((rec.overtime_hours % 1) * 60) }}mn
                </td>
                <td class="px-3 py-3 text-right">{{ fmt(rec.base_salary) }}</td>
                <td class="px-3 py-3 text-right text-green-400">
                  <span v-if="rec.early_checkin_count > 0">
                    {{ fmt(rec.early_checkin_bonus) }}
                    <span class="text-[10px] bg-green-500/20 text-green-400 px-1 rounded ml-0.5"
                      >×{{ rec.early_checkin_count }}</span
                    >
                  </span>
                  <span v-else>{{ fmt(0) }}</span>
                </td>
                <td class="px-3 py-3 text-center">{{ fmt(rec.holiday_bonus) }}</td>
                <td class="px-3 py-3 text-center">
                  {{ fmt(rec.days_worked_on_holiday > 0 ? rec.holiday_bonus : 0) }}
                </td>
                <td class="px-3 py-3 text-right text-blue-300">{{ fmt(rec.overtime_pay) }}</td>
                <td class="px-3 py-3 text-right text-teal-400">{{ fmt(rec.bonuses) }}</td>
                <td class="px-3 py-3 text-right text-teal-400">{{ fmt(rec.allowances) }}</td>
                <!-- Deductions -->
                <td class="px-3 py-3 text-right text-red-400">{{ fmt(rec.absence_deduction) }}</td>
                <td class="px-3 py-3 text-right">
                  <div class="flex flex-col items-end gap-0.5">
                    <span class="text-red-400">{{ fmt(rec.unpaid_leave_deduction) }}</span>
                    <span
                      v-if="rec.days_on_leave > 0"
                      class="text-[10px] text-red-400/60 bg-red-500/10 px-1.5 rounded"
                      >Leave: {{ rec.days_on_leave }}d</span
                    >
                  </div>
                </td>
                <td class="px-3 py-3 text-right">
                  <span v-if="rec.late_occurrences > 0" class="text-red-400">
                    {{ fmt(rec.late_deduction) }}
                    <span class="text-[10px] bg-red-500/20 text-red-400 px-1 rounded ml-0.5"
                      >Late ×{{ rec.late_occurrences }}</span
                    >
                  </span>
                  <span v-else class="text-red-400">{{ fmt(0) }}</span>
                </td>
                <td class="px-3 py-3 text-right">
                  <span v-if="rec.early_checkout_count > 0" class="text-red-400">
                    {{ fmt(rec.early_checkout_deduction) }}
                    <span class="text-[10px] bg-red-500/20 text-red-400 px-1 rounded ml-0.5"
                      >×{{ rec.early_checkout_count }}</span
                    >
                  </span>
                  <span v-else class="text-red-400">{{ fmt(0) }}</span>
                </td>
                <td class="px-3 py-3 text-right text-red-400">{{ fmt(rec.custom_deductions) }}</td>
                <td class="px-3 py-3 text-right text-red-400">{{ fmt(rec.bonus_tax) }}</td>
                <td class="px-3 py-3 text-right text-red-400">{{ fmt(rec.salary_tax) }}</td>
                <td class="px-3 py-3 text-right text-orange-400">{{ fmt(rec.nssf_deduction) }}</td>
                <!-- Net Salary -->
                <td class="px-3 py-3 text-right font-semibold text-green-400">
                  {{ fmt(rec.net_salary) }}
                </td>
                <!-- Action -->
                <td class="px-3 py-3">
                  <div class="flex items-center justify-center gap-1">
                    <button
                      @click="openPayslip(rec)"
                      class="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
                      title="View Payslip"
                    >
                      👁
                    </button>
                    <button
                      v-if="rec.status === 'draft'"
                      @click="openAdjust(rec)"
                      class="p-1.5 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 text-purple-400 transition"
                      title="Adjust"
                    >
                      ✏️
                    </button>
                    <button
                      v-if="rec.status === 'draft'"
                      @click="approveSingle(rec.id)"
                      class="p-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 transition"
                      title="Approve"
                    >
                      ✓
                    </button>
                    <button
                      v-if="rec.status === 'approved'"
                      @click="markPaidSingle(rec.id)"
                      class="p-1.5 rounded-lg bg-green-600/20 hover:bg-green-600/40 text-green-400 transition"
                      title="Mark Paid"
                    >
                      💵
                    </button>
                    <!-- Refresh row -->
                    <button
                      class="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition opacity-40 hover:opacity-80"
                      title="Recalculate"
                    >
                      🔄
                    </button>
                  </div>
                </td>
              </tr>

              <!-- Empty -->
              <tr v-if="!payroll.loading.value && !payroll.records.value.length">
                <td colspan="26" class="py-16 text-center opacity-30 text-sm">
                  No payroll records. Click "Calculate Payroll" to generate them.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div
          v-if="payroll.lastPage.value > 1"
          class="flex items-center justify-between px-4 py-3 border-t border-white/10 text-xs opacity-60"
        >
          <span>
            Page {{ payroll.currentPage.value }} of {{ payroll.lastPage.value }} ·
            {{ payroll.totalCount.value }} records
          </span>
          <div class="flex gap-1">
            <button
              v-for="p in payroll.lastPage.value"
              :key="p"
              @click="goPage(p)"
              :class="[
                'px-2.5 py-1 rounded-lg',
                p === payroll.currentPage.value
                  ? 'bg-purple-600 text-white opacity-100'
                  : 'bg-white/10 hover:bg-white/15',
              ]"
            >
              {{ p }}
            </button>
          </div>
        </div>
      </div>

      <!-- Step action buttons (Complete / Rollback — matching reference images 8-9) -->
      <div class="flex items-center justify-center gap-4 mt-2">
        <button
          v-if="currentStep < payrollSteps.length - 1"
          @click="advanceStep"
          class="flex flex-col items-center gap-1.5 px-8 py-3 rounded-2xl bg-green-600 hover:bg-green-500 text-sm font-semibold transition shadow-lg shadow-green-900/30"
        >
          <span class="text-lg">✓</span>
          <span>{{ payrollSteps[currentStep + 1]?.label ?? 'Complete' }}</span>
        </button>
        <button
          v-if="currentStep > 0"
          @click="rollbackStep"
          class="text-xs opacity-40 hover:opacity-70 underline transition"
        >
          Rollback
        </button>
      </div>
    </div>

    <!-- ── Setup Salary ────────────────────────────────────────── -->
    <SetupSalaryTab v-if="activeTab === 'setup'" :departments="departments" :branches="branches" />

    <!-- ── Bonus/Incentive ─────────────────────────────────────── -->
    <BonusTab v-if="activeTab === 'bonus'" :employees="employeeList" :departments="departments" :branches="branches" />

    <!-- ── Allowance ──────────────────────────────────────────── -->
    <AllowanceTab v-if="activeTab === 'allowance'" :employees="employeeList" :departments="departments" :branches="branches" />

    <!-- ── Deduct Salary ──────────────────────────────────────── -->
    <DeductSalaryTab v-if="activeTab === 'deduct'" :employees="employeeList" :departments="departments" :branches="branches" />

    <!-- ── History ─────────────────────────────────────────────── -->
    <PayrollHistoryTab v-if="activeTab === 'history'" />

    <!-- ══ Modals ══════════════════════════════════════════════ -->
    <PayslipModal v-model="showPayslip" :record="selectedRecord" :currency="currency" />
    <AdjustPayrollModal
      v-model="showAdjust"
      :record="adjustTarget"
      :currency="currency"
      @saved="loadPayroll"
    />
    <PayrollSettingsModal v-model="showSettings" @saved="onSettingsSaved" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, defineComponent, h } from 'vue'
import { usePayroll } from '@/composables/usePayroll'
import { usePayrollFormatters } from '@/composables/usePayrollFormatters'
import { payrollAPI } from '@/api/admin/payroll.api'
import { departmentAPI } from '@/api/admin/departments.api'
import api from '@/api/axios'
import { PAYROLL_TABS, MONTHS } from '@/types/payroll.types'
import type { PayrollTab, PayrollRecord } from '@/types/payroll.types'

import EmployeeAvatar from '@/components/payroll/Employeeavatar.vue'
import PayrollStatusBadge from '@/components/payroll/PayrollStatusBadge.vue'
import PayslipModal from '@/components/payroll/PayslipModal.vue'
import AdjustPayrollModal from '@/components/payroll/AdjustPayrollModal.vue'
import PayrollSettingsModal from '@/components/payroll/PayrollSettingsModal.vue'
import SetupSalaryTab from '@/components/payroll/SetupSalaryTab.vue'
import BonusTab from '@/components/payroll/BonusTab.vue'
import AllowanceTab from '@/components/payroll/AllowanceTab.vue'
import DeductSalaryTab from '@/components/payroll/DeductSalaryTab.vue'
import PayrollHistoryTab from '@/components/payroll/PayrollHistoryTab.vue'

// Tab icon map
const tabIcons: Record<PayrollTab, any> = {
  payroll: defineComponent({
    setup: () => () =>
      h(
        'svg',
        {
          fill: 'none',
          viewBox: '0 0 24 24',
          'stroke-width': '2',
          stroke: 'currentColor',
          class: 'w-3.5 h-3.5',
        },
        [
          h('path', {
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            d: 'M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V13.5Zm0 2.25h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V18Zm2.498-6.75h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V13.5Zm0 2.25h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V18Zm2.504-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5Zm0 2.25h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V18Zm2.498-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5ZM8.25 6h7.5v2.25h-7.5V6ZM12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.61 4.5 4.705V19.5a2.25 2.25 0 0 0 2.25 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25V4.705c0-1.095-.807-2.006-1.907-2.133A48.507 48.507 0 0 0 12 2.25Z',
          }),
        ],
      ),
  }),
  setup: defineComponent({
    setup: () => () =>
      h(
        'svg',
        {
          fill: 'none',
          viewBox: '0 0 24 24',
          'stroke-width': '2',
          stroke: 'currentColor',
          class: 'w-3.5 h-3.5',
        },
        [
          h('path', {
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            d: 'M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75',
          }),
        ],
      ),
  }),
  bonus: defineComponent({
    setup: () => () =>
      h(
        'svg',
        {
          fill: 'none',
          viewBox: '0 0 24 24',
          'stroke-width': '2',
          stroke: 'currentColor',
          class: 'w-3.5 h-3.5',
        },
        [
          h('path', {
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            d: 'M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
          }),
        ],
      ),
  }),
  allowance: defineComponent({
    setup: () => () =>
      h(
        'svg',
        {
          fill: 'none',
          viewBox: '0 0 24 24',
          'stroke-width': '2',
          stroke: 'currentColor',
          class: 'w-3.5 h-3.5',
        },
        [
          h('path', {
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            d: 'M12 4.5v15m7.5-7.5h-15',
          }),
        ],
      ),
  }),
  deduct: defineComponent({
    setup: () => () =>
      h(
        'svg',
        {
          fill: 'none',
          viewBox: '0 0 24 24',
          'stroke-width': '2',
          stroke: 'currentColor',
          class: 'w-3.5 h-3.5',
        },
        [
          h('path', {
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            d: 'M15 12H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
          }),
        ],
      ),
  }),
  history: defineComponent({
    setup: () => () =>
      h(
        'svg',
        {
          fill: 'none',
          viewBox: '0 0 24 24',
          'stroke-width': '2',
          stroke: 'currentColor',
          class: 'w-3.5 h-3.5',
        },
        [
          h('path', {
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            d: 'M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
          }),
        ],
      ),
  }),
}

// ── 4-Step workflow ────────────────────────────────────────────────────────────
const payrollSteps = [
  { key: 'prepare', label: 'Prepare' },
  { key: 'checking', label: 'Checking' },
  { key: 'verification', label: 'Verification' },
  { key: 'approved', label: 'Approved' },
]
const currentStep = ref(0)

function advanceStep() {
  if (currentStep.value < payrollSteps.length - 1) currentStep.value++
}
function rollbackStep() {
  if (currentStep.value > 0) currentStep.value--
}

// Period meta (populated after calculate)
const payrollPeriodMeta = ref<{
  start: string
  end: string
  working_days: number
  total_net_salary: number
  generated_by: string
  generated_at: string
  completed_by?: string
  completed_at?: string
} | null>(null)

// Check/verify row state
const checkedIds = ref<Set<number>>(new Set())
function toggleCheck(id: number) {
  if (checkedIds.value.has(id)) checkedIds.value.delete(id)
  else checkedIds.value.add(id)
}

// ── State ─────────────────────────────────────────────────────────────────────
const activeTab = ref<PayrollTab>('payroll')
const currency = ref('USD')
const cur = currency
const { fmt } = usePayrollFormatters(cur)
const payroll = usePayroll()

const now = new Date()
const selectedYear = ref(now.getFullYear())
const selectedMonth = ref(now.getMonth() + 1)
const years = Array.from({ length: 5 }, (_, i) => now.getFullYear() - i)
const search = ref('')
const statusFilter = ref('')
const verificationFilter = ref('')
const page = ref(1)

const showPayslip = ref(false)
const selectedRecord = ref<PayrollRecord | null>(null)
const showAdjust = ref(false)
const adjustTarget = ref<PayrollRecord | null>(null)
const showSettings = ref(false)

const employeeList = ref<{ id: number; name: string }[]>([])
const departments = ref<{ id: number; name: string }[]>([])
const branches = ref<{ id: number; name: string }[]>([])
const departmentFilter = ref('')
const branchFilter = ref('')

const STATUS_TABS = [
  { key: '', label: 'All', activeClass: 'bg-white/15 text-white' },
  { key: 'draft', label: 'Draft', activeClass: 'bg-yellow-500/20 text-yellow-400' },
  { key: 'approved', label: 'Approved', activeClass: 'bg-blue-500/20 text-blue-400' },
  { key: 'paid', label: 'Paid', activeClass: 'bg-green-500/20 text-green-400' },
]

const summaryCards = computed(() => {
  const t = payroll.totals.value
  if (!t) return []
  return [
    {
      label: 'Total Employees',
      value: t.total_employees,
      color: 'text-white',
      sub: `${t.draft_count} draft · ${t.approved_count} approved · ${t.paid_count} paid`,
    },
    {
      label: 'Total Net Salary',
      value: fmt(t.total_net_salary),
      color: 'text-green-400',
      sub: null,
    },
    { label: 'Base Salary', value: fmt(t.total_base_salary), color: 'text-blue-300', sub: null },
    { label: 'Allowances', value: fmt(t.total_allowances), color: 'text-teal-400', sub: null },
    { label: 'Bonuses', value: fmt(t.total_bonuses), color: 'text-teal-400', sub: null },
    {
      label: 'Absence Deducted',
      value: fmt(t.total_absence_deduction),
      color: 'text-red-400',
      sub: null,
    },
    { label: 'Custom Deductions', value: fmt(t.total_custom_deductions), color: 'text-red-400', sub: null },
    { label: 'NSSF Deducted', value: fmt(t.total_nssf), color: 'text-orange-400', sub: null },
  ]
})

// ── Actions ───────────────────────────────────────────────────────────────────
function buildParams() {
  return {
    year: selectedYear.value,
    month: selectedMonth.value,
    search: search.value || undefined,
    status: statusFilter.value || undefined,
    department_id: departmentFilter.value || undefined,
    location_id: branchFilter.value || undefined,
    page: page.value,
  }
}
function onFilterChange() {
  page.value = 1
  loadPayroll()
}
async function loadPayroll() {
  await payroll.load(buildParams())
}
function setStatus(key: string) {
  statusFilter.value = key
  page.value = 1
  loadPayroll()
}
function goPage(p: number) {
  page.value = p
  loadPayroll()
}

async function doCalculate() {
  if (
    !confirm(
      `Calculate payroll for ${MONTHS[selectedMonth.value - 1]} ${selectedYear.value}? Existing drafts will be overwritten.`,
    )
  )
    return
  try {
    await payroll.calculate(selectedYear.value, selectedMonth.value)
    await loadPayroll()
    // Advance to first step and populate meta
    currentStep.value = 0
    payrollPeriodMeta.value = {
      start: `01 ${MONTHS[selectedMonth.value - 1]} ${selectedYear.value}`,
      end: `${new Date(selectedYear.value, selectedMonth.value, 0).getDate()} ${MONTHS[selectedMonth.value - 1]} ${selectedYear.value}`,
      working_days: 0,
      total_net_salary: payroll.totals.value?.total_net_salary ?? 0,
      generated_by: 'Admin',
      generated_at: new Date().toLocaleString(),
    }
  } catch {}
}

async function approveAll() {
  if (!confirm('Approve all draft records for this month?')) return
  await payroll.approve({ year: selectedYear.value, month: selectedMonth.value })
  await loadPayroll()
}
async function approveSingle(id: number) {
  await payroll.approve({ ids: [id] })
  await loadPayroll()
}
async function markPaidSingle(id: number) {
  await payroll.markPaid({ ids: [id] })
  await loadPayroll()
}
function doExport() {
  payrollAPI.exportCSV(selectedYear.value, selectedMonth.value)
}
function openPayslip(rec: PayrollRecord) {
  selectedRecord.value = rec
  showPayslip.value = true
}
function openAdjust(rec: PayrollRecord) {
  adjustTarget.value = rec
  showAdjust.value = true
}

async function onSettingsSaved() {
  try {
    const r = await payrollAPI.getSettings()
    currency.value = r.data.currency ?? 'USD'
  } catch {}
  await loadPayroll()
}

onMounted(async () => {
  await loadPayroll()
  try {
    const r = await payrollAPI.getSettings()
    currency.value = r.data.currency ?? 'USD'
  } catch {}
  // Load employees using the configured axios instance
  try {
    const res = await api.get('/admin/employees', { params: { per_page: 200 } })
    const data = res.data
    employeeList.value = (data?.data ?? data ?? []).map((e: any) => ({ id: e.id, name: e.name }))
  } catch (err) {
    console.error('Failed to load employees:', err)
  }
  // Load departments using the configured axios instance
  try {
    const res = await departmentAPI.getAll()
    const data = res.data
    departments.value = (data?.data ?? data ?? []).map((d: any) => ({ id: d.id, name: d.name }))
  } catch (err) {
    console.error('Failed to load departments:', err)
  }
  // Load branches (locations) using the configured axios instance
  try {
    const res = await api.get('/admin/locations')
    const data = res.data
    branches.value = (data?.data ?? data ?? []).map((b: any) => ({ id: b.id, name: b.name }))
  } catch (err) {
    console.error('Failed to load branches:', err)
  }
})
</script>
