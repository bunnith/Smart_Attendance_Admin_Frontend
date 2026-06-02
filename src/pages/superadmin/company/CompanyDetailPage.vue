<template>
  <div class="p-6 space-y-6">
    <!-- Back + Actions -->
    <div class="flex items-center justify-between flex-wrap gap-3">
      <button
        @click="router.push('/superadmin/companies')"
        class="flex items-center gap-2 text-sm opacity-50 hover:opacity-100 transition"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
          />
        </svg>
        Back to Companies
      </button>
      <div class="flex items-center gap-2" v-if="company">
        <button
          @click="showEdit = true"
          class="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition"
        >
          Edit
        </button>
        <button
          @click="showPlan = true"
          class="px-4 py-2 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition"
        >
          Manage Plan
        </button>
        <button
          v-if="company.status !== 'suspended'"
          @click="showSuspend = true"
          class="px-4 py-2 rounded-xl text-sm font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border border-amber-500/30 transition"
        >
          Suspend
        </button>
        <button
          v-else
          @click="doActivate"
          class="px-4 py-2 rounded-xl text-sm font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 transition"
        >
          Activate
        </button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="glass-card rounded-2xl p-12 flex items-center justify-center">
      <div
        class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
      ></div>
    </div>

    <template v-else-if="company">
      <!-- Info Header -->
      <div class="glass-card rounded-2xl p-6 flex items-start gap-5">
        <div
          class="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/30 to-purple-600/30 flex items-center justify-center text-xl font-bold text-violet-300 shrink-0"
        >
          {{ company.name.charAt(0).toUpperCase() }}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-3 flex-wrap">
            <h1 class="text-2xl font-bold">{{ company.name }}</h1>
            <SuperAdminBadge :value="company.status" dot />
            <SuperAdminBadge :value="company.plan" />
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-6 gap-4 mt-4">
            <div>
              <p class="text-xs opacity-40">Contact Email</p>
              <p class="text-sm font-medium mt-0.5 truncate">{{ company.contact_email ?? '—' }}</p>
            </div>
            <div>
              <p class="text-xs opacity-40">Contact Phone</p>
              <p class="text-sm font-medium mt-0.5">{{ company.contact_phone ?? '—' }}</p>
            </div>
            <div>
              <p class="text-xs opacity-40">Timezone</p>
              <p class="text-sm font-medium mt-0.5">{{ company.timezone }}</p>
            </div>
            <div>
              <p class="text-xs opacity-40">Max Employees</p>
              <p class="text-sm font-medium mt-0.5">{{ company.max_employees ?? '∞' }}</p>
            </div>
            <div>
              <p class="text-xs opacity-40">Max Locations</p>
              <p class="text-sm font-medium mt-0.5">{{ company.max_locations ?? '∞' }}</p>
            </div>
            <div>
              <p class="text-xs opacity-40">Max Departments</p>
              <p class="text-sm font-medium mt-0.5">{{ company.max_departments ?? '∞' }}</p>
            </div>
          </div>
          <div v-if="company.address" class="mt-2 text-sm opacity-40">{{ company.address }}</div>
        </div>
      </div>

      <!-- Today Snapshot -->
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total Employees"
          :value="company.employees_count ?? 0"
          icon-path="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
          icon-bg="bg-blue-500/20"
          icon-color="text-blue-400"
        />
        <StatCard
          label="Check-ins Today"
          :value="company.today_checkins ?? 0"
          icon-path="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          icon-bg="bg-emerald-500/20"
          icon-color="text-emerald-400"
        />
        <StatCard
          label="Plan Expires"
          :value="
            company.plan_expires_at
              ? new Date(company.plan_expires_at).toLocaleDateString()
              : 'No expiry'
          "
          icon-path="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
          icon-bg="bg-amber-500/20"
          icon-color="text-amber-400"
        />
      </div>

      <!-- Locations & Departments -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div class="glass-card rounded-2xl p-5">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-semibold flex items-center gap-2">
              <svg
                class="w-4 h-4 opacity-50"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                />
              </svg>
              Locations Policy ({{ locations.length }})
            </h3>
            <button
              @click="fetchLocations"
              class="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition"
            >
              Refresh
            </button>
          </div>

          <p class="text-xs opacity-40 mb-3">
            Capacity: {{ locations.length }} / {{ company.max_locations ?? '∞' }}
          </p>

          <p v-if="locationsLoading" class="text-sm opacity-40">Loading locations…</p>

          <p v-else-if="!locations.length" class="text-sm opacity-30">No locations yet.</p>

          <div v-else class="space-y-3">
            <div
              v-for="loc in locations"
              :key="loc.id"
              class="rounded-xl border border-white/10 bg-white/[0.03] p-3 space-y-3"
            >
              <div class="flex items-start justify-between gap-3">
                <div>
                  <p class="text-sm font-semibold">{{ loc.name }}</p>
                  <p class="text-xs opacity-40">{{ loc.address || '—' }}</p>
                </div>
                <span
                  class="text-[10px] px-2 py-0.5 rounded-full border"
                  :class="
                    getLocationForm(loc.id).is_active
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : 'bg-white/5 text-white/50 border-white/15'
                  "
                >
                  {{ getLocationForm(loc.id).is_active ? 'Active' : 'Inactive' }}
                </span>
              </div>

              <div class="grid grid-cols-3 gap-2">
                <button
                  @click="togglePolicySwitch(loc.id, 'is_active')"
                  class="text-xs px-2 py-1.5 rounded-lg border transition"
                  :class="
                    getLocationForm(loc.id).is_active
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : 'bg-white/5 text-white/60 border-white/15'
                  "
                >
                  Active
                </button>
                <button
                  @click="togglePolicySwitch(loc.id, 'auto_checkin_enabled')"
                  class="text-xs px-2 py-1.5 rounded-lg border transition"
                  :class="
                    getLocationForm(loc.id).auto_checkin_enabled
                      ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                      : 'bg-white/5 text-white/60 border-white/15'
                  "
                >
                  Auto In
                </button>
                <button
                  @click="togglePolicySwitch(loc.id, 'auto_checkout_enabled')"
                  class="text-xs px-2 py-1.5 rounded-lg border transition"
                  :class="
                    getLocationForm(loc.id).auto_checkout_enabled
                      ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                      : 'bg-white/5 text-white/60 border-white/15'
                  "
                >
                  Auto Out
                </button>
              </div>

              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="block text-[10px] opacity-40 mb-1">Min stay (min)</label>
                  <input
                    v-model.number="getLocationForm(loc.id).minimum_stay_minutes"
                    type="number"
                    min="0"
                    max="60"
                    class="w-full text-xs px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 focus:outline-none focus:border-violet-400/50"
                  />
                </div>
                <div>
                  <label class="block text-[10px] opacity-40 mb-1">Auto out after (hours)</label>
                  <input
                    v-model.number="getLocationForm(loc.id).auto_checkout_after_hours"
                    type="number"
                    min="1"
                    max="24"
                    class="w-full text-xs px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 focus:outline-none focus:border-violet-400/50"
                  />
                </div>
              </div>

              <div>
                <p class="text-[10px] opacity-40 mb-1.5">Attendance methods</p>
                <div class="flex flex-wrap gap-1.5">
                  <button
                    v-for="option in METHOD_OPTIONS"
                    :key="`${loc.id}-${option.value}`"
                    @click="toggleLocationMethod(loc.id, option.value)"
                    class="text-[10px] px-2.5 py-1 rounded-full border transition"
                    :class="
                      getLocationForm(loc.id).methods.includes(option.value)
                        ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                        : 'bg-white/5 text-white/60 border-white/15'
                    "
                  >
                    {{ option.label }}
                  </button>
                </div>
              </div>

              <div v-if="getLocationForm(loc.id).methods.includes('gps_wifi')" class="space-y-2">
                <div class="flex items-center justify-between">
                  <p class="text-[10px] opacity-40">WiFi networks</p>
                  <button
                    @click="addLocationWifi(loc.id)"
                    class="text-[10px] px-2 py-1 rounded-lg bg-white/5 border border-white/15 hover:bg-white/10 transition"
                  >
                    + Add WiFi
                  </button>
                </div>

                <div
                  v-for="(wifi, idx) in getLocationForm(loc.id).wifi_networks"
                  :key="`${loc.id}-wifi-${idx}`"
                  class="grid grid-cols-[1fr_1fr_auto] gap-2"
                >
                  <input
                    v-model="wifi.ssid"
                    placeholder="SSID"
                    class="text-xs px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 focus:outline-none focus:border-violet-400/50"
                  />
                  <input
                    v-model="wifi.bssid"
                    placeholder="BSSID"
                    class="text-xs px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 focus:outline-none focus:border-violet-400/50"
                  />
                  <button
                    @click="removeLocationWifi(loc.id, idx)"
                    class="text-xs px-2 py-1.5 rounded-lg bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div class="flex justify-end">
                <button
                  @click="saveLocationPolicy(loc.id)"
                  :disabled="policySavingId === loc.id"
                  class="text-xs px-3 py-1.5 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 text-violet-300 border border-violet-500/30 transition disabled:opacity-40"
                >
                  {{ policySavingId === loc.id ? 'Saving…' : 'Save Policy' }}
                </button>
              </div>
            </div>
          </div>

          <p
            v-if="policyError"
            class="mt-3 text-xs text-red-300 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2"
          >
            {{ policyError }}
          </p>
          <p
            v-if="policySuccess"
            class="mt-3 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2"
          >
            {{ policySuccess }}
          </p>
        </div>
        <div class="glass-card rounded-2xl p-5">
          <h3 class="font-semibold mb-3 flex items-center gap-2">
            <svg
              class="w-4 h-4 opacity-50"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z"
              />
            </svg>
            Departments ({{ company.departments?.length ?? 0 }})
          </h3>
          <ul class="space-y-2">
            <li
              v-for="dept in company.departments"
              :key="dept.id"
              class="text-sm flex items-center gap-2 opacity-70"
            >
              <div class="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0"></div>
              {{ dept.name }}
            </li>
            <li v-if="!company.departments?.length" class="text-sm opacity-30">
              No departments yet.
            </li>
          </ul>
        </div>
      </div>
    </template>

    <!-- Modals -->
    <CompanyFormModal v-model="showEdit" :edit-data="company" @saved="refresh" />
    <CompanyPlanModal v-model="showPlan" :company="company" @saved="refresh" />
    <ConfirmDialog
      v-model="showSuspend"
      title="Suspend Company"
      :message="`Suspend ${company?.name}? All users will be force-logged out.`"
      confirm-label="Suspend"
      variant="warning"
      @confirm="doSuspend"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCompanyDetail } from '@/composables/superadmin/useCompanyDetail'
