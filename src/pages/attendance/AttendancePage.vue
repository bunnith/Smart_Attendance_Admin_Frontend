<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold tracking-tight">Attendance</h1>
      <p class="text-sm opacity-50 mt-0.5">
        View attendance records and manually check in/out employees
      </p>
    </div>

    <!-- Tab Bar -->
    <div class="flex flex-wrap gap-2">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        @click="activeTab = tab.key"
        class="px-4 py-2 rounded-xl text-sm font-medium transition-all border"
        :class="
          activeTab === tab.key
            ? 'bg-white/15 border-white/30 text-white shadow-lg'
            : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white/80'
        "
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Tab Content -->
    <TodaysAttendanceTab v-if="activeTab === 'today'" />
    <AllTab v-else-if="activeTab === 'all'" />
    <CheckinEarlyTab v-else-if="activeTab === 'checkin_early'" />
    <CheckinLateTab v-else-if="activeTab === 'checkin_late'" />
    <CheckoutEarlyTab v-else-if="activeTab === 'checkout_early'" />
    <EndOvertimeTab v-else-if="activeTab === 'end_overtime'" />
    <ReportTab v-else-if="activeTab === 'report'" />
    <ManualCheckInOutTab v-else-if="activeTab === 'manual'" />
    <EmployeeSummaryTab v-else-if="activeTab === 'employee_summary'" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TodaysAttendanceTab from './tabs/TodaysAttendanceTab.vue'
import AllTab from './tabs/AllTab.vue'
import CheckinEarlyTab from './tabs/CheckinEarlyTab.vue'
import CheckinLateTab from './tabs/CheckinLateTab.vue'
import CheckoutEarlyTab from './tabs/CheckoutEarlyTab.vue'
import EndOvertimeTab from './tabs/EndOvertimeTab.vue'
import ReportTab from './tabs/ReportingTab.vue'
import ManualCheckInOutTab from './tabs/CheckInOut.vue'
import EmployeeSummaryTab from './tabs/EmployeeSummaryTab.vue'

const tabs = [
  { key: 'today', label: "Today's Attendance" },
  { key: 'all', label: 'All' },
  { key: 'checkin_early', label: 'Check-in Early' },
  { key: 'checkin_late', label: 'Check-in Late' },
  { key: 'checkout_early', label: 'Checkout Early' },
  { key: 'end_overtime', label: 'End Overtime' },
  { key: 'report', label: 'Report' },
  { key: 'manual', label: 'Manual Check-in/out' },
  { key: 'employee_summary', label: 'Employee Summary' },
]

const activeTab = ref('today')
</script>
