<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between flex-wrap gap-3">
      <div>
        <h1 class="text-2xl font-bold">Company Registrations</h1>
        <p class="text-sm opacity-40 mt-0.5">Review and approve company sign-up requests</p>
      </div>
      <div class="flex items-center gap-2">
        <select
          v-model="statusFilter"
          @change="fetchData"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50"
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
        <div class="relative">
          <input
            v-model="search"
            @input="debouncedFetch"
            placeholder="Search..."
            class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm w-48 focus:outline-none focus:border-violet-400/50 pl-8"
          />
          <svg class="w-4 h-4 absolute left-2.5 top-2.5 opacity-30" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Pending Badge -->
    <div v-if="pendingCount > 0" class="glass-card rounded-2xl p-4 border-l-4 border-l-amber-400 flex items-center gap-3">
      <div class="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
        <svg class="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
        </svg>
      </div>
      <div>
        <p class="text-sm font-semibold text-amber-400">{{ pendingCount }} Pending Registration{{ pendingCount > 1 ? 's' : '' }}</p>
        <p class="text-xs opacity-40">Review and approve/reject company applications</p>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="flex items-center justify-center py-20">
      <div class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"></div>
    </div>

    <!-- Registration List -->
    <div v-else-if="registrations.length" class="space-y-3">
      <div
        v-for="reg in registrations"
        :key="reg.id"
        class="glass-card rounded-2xl p-5 hover:bg-white/[0.04] transition"
      >
        <div class="flex items-start justify-between gap-4 flex-wrap">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold shrink-0"
              :class="{
                'bg-amber-500/20 text-amber-400': reg.status === 'pending',
                'bg-emerald-500/20 text-emerald-400': reg.status === 'approved',
                'bg-red-500/20 text-red-400': reg.status === 'rejected',
              }"
            >
              {{ reg.company_name.charAt(0).toUpperCase() }}
            </div>
            <div>
              <h3 class="text-lg font-semibold">{{ reg.company_name }}</h3>
              <div class="flex items-center gap-3 mt-1 flex-wrap">
                <span class="text-xs px-2 py-0.5 rounded-full border"
                  :class="{
                    'bg-amber-500/15 text-amber-300 border-amber-500/30': reg.status === 'pending',
                    'bg-emerald-500/15 text-emerald-300 border-emerald-500/30': reg.status === 'approved',
                    'bg-red-500/15 text-red-300 border-red-500/30': reg.status === 'rejected',
                  }"
                >
                  {{ reg.status.toUpperCase() }}
                </span>
                <span class="text-xs opacity-40">{{ reg.contact_email }}</span>
                <span class="text-xs opacity-30">Plan: {{ reg.plan }}</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-1 mt-3 text-xs">
                <div><span class="opacity-40">Admin:</span> {{ reg.admin_name }}</div>
                <div><span class="opacity-40">Email:</span> {{ reg.admin_email }}</div>
                <div><span class="opacity-40">Phone:</span> {{ reg.contact_phone ?? '—' }}</div>
                <div><span class="opacity-40">Est. Employees:</span> {{ reg.estimated_employees ?? '—' }}</div>
              </div>
              <p v-if="reg.business_description" class="text-xs opacity-30 mt-2 line-clamp-2">{{ reg.business_description }}</p>
              <p v-if="reg.rejection_reason" class="text-xs text-red-400 mt-2">Reason: {{ reg.rejection_reason }}</p>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="text-xs opacity-20">{{ formatDate(reg.created_at) }}</span>
            <template v-if="reg.status === 'pending'">
              <button
                @click="openApprove(reg)"
                class="px-4 py-2 rounded-xl text-sm font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 transition"
              >
                Approve
              </button>
              <button
                @click="openReject(reg)"
                class="px-4 py-2 rounded-xl text-sm font-bold bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 transition"
              >
                Reject
              </button>
            </template>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="glass-card rounded-2xl p-12 text-center">
      <svg class="w-12 h-12 mx-auto opacity-20 mb-4" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m6.75 12H9.75m3 0H18m-1.5 3H6.75a1.125 1.125 0 0 1-1.125-1.125V4.125A1.125 1.125 0 0 1 6.75 3h4.738a3.38 3.38 0 0 1 2.387.988l4.262 4.262a3.38 3.38 0 0 1 .988 2.387V19.875A1.125 1.125 0 0 1 18 21H6.75" />
      </svg>
      <p class="opacity-40">No registrations found</p>
    </div>

    <!-- Approve Modal -->
    <teleport to="body">
      <div v-if="showApprove && selectedReg" class="fixed inset-0 z-50 flex items-center justify-center p-4"
        @click.self="showApprove = false">
        <div class="fixed inset-0 bg-black/60 backdrop-blur-sm"></div>
        <div class="relative glass-card rounded-2xl p-6 w-full max-w-md space-y-4 z-10">
          <h3 class="text-lg font-bold">Approve: {{ selectedReg.company_name }}</h3>
          <div class="space-y-3">
            <div>
              <label class="block text-xs opacity-40 mb-1">Plan</label>
              <select v-model="approveForm.plan" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50">
                <option value="free">Free</option>
                <option value="pro">Pro</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>
            <div class="grid grid-cols-3 gap-3">
              <div>
                <label class="block text-xs opacity-40 mb-1">Max Employees</label>
                <input v-model.number="approveForm.max_employees" type="number" min="1" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50" />
              </div>
              <div>
                <label class="block text-xs opacity-40 mb-1">Max Locations</label>
                <input v-model.number="approveForm.max_locations" type="number" min="1" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50" />
              </div>
              <div>
                <label class="block text-xs opacity-40 mb-1">Trial Days</label>
                <input v-model.number="approveForm.trial_days" type="number" min="0" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50" />
              </div>
            </div>
          </div>
          <p v-if="error" class="text-xs text-red-400">{{ error }}</p>
          <div class="flex justify-end gap-2 pt-2">
            <button @click="showApprove = false" class="px-4 py-2 rounded-xl text-sm bg-white/5 hover:bg-white/10 border border-white/10 transition">Cancel</button>
            <button @click="doApprove" :disabled="saving" class="px-4 py-2 rounded-xl text-sm font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 transition disabled:opacity-40">
              {{ saving ? 'Approving…' : 'Approve & Create' }}
            </button>
          </div>
        </div>
      </div>
    </teleport>

    <!-- Reject Modal -->
    <teleport to="body">
      <div v-if="showReject && selectedReg" class="fixed inset-0 z-50 flex items-center justify-center p-4"
        @click.self="showReject = false">
        <div class="fixed inset-0 bg-black/60 backdrop-blur-sm"></div>
        <div class="relative glass-card rounded-2xl p-6 w-full max-w-md space-y-4 z-10">
          <h3 class="text-lg font-bold">Reject: {{ selectedReg.company_name }}</h3>
          <div>
            <label class="block text-xs opacity-40 mb-1">Rejection Reason *</label>
            <textarea v-model="rejectReason" rows="3" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50" placeholder="Provide a reason for rejection..."></textarea>
          </div>
          <p v-if="error" class="text-xs text-red-400">{{ error }}</p>
          <div class="flex justify-end gap-2 pt-2">
            <button @click="showReject = false" class="px-4 py-2 rounded-xl text-sm bg-white/5 hover:bg-white/10 border border-white/10 transition">Cancel</button>
            <button @click="doReject" :disabled="saving || !rejectReason.trim()" class="px-4 py-2 rounded-xl text-sm font-bold bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 transition disabled:opacity-40">
              {{ saving ? 'Rejecting…' : 'Reject' }}
            </button>
          </div>
        </div>
      </div>
    </teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { subscriptionsAPI, type RegistrationData } from '@/api/superadmin/subscriptions.api'