import { companiesAPI } from '@/api/superadmin/companies.api'
import StatCard from '@/components/superadmin/shared/StatCard.vue'
import SuperAdminBadge from '@/components/superadmin/shared/SuperAdminBadge.vue'
import CompanyFormModal from '@/components/superadmin/company/CompanyFormModal.vue'
import CompanyPlanModal from '@/components/superadmin/company/CompanyPlanModal.vue'
import ConfirmDialog from '@/components/superadmin/shared/ConfirmDialog.vue'

const route = useRoute()
const router = useRouter()
const id = Number(route.params.id)
const { company, loading, fetchCompany } = useCompanyDetail()

const showEdit = ref(false)
const showPlan = ref(false)
const showSuspend = ref(false)

const METHOD_OPTIONS = [
  { value: 'auto_geofence', label: 'Auto Geofence' },
  { value: 'gps', label: 'GPS' },
  { value: 'gps_wifi', label: 'GPS + WiFi' },
  { value: 'qr', label: 'QR' },
  { value: 'manual', label: 'Manual' },
] as const

type LocationPolicyForm = {
  is_active: boolean
  auto_checkin_enabled: boolean
  auto_checkout_enabled: boolean
  minimum_stay_minutes: number
  auto_checkout_after_hours: number
  methods: string[]
  wifi_networks: Array<{ ssid: string; bssid: string }>
}

