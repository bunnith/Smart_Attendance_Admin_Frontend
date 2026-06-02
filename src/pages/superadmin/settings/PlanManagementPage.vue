<template>
  <div class="p-6 space-y-6">
    <div>
      <h1 class="text-2xl font-bold">Plan Management</h1>
      <p class="text-sm opacity-40 mt-0.5">
        Configure feature limits and access for each subscription tier
      </p>
    </div>

    <div v-if="loading && plans.length === 0" class="flex items-center justify-center py-20">
      <div class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"></div>
    </div>

    <template v-else>
      <!-- Plan Comparison Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div
          v-for="p in plans"
          :key="p.plan"
          class="plan-card"
          :class="planCardClass(p.plan)"
        >
          <!-- Plan Header -->
          <div class="plan-header" :class="planHeaderClass(p.plan)">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-bold capitalize">{{ p.plan }}</h3>
                <p class="text-xs opacity-60 mt-0.5">
                  {{ p.company_count }} {{ p.company_count === 1 ? 'company' : 'companies' }}
                </p>
              </div>
              <div
                class="w-10 h-10 rounded-xl flex items-center justify-center"
                :class="planIconClass(p.plan)"
              >
                <svg v-if="p.plan === 'free'" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                </svg>
                <svg v-else-if="p.plan === 'pro'" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
                <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                </svg>
              </div>
            </div>
            <div v-if="!p.is_default" class="mt-2">
              <span class="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-semibold">CUSTOMIZED</span>
            </div>
          </div>

          <!-- Features List -->
          <div class="plan-body">
            <!-- Quota Limits -->
            <div class="plan-section">
              <p class="plan-section-title">Quota Limits</p>
              <div class="plan-feature-row" v-for="key in quotaKeys" :key="key">
                <span class="text-sm opacity-70">{{ featureLabel(key) }}</span>
                <input
                  v-model.number="editForms[p.plan][key]"
                  type="number"
                  min="1"
                  class="plan-input"
                />
              </div>
            </div>

            <!-- Boolean Features -->
            <div class="plan-section">
              <p class="plan-section-title">Features</p>
              <div class="plan-feature-row" v-for="key in booleanKeys" :key="key">
                <span class="text-sm opacity-70">{{ featureLabel(key) }}</span>
                <div
                  @click="editForms[p.plan][key] = !editForms[p.plan][key]"
                  class="plan-toggle"
                  :class="editForms[p.plan][key] ? 'bg-emerald-500' : 'bg-white/10'"
                >
                  <div
                    class="plan-toggle-dot"
                    :class="editForms[p.plan][key] ? 'translate-x-5' : 'translate-x-0.5'"
                  ></div>
                </div>
              </div>
            </div>

            <!-- API Rate Limit -->
            <div class="plan-section border-0">
              <p class="plan-section-title">Rate Limiting</p>
              <div class="plan-feature-row">
                <span class="text-sm opacity-70">API requests/min</span>
                <input
                  v-model.number="editForms[p.plan].api_rate_limit"
                  type="number"
                  min="10"
                  class="plan-input"
                />
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="plan-footer">
            <button
              @click="onSave(p.plan)"
              :disabled="loading"
              class="flex-1 px-4 py-2 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition disabled:opacity-40"
            >
              Save
            </button>
            <button
              v-if="!p.is_default"
              @click="onReset(p.plan)"
              :disabled="loading"
              class="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition disabled:opacity-40"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      <!-- Messages -->
      <Transition name="fade">
        <p v-if="error" class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5">
          {{ error }}
        </p>
      </Transition>
      <Transition name="fade">
        <p v-if="successMsg" class="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5">
          {{ successMsg }}
        </p>
      </Transition>

      <!-- Legend -->
      <div class="glass-card rounded-2xl p-5 space-y-3">
        <h3 class="font-semibold text-sm">How Plan Enforcement Works</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs opacity-60">
          <div class="flex gap-2">
            <span class="text-amber-400 font-bold shrink-0">Quotas</span>
            <span>Block new resource creation when limit is reached (existing data stays).</span>
          </div>
          <div class="flex gap-2">
            <span class="text-emerald-400 font-bold shrink-0">Features</span>
            <span>Toggle access to entire modules (payroll, performance, etc.).</span>
          </div>
          <div class="flex gap-2">
            <span class="text-blue-400 font-bold shrink-0">Rate Limit</span>
            <span>API requests per minute, shared across all users in a company.</span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useSettings } from '@/composables/superadmin/useSettings'
