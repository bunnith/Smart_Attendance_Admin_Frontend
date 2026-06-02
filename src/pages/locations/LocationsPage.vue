<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl font-bold">Locations</h1>
        <p class="text-sm opacity-50 mt-1">Manage office locations and geofencing for attendance</p>
      </div>
      <button
        @click="openAddModal"
        class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 text-white text-sm font-medium shadow-lg hover:shadow-emerald-600/30 transition-all flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Add Location
      </button>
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
            <div class="w-7 h-7 rounded-lg bg-white/10" />
            <div class="w-7 h-7 rounded-lg bg-white/10" />
          </div>
        </div>
        <div class="h-4 bg-white/10 rounded w-2/3" />
        <div class="h-3 bg-white/10 rounded w-1/2" />
        <div class="h-3 bg-white/10 rounded w-full" />
      </div>
    </div>

    <!-- Empty State -->
    <div
      v-else-if="!loading && !locations.length"
      class="glass-card rounded-2xl flex flex-col items-center gap-3 py-16 text-center"
    >
      <div
        class="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-green-600/20 flex items-center justify-center"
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
            d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
          />
        </svg>
      </div>
      <p class="text-sm opacity-40">No locations added yet.</p>
      <button
        @click="openAddModal"
        class="mt-1 text-sm text-emerald-400 hover:text-emerald-300 transition"
      >
        Add your first location →
      </button>
    </div>

    <!-- Location Cards Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="loc in locations"
        :key="loc.id"
        class="glass-card rounded-2xl p-5 transition-all"
        :class="
          loc.is_default
            ? 'border border-emerald-500/30 hover:border-emerald-500/50'
            : 'hover:border hover:border-white/20'
        "
      >
        <!-- Card Header -->
        <div class="flex items-start justify-between mb-3">
          <div class="flex items-center gap-2">
            <!-- Icon -->
            <div
              class="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shrink-0"
            >
              <svg
                class="w-5 h-5 text-white"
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

            <!-- Default badge -->
            <span
              v-if="loc.is_default"
              class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-medium"
            >
              Default
            </span>
          </div>

          <!-- Action buttons -->
          <div class="flex gap-1 shrink-0">
            <button
              @click="editLoc(loc)"
              class="p-1.5 rounded-lg bg-white/10 hover:bg-yellow-500/30 transition"
              title="Edit location"
            >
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
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z"
                />
              </svg>
            </button>

            <!--
              Delete button — disabled for default locations.
              Default = seeded by Super Admin during company setup.
              You can EDIT it but cannot DELETE it.
            -->
            <button
              @click="confirmDeleteLoc(loc)"
              :disabled="loc.is_default"
              class="p-1.5 rounded-lg transition"
              :class="
                loc.is_default
                  ? 'bg-white/5 opacity-25 cursor-not-allowed'
                  : 'bg-white/10 hover:bg-red-500/30'
              "
              :title="
                loc.is_default
                  ? 'Default location cannot be deleted — edit coordinates instead'
                  : 'Delete location'
              "
            >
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
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
          </div>
        </div>

        <!-- Name & Address -->
        <h3 class="font-semibold text-base leading-tight">{{ loc.name }}</h3>
        <p class="text-sm opacity-50 mt-1 truncate">{{ loc.address || '—' }}</p>

        <!-- Coords & Status row -->
        <div class="flex items-center flex-wrap gap-3 mt-3 text-xs opacity-40">
          <span>Lat: {{ loc.latitude }}</span>
          <span>Lng: {{ loc.longitude }}</span>
          <span>Radius: {{ loc.radius }}m</span>
          <span
            class="opacity-100 font-medium"
            :class="loc.is_active ? 'text-emerald-400' : 'text-red-400'"
          >
            {{ loc.is_active ? 'Active' : 'Inactive' }}
          </span>
        </div>

        <!-- Methods pills -->
        <div v-if="loc.enabled_methods?.length" class="flex flex-wrap gap-1.5 mt-3">
          <span
            v-for="m in loc.enabled_methods"
            :key="m.method"
            class="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 font-mono"
          >
            {{ m.method }}
          </span>
        </div>

        <!-- Default location hint -->
        <div
          v-if="loc.is_default"
          class="mt-3 px-3 py-2 rounded-lg bg-emerald-500/5 border border-emerald-500/15 flex items-start gap-2"
        >
          <svg
            class="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
            />
          </svg>
          <p class="text-[10px] text-emerald-300/60 leading-relaxed">
            Default office location. You can update coordinates but cannot delete it.
          </p>
        </div>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════
        Add / Edit Modal (inline — keeps your original pattern)
    ══════════════════════════════════════════════════ -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="showModal = false" />

          <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 scale-95"
            enter-to-class="opacity-100 scale-100"
          >
            <div v-if="showModal" class="glass-card rounded-2xl p-6 w-full max-w-md relative z-10">
              <!-- Modal Header -->
              <div class="flex items-center justify-between mb-5">
                <h3 class="text-lg font-bold">
                  {{ editingLoc ? 'Edit Location' : 'Add Location' }}
                </h3>
                <!-- Default badge in modal header -->
                <span
                  v-if="editingLoc?.is_default"
                  class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                >
                  Default
                </span>
                <button
                  v-else
                  @click="showModal = false"
                  class="p-1.5 rounded-lg hover:bg-white/10 transition opacity-50 hover:opacity-100"
                >
                  <svg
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

              <!-- Default location info banner -->
              <div
                v-if="editingLoc?.is_default"
                class="mb-4 px-3 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-2"
              >
                <svg
                  class="w-4 h-4 text-emerald-400 mt-0.5 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
                  />
                </svg>
                <p class="text-xs text-emerald-300/80 leading-relaxed">
                  This is your default office location set up during onboarding. You can update the
                  coordinates, name, and radius to match your actual office.
                </p>
              </div>

              <form @submit.prevent="saveLoc" class="space-y-3">
                <div>
                  <label class="block text-xs font-medium mb-1 opacity-60">Name *</label>
                  <input
                    v-model="form.name"
                    required
                    placeholder="e.g. Head Office"
                    class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm focus:border-emerald-500/50 transition"
                  />
                </div>

                <div>
                  <label class="block text-xs font-medium mb-1 opacity-60">Address</label>
                  <input
                    v-model="form.address"
                    placeholder="e.g. #123 Norodom Blvd, Phnom Penh"
                    class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm focus:border-emerald-500/50 transition"
                  />
                </div>

                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="block text-xs font-medium mb-1 opacity-60">Latitude *</label>
                    <input
                      v-model.number="form.latitude"
                      type="number"
                      step="any"
                      required
                      placeholder="11.5564"
                      class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm focus:border-emerald-500/50 transition"
                    />
                  </div>
                  <div>
                    <label class="block text-xs font-medium mb-1 opacity-60">Longitude *</label>
                    <input
                      v-model.number="form.longitude"
                      type="number"
                      step="any"
                      required
                      placeholder="104.9282"
                      class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm focus:border-emerald-500/50 transition"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-medium mb-1 opacity-60">Radius (meters) *</label>
                  <input
                    v-model.number="form.radius"
                    type="number"
                    min="10"
                    max="1000"
                    required
                    placeholder="50"
                    class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm focus:border-emerald-500/50 transition"
                  />
                </div>

                <div class="rounded-xl bg-violet-500/10 border border-violet-500/20 px-4 py-3 space-y-2">
                  <p class="text-xs text-violet-200/90 font-medium">
                    Attendance Policy Managed by Super Admin (Read-only)
                  </p>
                  <p class="text-[11px] text-violet-200/70">
                    Admin can view policy below but cannot edit it from this page.
                  </p>

                  <div v-if="editingLoc" class="space-y-2">
                    <div class="grid grid-cols-2 gap-2 text-[11px] text-violet-100/80">
                      <div class="rounded-lg bg-white/[0.03] border border-white/10 px-2.5 py-2">
                        <p class="opacity-60">Location Status</p>
                        <p class="mt-0.5 font-medium">{{ editingLoc.is_active ? 'Active' : 'Inactive' }}</p>
                      </div>
                      <div class="rounded-lg bg-white/[0.03] border border-white/10 px-2.5 py-2">
                        <p class="opacity-60">Auto Check-in</p>
                        <p class="mt-0.5 font-medium">
                          {{ editingLoc.auto_checkin_enabled ? 'Enabled' : 'Disabled' }}
                        </p>
                      </div>
                      <div class="rounded-lg bg-white/[0.03] border border-white/10 px-2.5 py-2">
                        <p class="opacity-60">Auto Checkout</p>
                        <p class="mt-0.5 font-medium">
                          {{ editingLoc.auto_checkout_enabled ? 'Enabled' : 'Disabled' }}
                        </p>
                      </div>
                      <div class="rounded-lg bg-white/[0.03] border border-white/10 px-2.5 py-2">
                        <p class="opacity-60">Min Stay</p>
                        <p class="mt-0.5 font-medium">
                          {{ editingLoc.minimum_stay_minutes ?? 5 }} minutes
                        </p>
                      </div>
                      <div class="rounded-lg bg-white/[0.03] border border-white/10 px-2.5 py-2 col-span-2">
                        <p class="opacity-60">Auto Checkout After</p>
                        <p class="mt-0.5 font-medium">
                          {{ editingLoc.auto_checkout_after_hours ?? 12 }} hours
                        </p>
                      </div>
                    </div>

                    <div>
                      <p class="text-[11px] text-violet-200/70 mb-1">Attendance methods</p>
                      <div class="flex flex-wrap gap-1.5">
                        <span
                          v-for="method in getEnabledMethods(editingLoc)"
                          :key="method"
                          class="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10"
                        >
                          {{ formatMethodLabel(method) }}
                        </span>
                        <span
                          v-if="!getEnabledMethods(editingLoc).length"
                          class="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 opacity-70"
                        >
                          Auto Geofence
                        </span>
                      </div>
                    </div>

                    <div v-if="hasGpsWifiMethod(editingLoc)" class="space-y-1">
                      <p class="text-[11px] text-violet-200/70">Allowed WiFi Networks</p>
                      <div
                        v-if="editingLoc.wifi_networks?.length"
                        class="space-y-1"
                      >
                        <div
                          v-for="(wifi, idx) in editingLoc.wifi_networks"
                          :key="`readonly-wifi-${idx}`"
                          class="text-[10px] px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-violet-100/80"
                        >
                          {{ wifi.ssid }}
                          <span v-if="wifi.bssid" class="opacity-60"> · {{ wifi.bssid }}</span>
                        </div>
                      </div>
                      <p
                        v-else
                        class="text-[10px] px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-violet-100/60"
                      >
                        No WiFi networks configured.
                      </p>
                    </div>
                  </div>
                </div>

                <!-- Form error -->
                <p
                  v-if="formError"
                  class="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2"
                >
                  {{ formError }}
                </p>

                <div class="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    @click="showModal = false"
                    class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    :disabled="saving"
                    class="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-500 transition shadow-lg disabled:opacity-50"
                  >
                    {{ saving ? 'Saving…' : editingLoc ? 'Update' : 'Create' }}
                  </button>
                </div>
              </form>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>

    <!-- ══════════════════════════════════════════════════
         Delete Confirmation Modal
    ══════════════════════════════════════════════════ -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="showDeleteConfirm"
          class="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            class="absolute inset-0 bg-black/60 backdrop-blur-sm"
            @click="showDeleteConfirm = false"
          />

          <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 scale-95"
            enter-to-class="opacity-100 scale-100"
          >
            <div
              v-if="showDeleteConfirm"
              class="glass-card rounded-2xl p-6 w-full max-w-sm relative z-10"
            >
              <!-- Warning icon -->
              <div
                class="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4 mx-auto"
              >
                <svg
                  class="w-6 h-6 text-red-400"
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
              </div>

              <h3 class="text-base font-bold text-center mb-1">Delete Location</h3>
              <p class="text-sm opacity-50 text-center mb-5">
                Are you sure you want to delete
                <span class="text-white opacity-100 font-medium">{{ deletingLoc?.name }}</span
                >? This cannot be undone.
              </p>

              <div class="flex gap-3">
                <button
                  @click="showDeleteConfirm = false"
                  class="flex-1 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
                >
                  Cancel
                </button>
                <button
                  @click="doDelete"
                  :disabled="saving"
                  class="flex-1 py-2.5 rounded-xl bg-red-600 text-white text-sm font-medium hover:bg-red-500 transition disabled:opacity-50"
                >
                  {{ saving ? 'Deleting…' : 'Delete' }}
                </button>
              </div>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { locationAPI, type LocationPayload, type OfficeLocation } from '@/api/admin/locations.api'


