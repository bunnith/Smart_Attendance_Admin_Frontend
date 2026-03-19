<template>
  <div class="space-y-4">
    <AttendanceFilterBar
      v-model="filters"
      :loading="loading"
      :exporting="exporting"
      :show-checkin-status="true"
      :show-checkout-status="true"
      @filter="applyFilter"
      @clear="clearFilter"
      @print="handlePrint"
      @export="handleExport"
    />
    <AttendanceTable
      :records="records"
      :loading="loading"
      :total="total"
      :page="page"
      :last-page="lastPage"
      :per-page="filters.per_page"
      @page-change="fetchRecords"
    />
  </div>
</template>

<script setup lang="ts">
import AttendanceFilterBar from '@/components/attendance/AttendanceFilterBar.vue'
import AttendanceTable from '@/components/attendance/AttendanceTable.vue'
import { useAttendanceTab } from '@/composables/useAttendanceTab'

const {
  filters,
  records,
  loading,
  exporting,
  total,
  page,
  lastPage,
  fetchRecords,
  applyFilter,
  clearFilter,
  handlePrint,
  handleExport,
} = useAttendanceTab('all')
</script>