import type { PlanTier, PlanFeatureMatrix } from '@/api/superadmin/settings.api'

const { plans, loading, error, successMsg, fetchPlans, updatePlan, resetPlanToDefaults } = useSettings()

const quotaKeys = ['max_employees', 'max_locations', 'max_departments'] as const
const booleanKeys = [
  'payroll', 'performance', 'gps_wifi', 'qr_attendance', 'auto_geofence',
  'overtime_management', 'leave_management', 'reports_export',
  'custom_branding', 'priority_support',
] as const

const editForms = reactive<Record<string, Record<string, number | boolean>>>({
  free: {},
  pro: {},
  enterprise: {},
})

function featureLabel(key: string): string {
  const labels: Record<string, string> = {
    max_employees: 'Max Employees',
    max_locations: 'Max Locations',
    max_departments: 'Max Departments',
    payroll: 'Payroll',
    performance: 'Performance & KPI',
    gps_wifi: 'GPS / WiFi Attendance',
    qr_attendance: 'QR Attendance',
    auto_geofence: 'Auto Geofence',
    overtime_management: 'Overtime Management',
    leave_management: 'Leave Management',
    reports_export: 'Data Export',
    custom_branding: 'Custom Branding',
    priority_support: 'Priority Support',
    api_rate_limit: 'API Rate Limit',
  }
  return labels[key] || key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function planCardClass(plan: string): string {
  return {
    free: 'border-gray-500/20',
    pro: 'border-blue-500/20',
    enterprise: 'border-amber-500/20',
  }[plan] || ''
}

function planHeaderClass(plan: string): string {
  return {
    free: 'bg-gradient-to-r from-gray-500/10 to-gray-600/5',
    pro: 'bg-gradient-to-r from-blue-500/10 to-indigo-600/5',
    enterprise: 'bg-gradient-to-r from-amber-500/10 to-orange-600/5',
  }[plan] || ''
}

function planIconClass(plan: string): string {
  return {
    free: 'bg-gray-500/20 text-gray-400',
    pro: 'bg-blue-500/20 text-blue-400',
    enterprise: 'bg-amber-500/20 text-amber-400',
  }[plan] || ''
}

function seedForms() {
  for (const p of plans.value) {
    editForms[p.plan] = { ...p.features }
  }
}

async function onSave(plan: PlanTier) {
  await updatePlan(plan, editForms[plan] as Partial<PlanFeatureMatrix>)
  seedForms()
}

async function onReset(plan: PlanTier) {
  await resetPlanToDefaults(plan)
  seedForms()
}

onMounted(async () => {
  await fetchPlans()
  seedForms()
})
</script>

<style scoped>
.plan-card {
  border-radius: 1rem;
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 0.08);
  background: rgb(255 255 255 / 0.03);
  backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
}

.plan-header {
  padding: 1.25rem 1.25rem 1rem;
}

.plan-body {
  flex: 1;
  padding: 0;
}

.plan-section {
  padding: 0.75rem 1.25rem;
  border-bottom: 1px solid rgb(255 255 255 / 0.06);
}

.plan-section-title {
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  opacity: 0.35;
  margin-bottom: 0.5rem;
}

.plan-feature-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.375rem 0;
}

.plan-input {
  width: 5rem;
  background: rgb(255 255 255 / 0.05);
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 0.5rem;
  padding: 0.25rem 0.5rem;
  font-size: 0.8125rem;
  text-align: right;
  color: inherit;
  transition: all 0.2s ease;
}

.plan-input:focus {
  outline: none;
  border-color: rgb(167 139 250 / 0.5);
}

.plan-toggle {
  width: 2.75rem;
  height: 1.5rem;
  border-radius: 9999px;
  transition: background-color 0.2s ease;
  display: flex;
  align-items: center;
  cursor: pointer;
  flex-shrink: 0;
}

.plan-toggle-dot {
  width: 1.125rem;
  height: 1.125rem;
  border-radius: 9999px;
  background: white;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.2);
  transition: transform 0.2s ease;
}

.plan-footer {
  display: flex;
  gap: 0.5rem;
  padding: 1rem 1.25rem;
  border-top: 1px solid rgb(255 255 255 / 0.06);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