const locations = ref<OfficeLocation[]>([])
const loading = ref(false)
const saving = ref(false)
const error = ref('')
const successMsg = ref('')
const formError = ref('')

// Add/Edit modal
const showModal = ref(false)
const editingLoc = ref<OfficeLocation | null>(null)
const form = reactive({
  name: '',
  address: '',
  latitude: 0,
  longitude: 0,
  radius: 50,
})

// Delete confirm modal
const showDeleteConfirm = ref(false)
const deletingLoc = ref<OfficeLocation | null>(null)

// ─── Helpers ─────────────────────────────────────────────────────────────────

function clearMessages() {
  error.value = ''
  successMsg.value = ''
  formError.value = ''
}

function resetForm() {
  Object.assign(form, {
    name: '',
    address: '',
    latitude: 0,
    longitude: 0,
    radius: 50,
  })
}

function formatMethodLabel(method: string): string {
  switch (method) {
    case 'auto_geofence':
      return 'Auto Geofence'
    case 'gps_wifi':
      return 'GPS + WiFi'
    case 'gps':
      return 'GPS'
    case 'qr':
      return 'QR'
    case 'manual':
      return 'Manual'
    default:
      return method
  }
}

function getEnabledMethods(location: OfficeLocation): string[] {
  return (location.enabled_methods || [])
    .filter((method) => method.is_enabled !== false)
    .map((method) => method.method)
}

