<template>
  <div class="p-6 space-y-6 max-w-2xl">
    <div>
      <h1 class="text-2xl font-bold">Maintenance Mode</h1>
      <p class="text-sm opacity-40 mt-0.5">
        Take the platform offline for maintenance. Super admin always retains access.
      </p>
    </div>

    <!-- Live status indicator -->
    <div class="glass-card rounded-2xl p-6 flex items-center gap-5">
      <div
        class="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
        :class="isActive ? 'bg-red-500/20' : 'bg-emerald-500/20'"
      >
        <div class="relative">
          <div
            class="w-4 h-4 rounded-full"
            :class="isActive ? 'bg-red-400' : 'bg-emerald-400'"
          ></div>
          <div
            class="absolute inset-0 rounded-full animate-ping opacity-60"
            :class="isActive ? 'bg-red-400' : 'bg-emerald-400'"
          ></div>
        </div>
      </div>
      <div class="flex-1">
        <p class="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">System Status</p>
        <p class="text-xl font-bold" :class="isActive ? 'text-red-400' : 'text-emerald-400'">
          {{ isActive ? 'MAINTENANCE MODE ACTIVE' : 'SYSTEM LIVE' }}
        </p>
        <p
          v-if="isActive && maintenanceStatus?.maintenance_message"
          class="text-xs opacity-50 mt-1"
        >
          Message: "{{ maintenanceStatus.maintenance_message }}"
        </p>
        <div v-if="isActive" class="flex flex-wrap gap-2 mt-2">
          <span class="text-xs px-2 py-0.5 rounded-full bg-white/10">
            Scope: {{ maintenanceStatus?.maintenance_scope === 'all' ? 'All Companies' : 'Selected Companies' }}
          </span>
          <span v-if="maintenanceStatus?.maintenance_end" class="text-xs px-2 py-0.5 rounded-full bg-white/10">
            Ends: {{ formatDateTime(maintenanceStatus.maintenance_end) }}
          </span>
        </div>
      </div>
    </div>

    <!-- Enable form -->
    <div v-if="!isActive" class="glass-card rounded-2xl p-6 space-y-5">
      <h3 class="font-semibold">Enable Maintenance Mode</h3>
      <p class="text-xs opacity-40">
        Company admins will be in read-only mode (can view but not modify data). Employees will be fully blocked.
      </p>

      <!-- Maintenance Message -->
      <div>
        <label class="block text-xs font-semibold opacity-60 mb-1.5">Maintenance Message *</label>
        <textarea
          v-model="form.message"
          rows="2"
          placeholder="We are performing scheduled maintenance. We'll be back shortly."
          class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-red-400/50 transition placeholder:opacity-30 resize-none"
        ></textarea>
      </div>

      <!-- Scope Selection -->
      <div>
        <label class="block text-xs font-semibold opacity-60 mb-2">Maintenance Scope *</label>
        <div class="flex gap-3">
          <label
            class="flex-1 flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition"
            :class="form.scope === 'all' ? 'border-red-400/50 bg-red-500/10' : 'border-white/10 hover:border-white/20'"
          >
            <input
              type="radio"
              v-model="form.scope"
              value="all"
              class="sr-only"
            />
            <div
              class="w-4 h-4 rounded-full border-2 flex items-center justify-center"
              :class="form.scope === 'all' ? 'border-red-400' : 'border-white/30'"
            >
              <div v-if="form.scope === 'all'" class="w-2 h-2 rounded-full bg-red-400"></div>
            </div>
            <div>
              <p class="text-sm font-medium">All Companies</p>
              <p class="text-xs opacity-50">Affects every company on the platform</p>
            </div>
          </label>
          <label
            class="flex-1 flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition"
            :class="form.scope === 'selected' ? 'border-amber-400/50 bg-amber-500/10' : 'border-white/10 hover:border-white/20'"
          >
            <input
              type="radio"
              v-model="form.scope"
              value="selected"
              class="sr-only"
            />
            <div
              class="w-4 h-4 rounded-full border-2 flex items-center justify-center"
              :class="form.scope === 'selected' ? 'border-amber-400' : 'border-white/30'"
            >
              <div v-if="form.scope === 'selected'" class="w-2 h-2 rounded-full bg-amber-400"></div>
            </div>
            <div>
              <p class="text-sm font-medium">Selected Companies</p>
              <p class="text-xs opacity-50">Only affects specific companies</p>
            </div>
          </label>
        </div>
      </div>

      <!-- Company Selector (only for selected scope) -->
      <div v-if="form.scope === 'selected'" class="space-y-2">
        <label class="block text-xs font-semibold opacity-60 mb-1.5">Select Companies *</label>

        <!-- Loading State -->
        <div v-if="companiesLoading" class="text-sm opacity-50 py-4 text-center">
          <div class="inline-flex items-center gap-2">
            <svg class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading companies...
          </div>
        </div>

        <!-- Empty State -->
        <div v-else-if="companies.length === 0" class="text-center py-8 px-4 rounded-xl border border-white/10 bg-white/5">
          <svg class="w-12 h-12 mx-auto opacity-20 mb-3" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
          </svg>
          <p class="text-sm font-medium opacity-60 mb-1">No Companies Found</p>
          <p class="text-xs opacity-40">Create some companies first to use this feature.</p>
        </div>

        <!-- Company List -->
        <div v-else class="max-h-48 overflow-y-auto rounded-xl border border-white/10 divide-y divide-white/5">
          <label
            v-for="company in companies"
            :key="company.id"
            class="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-white/5 transition"
          >
            <input
              type="checkbox"
              :value="company.id"
              v-model="form.companies"
              class="w-4 h-4 rounded border-white/30 bg-white/5 text-amber-400 focus:ring-amber-400/50"
            />
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium truncate">{{ company.name }}</p>
              <p class="text-xs opacity-40">{{ company.employees_count || 0 }} employees</p>
            </div>
            <span
              class="text-xs px-2 py-0.5 rounded-full"
              :class="{
                'bg-emerald-500/20 text-emerald-400': company.status === 'active',
                'bg-amber-500/20 text-amber-400': company.status === 'trial',
                'bg-red-500/20 text-red-400': company.status === 'suspended',
                'bg-gray-500/20 text-gray-400': company.status === 'expired',
              }"
            >
              {{ company.status }}
            </span>
          </label>
        </div>

        <!-- Selection Summary -->
        <p v-if="form.companies.length > 0" class="text-xs opacity-50">
          {{ form.companies.length }} company(ies) selected
        </p>
      </div>

      <!-- Schedule Section -->
      <div class="space-y-3">
        <div class="flex items-center gap-2">
          <label class="block text-xs font-semibold opacity-60">Schedule (Optional)</label>
          <span class="text-xs opacity-40">- Leave empty for immediate and indefinite</span>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs opacity-50 mb-1">Start Time</label>
            <input
              type="datetime-local"
              v-model="form.startAt"
              class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-400/50 transition"
            />
            <p class="text-xs opacity-40 mt-1">Empty = Immediately</p>
          </div>
          <div>
            <label class="block text-xs opacity-50 mb-1">End Time (Expected Return)</label>
            <input
              type="datetime-local"
              v-model="form.endAt"
              class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-400/50 transition"
            />
            <p class="text-xs opacity-40 mt-1">Empty = Manual disable</p>
          </div>
        </div>
      </div>

      <!-- Advanced Options -->
      <div class="space-y-3">
        <label class="block text-xs font-semibold opacity-60">Advanced Options</label>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs opacity-50 mb-1">Pre-Warning (minutes)</label>
            <input
              type="number"
              v-model.number="form.warningMinutes"
              min="1"
              max="120"
              class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-amber-400/50 transition"
            />
            <p class="text-xs opacity-40 mt-1">Show warning banner this many minutes before start</p>
          </div>
          <div>
            <label class="block text-xs opacity-50 mb-1">Graceful Duration (minutes)</label>
            <input
              type="number"
              v-model.number="form.gracefulDuration"
              min="1"
              max="30"
              class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-amber-400/50 transition"
            />
            <p class="text-xs opacity-40 mt-1">Read-only access for all users during this initial period</p>
          </div>
        </div>
      </div>

      <!-- Error/Success Messages -->
      <p
        v-if="error"
        class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5"
      >
        {{ error }}
      </p>
      <p
        v-if="successMsg"
        class="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5"
      >
        {{ successMsg }}
      </p>

      <!-- Enable Button -->
      <div class="flex justify-end">
        <button
          @click="showEnableConfirm = true"
          :disabled="!canEnable"
          class="px-5 py-2 rounded-xl text-sm font-bold bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Enable Maintenance Mode
        </button>
      </div>
    </div>

    <!-- Disable form (when active) -->
    <div v-else class="glass-card rounded-2xl p-6 space-y-4">
      <h3 class="font-semibold">Disable Maintenance Mode</h3>
      <p class="text-xs opacity-40">All affected users will immediately regain full access to the platform.</p>

      <!-- Current maintenance details -->
      <div class="bg-white/5 rounded-xl p-4 space-y-2">
        <div class="flex justify-between text-sm">
          <span class="opacity-60">Scope:</span>
          <span>{{ maintenanceStatus?.maintenance_scope === 'all' ? 'All Companies' : `${maintenanceStatus?.maintenance_companies?.length || 0} Selected Companies` }}</span>
        </div>
        <div v-if="maintenanceStatus?.maintenance_start" class="flex justify-between text-sm">
          <span class="opacity-60">Started:</span>
          <span>{{ formatDateTime(maintenanceStatus.maintenance_start) }}</span>
        </div>
        <div v-if="maintenanceStatus?.maintenance_end" class="flex justify-between text-sm">
          <span class="opacity-60">Expected End:</span>
          <span>{{ formatDateTime(maintenanceStatus.maintenance_end) }}</span>
        </div>
      </div>

      <p
        v-if="error"
        class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5"
      >
        {{ error }}
      </p>
      <p
        v-if="successMsg"
        class="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5"
      >
        {{ successMsg }}
      </p>
      <div class="flex justify-end">
        <button
          @click="showDisableConfirm = true"
          class="px-5 py-2 rounded-xl text-sm font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 transition"
        >
          Bring System Back Online
        </button>
      </div>
    </div>

    <!-- Enable confirm dialog -->
    <ConfirmDialog
      v-model="showEnableConfirm"
      title="Enable Maintenance Mode"
      :message="enableConfirmMessage"
      confirm-label="Enable Maintenance"
      variant="danger"
      :loading="loading"
      @confirm="doEnable"
    />

    <!-- Disable confirm dialog -->
    <ConfirmDialog
      v-model="showDisableConfirm"
      title="Disable Maintenance Mode"
      message="All affected users will regain access immediately. Confirm?"
      confirm-label="Bring Online"
      variant="info"
      :loading="loading"
      @confirm="doDisable"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, reactive } from 'vue'
