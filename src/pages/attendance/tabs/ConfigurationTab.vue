<template>
  <div class="space-y-6">
    <h2 class="text-xl font-bold">Attendance Configuration</h2>

    <!-- Work Hours -->
    <div class="glass-card rounded-2xl p-5">
      <h3 class="text-sm font-semibold uppercase tracking-wider opacity-60 mb-4">Work Hours</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Default Start Time</label>
          <input
            type="time"
            v-model="config.startTime"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Default End Time</label>
          <input
            type="time"
            v-model="config.endTime"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Break Duration (min)</label>
          <input
            type="number"
            v-model="config.breakMinutes"
            min="0"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
      </div>
    </div>

    <!-- Late & Early Leave -->
    <div class="glass-card rounded-2xl p-5">
      <h3 class="text-sm font-semibold uppercase tracking-wider opacity-60 mb-4">
        Late & Early Leave
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60"
            >Late Threshold (minutes after start)</label
          >
          <input
            type="number"
            v-model="config.lateThreshold"
            min="0"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60"
            >Early Leave Threshold (minutes before end)</label
          >
          <input
            type="number"
            v-model="config.earlyLeaveThreshold"
            min="0"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
      </div>
    </div>

    <!-- Overtime Rules -->
    <div class="glass-card rounded-2xl p-5">
      <h3 class="text-sm font-semibold uppercase tracking-wider opacity-60 mb-4">Overtime Rules</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Min Hours for Overtime</label>
          <input
            type="number"
            v-model="config.overtimeMinHours"
            min="0"
            step="0.5"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Overtime Rate Multiplier</label>
          <input
            type="number"
            v-model="config.overtimeRate"
            min="1"
            step="0.1"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
        <div class="flex items-end">
          <label class="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              v-model="config.autoApproveOvertime"
              class="w-5 h-5 rounded bg-white/10 border-white/20 accent-teal-500"
            />
            <span class="text-sm">Auto-approve overtime</span>
          </label>
        </div>
      </div>
    </div>

    <!-- Geolocation -->
    <div class="glass-card rounded-2xl p-5">
      <h3 class="text-sm font-semibold uppercase tracking-wider opacity-60 mb-4">
        Location Restrictions
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="flex items-center">
          <label class="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              v-model="config.requireLocation"
              class="w-5 h-5 rounded bg-white/10 border-white/20 accent-teal-500"
            />
            <span class="text-sm">Require location for check-in</span>
          </label>
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Allowed Radius (meters)</label>
          <input
            type="number"
            v-model="config.locationRadius"
            min="0"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>
      </div>
    </div>

    <!-- Save -->
    <div class="flex justify-end">
      <button
        @click="saveConfig"
        class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-sm font-medium shadow-lg hover:shadow-teal-600/30 transition-all"
      >
        Save Configuration
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const config = reactive({
  startTime: '09:00',
  endTime: '17:00',
  breakMinutes: 60,
  lateThreshold: 15,
  earlyLeaveThreshold: 30,
  overtimeMinHours: 1,
  overtimeRate: 1.5,
  autoApproveOvertime: false,
  requireLocation: true,
  locationRadius: 200,
})

function saveConfig() {
  // Will connect to settings API
}
</script>