const locations = ref<Array<{
  id: number
  name: string
  address?: string | null
  is_active?: boolean
  auto_checkin_enabled?: boolean
  auto_checkout_enabled?: boolean
  minimum_stay_minutes?: number
  auto_checkout_after_hours?: number
  enabled_methods?: Array<{ method: string; is_enabled?: boolean }>
  wifi_networks?: Array<{ ssid: string; bssid?: string | null }>
}>>([])
const locationForms = ref<Record<number, LocationPolicyForm>>({})
const locationsLoading = ref(false)
const policySavingId = ref<number | null>(null)
const policyError = ref('')
const policySuccess = ref('')

function createPolicyForm(location: {
  is_active?: boolean
  auto_checkin_enabled?: boolean
  auto_checkout_enabled?: boolean
  minimum_stay_minutes?: number
  auto_checkout_after_hours?: number
  enabled_methods?: Array<{ method: string; is_enabled?: boolean }>
  wifi_networks?: Array<{ ssid: string; bssid?: string | null }>
}): LocationPolicyForm {
  const methods = (location.enabled_methods ?? []).map((m) => m.method)

  return {
    is_active: location.is_active ?? false,
    auto_checkin_enabled: location.auto_checkin_enabled ?? true,
    auto_checkout_enabled: location.auto_checkout_enabled ?? true,
    minimum_stay_minutes: location.minimum_stay_minutes ?? 5,
    auto_checkout_after_hours: location.auto_checkout_after_hours ?? 12,
    methods: methods.length ? methods : ['auto_geofence'],
    wifi_networks: (location.wifi_networks ?? []).map((w) => ({
      ssid: w.ssid,
      bssid: w.bssid ?? '',
    })),
  }
}