import { useSettings } from '@/composables/superadmin/useSettings'
import { companiesAPI, type Company } from '@/api/superadmin/companies.api'
import ConfirmDialog from '@/components/superadmin/shared/ConfirmDialog.vue'

const {
  maintenanceStatus,
  loading,
  error,
  successMsg,
  fetchMaintenanceStatus,
  enableMaintenance,
  disableMaintenance,
} = useSettings()

// Form state
const form = reactive({
  message: '',
  scope: 'all' as 'all' | 'selected',
  companies: [] as number[],
  startAt: '',
  endAt: '',
  warningMinutes: 15,
  gracefulDuration: 5,
})

const showEnableConfirm = ref(false)
const showDisableConfirm = ref(false)

// Companies for selector
const companies = ref<Company[]>([])
const companiesLoading = ref(false)

const isActive = computed(() => maintenanceStatus.value?.maintenance_mode ?? false)

const canEnable = computed(() => {
  if (!form.message.trim()) return false
  if (form.scope === 'selected' && form.companies.length === 0) return false
  return true
})

const enableConfirmMessage = computed(() => {
  if (form.scope === 'all') {
    return 'This will put ALL companies into maintenance mode. Company admins will have read-only access, and employees will be fully blocked. Only you will retain full access. Are you sure?'
  }
  return `This will put ${form.companies.length} selected company(ies) into maintenance mode. Their admins will have read-only access, and employees will be fully blocked. Are you sure?`
})