function hasGpsWifiMethod(location: OfficeLocation): boolean {
  return getEnabledMethods(location).includes('gps_wifi')
}

function showSuccess(msg: string) {
  successMsg.value = msg
  setTimeout(() => {
    successMsg.value = ''
  }, 4000)
}

// ─── Load ─────────────────────────────────────────────────────────────────────

async function loadLocations() {
  loading.value = true
  error.value = ''
  try {
    const res = await locationAPI.getAll()
    locations.value = res.data.data || res.data || []
  } catch {
    error.value = 'Failed to load locations. Please refresh.'
  } finally {
    loading.value = false
  }
}

// ─── Add / Edit ───────────────────────────────────────────────────────────────

function openAddModal() {
  editingLoc.value = null
  resetForm()
  clearMessages()
  showModal.value = true
}

function editLoc(loc: OfficeLocation) {
  editingLoc.value = loc
  Object.assign(form, {
    name: loc.name,
    address: loc.address ?? '',
    latitude: loc.latitude,
    longitude: loc.longitude,
    radius: loc.radius,
  })
  clearMessages()
  showModal.value = true
}

async function saveLoc() {
  saving.value = true
  formError.value = ''
  try {
    const payload: LocationPayload = {
      name: form.name,
      address: form.address,
      latitude: form.latitude,
      longitude: form.longitude,
      radius: form.radius,
    }

    if (editingLoc.value) {
      const locationId = editingLoc.value.id

      const updatePayload: Partial<LocationPayload> = {
        name: payload.name,
        address: payload.address,
        latitude: payload.latitude,
        longitude: payload.longitude,
        radius: payload.radius,
      }

      await locationAPI.update(locationId, updatePayload)
      showSuccess(`"${form.name}" updated successfully.`)
    } else {
      await locationAPI.create(payload)
      showSuccess(`"${form.name}" created successfully.`)
    }
    showModal.value = false
    await loadLocations()
  } catch (e: unknown) {
    formError.value = e instanceof Error ? e.message : 'Failed to save location.'
  } finally {
    saving.value = false
  }
}

// ─── Delete ───────────────────────────────────────────────────────────────────

function confirmDeleteLoc(loc: OfficeLocation) {
  // Guard: default locations cannot be deleted — backend also enforces this
  if (loc.is_default) return
  deletingLoc.value = loc
  showDeleteConfirm.value = true
}

async function doDelete() {
  if (!deletingLoc.value) return
  saving.value = true
  try {
    await locationAPI.delete(deletingLoc.value.id)
    showSuccess(`"${deletingLoc.value.name}" deleted.`)
    showDeleteConfirm.value = false
    deletingLoc.value = null
    await loadLocations()
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to delete location.'
    showDeleteConfirm.value = false
  } finally {
    saving.value = false
  }
}

// ─── Init ─────────────────────────────────────────────────────────────────────

onMounted(loadLocations)
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