async function fetchLocations() {
  if (!Number.isFinite(id) || id <= 0) return
  locationsLoading.value = true
  policyError.value = ''
  try {
    const res = await companiesAPI.listLocations(id)
    locations.value = res.data

    const formMap: Record<number, LocationPolicyForm> = {}
    for (const location of locations.value) {
      formMap[location.id] = createPolicyForm(location)
    }
    locationForms.value = formMap
  } catch (e: unknown) {
    policyError.value =
      (e as { response?: { data?: { message?: string } } })?.response?.data?.message ??
      'Failed to load company locations.'
  } finally {
    locationsLoading.value = false
  }
}

function getLocationForm(locationId: number): LocationPolicyForm {
  if (!locationForms.value[locationId]) {
    locationForms.value[locationId] = {
      is_active: false,
      auto_checkin_enabled: true,
      auto_checkout_enabled: true,
      minimum_stay_minutes: 5,
      auto_checkout_after_hours: 12,
      methods: ['auto_geofence'],
      wifi_networks: [],
    }
  }

  return locationForms.value[locationId]
}

function togglePolicySwitch(
  locationId: number,
  key: 'is_active' | 'auto_checkin_enabled' | 'auto_checkout_enabled',
) {
  const form = getLocationForm(locationId)
  form[key] = !form[key]
}

function toggleLocationMethod(locationId: number, method: string) {
  const form = getLocationForm(locationId)
  if (form.methods.includes(method)) {
    if (form.methods.length === 1) return
    form.methods = form.methods.filter((m) => m !== method)
    return
  }

  form.methods = [...form.methods, method]
}

function addLocationWifi(locationId: number) {
  getLocationForm(locationId).wifi_networks.push({ ssid: '', bssid: '' })
}

function removeLocationWifi(locationId: number, index: number) {
  getLocationForm(locationId).wifi_networks.splice(index, 1)
}

async function saveLocationPolicy(locationId: number) {
  if (!Number.isFinite(id) || id <= 0) return

  const form = getLocationForm(locationId)
  policySavingId.value = locationId
  policyError.value = ''
  policySuccess.value = ''

  try {
    await companiesAPI.updateLocationPolicy(id, locationId, {
      is_active: form.is_active,
      auto_checkin_enabled: form.auto_checkin_enabled,
      auto_checkout_enabled: form.auto_checkout_enabled,
      minimum_stay_minutes: form.minimum_stay_minutes,
      auto_checkout_after_hours: form.auto_checkout_after_hours,
      methods: form.methods,
      wifi_networks: form.wifi_networks
        .map((network) => ({
          ssid: (network.ssid || '').trim(),
          bssid: (network.bssid || '').trim() || null,
        }))
        .filter((network) => network.ssid.length > 0),
    })

    await fetchLocations()
    refresh()
    policySuccess.value = 'Location policy updated successfully.'
  } catch (e: unknown) {
    policyError.value =
      (e as { response?: { data?: { message?: string } } })?.response?.data?.message ??
      'Failed to update location policy.'
  } finally {
    policySavingId.value = null
  }
}

function refresh() {
  fetchCompany(id)
  fetchLocations()
}

async function doSuspend() {
  if (!company.value) return
  await companiesAPI.suspend(company.value.id)
  showSuspend.value = false
  refresh()
}

async function doActivate() {
  if (!company.value) return
  await companiesAPI.activate(company.value.id)
  refresh()
}

onMounted(() => {
  fetchCompany(id)
  fetchLocations()
})
</script>