function formatDateTime(dateStr: string | null): string {
  if (!dateStr) return '-'
  try {
    const date = new Date(dateStr)
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return dateStr
  }
}

async function fetchCompanies() {
  companiesLoading.value = true
  try {
    // Fetch all companies (active, trial, suspended, etc.)
    // We want to show all so super admin can choose which ones to put in maintenance
    const res = await companiesAPI.list()
    companies.value = res.data.data
    console.log('Loaded companies:', companies.value.length)
  } catch (e) {
    console.error('Failed to load companies:', e)
    companies.value = []
  } finally {
    companiesLoading.value = false
  }
}

async function doEnable() {
  await enableMaintenance({
    message: form.message,
    scope: form.scope,
    companies: form.scope === 'selected' ? form.companies : undefined,
    start_at: form.startAt || null,
    end_at: form.endAt || null,
    warning_minutes: form.warningMinutes,
    graceful_duration: form.gracefulDuration,
  })
  showEnableConfirm.value = false
  // Reset form
  form.message = ''
  form.scope = 'all'
  form.companies = []
  form.startAt = ''
  form.endAt = ''
  form.warningMinutes = 15
  form.gracefulDuration = 5
}

async function doDisable() {
  await disableMaintenance()
  showDisableConfirm.value = false
}

onMounted(() => {
  fetchMaintenanceStatus()
  fetchCompanies()
})
</script>