const registrations = ref<RegistrationData[]>([])
const pendingCount = ref(0)
const loading = ref(false)
const saving = ref(false)
const error = ref('')
const statusFilter = ref('')
const search = ref('')

const showApprove = ref(false)
const showReject = ref(false)
const selectedReg = ref<RegistrationData | null>(null)
const rejectReason = ref('')
const approveForm = ref({ plan: 'free', max_employees: 20, max_locations: 3, trial_days: 14 })

let debounceTimer: ReturnType<typeof setTimeout> | null = null
function debouncedFetch() {
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(fetchData, 400)
}

async function fetchData() {
  loading.value = true
  error.value = ''
  try {
    const res = await subscriptionsAPI.listRegistrations({
      status: statusFilter.value || undefined,
      search: search.value || undefined,
    })
    registrations.value = res.data.registrations?.data ?? []
    pendingCount.value = res.data.pending_count ?? 0
  } catch (e: unknown) {
    error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed to load registrations'
  } finally {
    loading.value = false
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function openApprove(reg: RegistrationData) {
  selectedReg.value = reg
  approveForm.value = { plan: reg.plan || 'free', max_employees: 20, max_locations: 3, trial_days: 14 }
  error.value = ''
  showApprove.value = true
}

function openReject(reg: RegistrationData) {
  selectedReg.value = reg
  rejectReason.value = ''
  error.value = ''
  showReject.value = true
}

async function doApprove() {
  if (!selectedReg.value) return
  saving.value = true
  error.value = ''
  try {
    await subscriptionsAPI.approveRegistration(selectedReg.value.id, approveForm.value)
    showApprove.value = false
    fetchData()
  } catch (e: unknown) {
    error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed to approve'
  } finally {
    saving.value = false
  }
}

async function doReject() {
  if (!selectedReg.value || !rejectReason.value.trim()) return
  saving.value = true
  error.value = ''
  try {
    await subscriptionsAPI.rejectRegistration(selectedReg.value.id, rejectReason.value)
    showReject.value = false
    fetchData()
  } catch (e: unknown) {
    error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed to reject'
  } finally {
    saving.value = false
  }
}

onMounted(fetchData)
</script>
