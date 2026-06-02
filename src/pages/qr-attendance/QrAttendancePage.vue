<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl font-bold">QR Attendance</h1>
        <p class="text-sm opacity-50 mt-1">
          Generate and manage QR codes for employee check-in/check-out at each location
        </p>
      </div>
    </div>

    <!-- Feedback Messages -->
    <transition name="fade">
      <div
        v-if="error"
        class="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400"
      >
        <svg
          class="w-4 h-4 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
          />
        </svg>
        {{ error }}
      </div>
    </transition>

    <transition name="fade">
      <div
        v-if="successMsg"
        class="flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400"
      >
        <svg
          class="w-4 h-4 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          />
        </svg>
        {{ successMsg }}
      </div>
    </transition>

    <!-- Loading skeleton -->
    <div
      v-if="loading && !locations.length"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <div v-for="i in 3" :key="i" class="glass-card rounded-2xl p-5 animate-pulse space-y-3">
        <div class="flex items-start justify-between">
          <div class="w-10 h-10 rounded-xl bg-white/10" />
          <div class="flex gap-1">
            <div class="w-20 h-8 rounded-lg bg-white/10" />
          </div>
        </div>
        <div class="h-4 bg-white/10 rounded w-2/3" />
        <div class="h-3 bg-white/10 rounded w-1/2" />
      </div>
    </div>

    <!-- Empty State -->
    <div
      v-else-if="!loading && !locations.length"
      class="glass-card rounded-2xl flex flex-col items-center gap-3 py-16 text-center"
    >
      <div
        class="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-600/20 flex items-center justify-center"
      >
        <svg
          class="w-6 h-6 opacity-40"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"
          />
        </svg>
      </div>
      <div>
        <h3 class="text-lg font-semibold mb-1">No Locations Found</h3>
        <p class="text-sm opacity-50 max-w-xs">
          Add locations first to generate QR codes for employee attendance.
        </p>
      </div>
      <router-link
        to="/locations"
        class="mt-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium shadow-lg hover:shadow-violet-600/30 transition-all flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Add Location
      </router-link>
    </div>

    <!-- Locations List -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="location in locations"
        :key="location.id"
        class="glass-card rounded-2xl p-5 hover:bg-white/[0.08] transition-all duration-200"
      >
        <div class="flex items-start justify-between gap-3">
          <!-- Location Icon -->
          <div
            class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            :class="location.is_active ? 'bg-emerald-500/20' : 'bg-gray-500/20'"
          >
            <svg
              class="w-5 h-5"
              :class="location.is_active ? 'text-emerald-400' : 'text-gray-400'"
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
          </div>

          <!-- QR Status Badge -->
          <div
            v-if="location.active_qr_code"
            class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium"
            :class="'bg-emerald-500/15 text-emerald-400'"
          >
            <div class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
            QR Active
          </div>
          <div
            v-else
            class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-amber-500/15 text-amber-400"
          >
            No QR
          </div>
        </div>

        <!-- Location Details -->
        <div class="mt-3">
          <h3 class="font-semibold text-base">{{ location.name }}</h3>
          <p v-if="location.address" class="text-xs opacity-50 mt-0.5 line-clamp-1">
            {{ location.address }}
          </p>
        </div>

        <!-- Location Meta -->
        <div class="flex items-center gap-3 mt-3 text-xs opacity-40">
          <span class="flex items-center gap-1">
            <svg
              class="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z"
              />
            </svg>
            {{ location.radius }}m radius
          </span>
          <span
            class="flex items-center gap-1"
            :class="location.is_active ? 'text-emerald-400 opacity-100' : 'text-gray-400'"
          >
            <div
              class="w-1.5 h-1.5 rounded-full"
              :class="location.is_active ? 'bg-emerald-400' : 'bg-gray-400'"
            ></div>
            {{ location.is_active ? 'Active' : 'Inactive' }}
          </span>
        </div>

        <!-- Actions -->
        <div class="flex gap-2 mt-4 pt-4 border-t border-white/10">
          <button
            @click="showQrModal(location)"
            class="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
            :class="
              location.active_qr_code
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/25 hover:shadow-violet-600/40'
                : 'bg-white/10 hover:bg-white/15 border border-white/15'
            "
          >
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"
              />
            </svg>
            {{ location.active_qr_code ? 'Show QR' : 'Generate QR' }}
          </button>
          <button
            v-if="location.active_qr_code"
            @click="revokeQr(location)"
            :disabled="revoking === location.id"
            class="px-3 py-2.5 rounded-xl text-sm font-medium bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-all disabled:opacity-50"
            title="Revoke QR Code"
          >
            <svg
              v-if="revoking === location.id"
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
            <svg
              v-else
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- QR Display Modal -->
    <QrDisplayModal
      :visible="qrModalVisible"
      :location-id="selectedLocation?.id || 0"
      :location-name="selectedLocation?.name || ''"
      :initial-qr-token="selectedLocation?.active_qr_code?.qr_token || null"
      @close="qrModalVisible = false"
      @generated="onQrGenerated"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { qrAttendanceAPI, type LocationWithQr } from '@/api/admin/qr-attendance.api'
import QrDisplayModal from '@/components/qr/QrDisplayModal.vue'

const loading = ref(false)
const error = ref('')
const successMsg = ref('')
const locations = ref<LocationWithQr[]>([])
const revoking = ref<number | null>(null)

// Modal state
const qrModalVisible = ref(false)
const selectedLocation = ref<LocationWithQr | null>(null)

async function fetchLocations() {
  loading.value = true
  error.value = ''
  try {
    const res = await qrAttendanceAPI.getLocations()
    locations.value = res.data
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Failed to load locations'
    console.error('Failed to load locations:', err)
  } finally {
    loading.value = false
  }
}

function showQrModal(location: LocationWithQr) {
  selectedLocation.value = location
  qrModalVisible.value = true
}

function onQrGenerated(token: string) {
  // Update the location's QR code in the list
  if (selectedLocation.value) {
    const idx = locations.value.findIndex((l) => l.id === selectedLocation.value!.id)
    if (idx !== -1) {
      locations.value[idx] = {
        ...locations.value[idx],
        active_qr_code: {
          id: 0,
          location_id: selectedLocation.value.id,
          qr_token: token,
          is_active: true,
          expires_at: null,
          created_at: new Date().toISOString(),
        },
      }
    }
  }
  showSuccess('QR code generated successfully')
}

async function revokeQr(location: LocationWithQr) {
  if (
    !confirm(
      `Are you sure you want to revoke the QR code for "${location.name}"? Employees will no longer be able to check in using this QR code.`,
    )
  ) {
    return
  }

  revoking.value = location.id
  error.value = ''
  try {
    await qrAttendanceAPI.revokeQr(location.id)
    // Update local state
    const idx = locations.value.findIndex((l) => l.id === location.id)
    if (idx !== -1) {
      locations.value[idx] = {
        ...locations.value[idx],
        active_qr_code: null,
      }
    }
    showSuccess('QR code revoked successfully')
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Failed to revoke QR code'
    console.error('Failed to revoke QR:', err)
  } finally {
    revoking.value = null
  }
}

function showSuccess(msg: string) {
  successMsg.value = msg
  setTimeout(() => {
    successMsg.value = ''
  }, 3000)
}

onMounted(() => {
  fetchLocations()
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
