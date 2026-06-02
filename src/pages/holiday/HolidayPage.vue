<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl font-bold">Holiday Management</h1>
        <p class="text-sm opacity-50 mt-1">Generate → Review → Confirm → Lock</p>
      </div>
      <div class="flex gap-2 flex-wrap">
        <!-- Generate Button -->
        <button
          @click="showGenerateModal = true"
          class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-medium shadow-lg hover:shadow-blue-600/30 transition-all flex items-center gap-2"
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
              d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z"
            />
          </svg>
          Generate
        </button>
        <!-- Add Button -->
        <button
          @click="hasLocked && !approvedUnlockRequest ? showLockedAlert() : openAddModal()"
          class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 text-white text-sm font-medium shadow-lg hover:shadow-orange-600/30 transition-all flex items-center gap-2"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add New
        </button>
      </div>
    </div>

    <!-- Workflow Status Bar -->
    <div class="glass-card rounded-2xl p-4">
      <div class="flex items-center gap-2 flex-wrap">
        <span class="text-sm font-medium opacity-60 mr-2">Year {{ selectedYear }} Status:</span>
        <span
          v-for="(step, i) in workflowSteps"
          :key="i"
          :class="step.active ? step.activeClass : 'bg-white/10 text-white/40'"
          class="px-3 py-1 rounded-lg text-xs font-medium flex items-center gap-1"
        >
          <span>{{ step.icon }}</span> {{ step.label }}
        </span>

        <div class="ml-auto flex gap-2 flex-wrap">
          <button
            v-if="canConfirm"
            @click="confirmYear"
            class="px-4 py-1.5 rounded-lg bg-green-600 hover:bg-green-500 text-white text-xs font-medium transition"
          >
            ✅ Confirm {{ selectedYear }}
          </button>
          <button
            v-if="canLock"
            @click="lockYear"
            class="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium transition"
          >
            🔒 Lock {{ selectedYear }}
          </button>
          <button
            v-if="hasLocked && !pendingUnlockRequest && !approvedUnlockRequest"
            @click="
              () => {
                unlockForm.year = selectedYear
                showUnlockRequestModal = true
              }
            "
            class="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-medium transition"
          >
            🔓 Request Unlock
          </button>
          <div v-if="pendingUnlockRequest" class="flex items-center gap-2">
            <span
              class="px-4 py-1.5 rounded-lg bg-yellow-600/30 text-yellow-300 text-xs font-medium"
            >
              ⏳ Unlock Pending Review
            </span>
            <button
              @click="cancelUnlockRequest"
              class="px-3 py-1.5 rounded-lg bg-red-600/30 hover:bg-red-600/50 text-red-300 text-xs font-medium transition"
              title="Cancel this unlock request"
            >
              ✕ Cancel
            </button>
          </div>
          <span
            v-if="approvedUnlockRequest"
            class="px-4 py-1.5 rounded-lg bg-green-600/30 text-green-300 text-xs font-medium"
          >
            ✅ Unlock Approved — You can edit now
          </span>
        </div>
      </div>
    </div>
    <!-- Locked alert toast -->
    <div
      v-if="lockedMessage"
      class="flex items-center gap-3 px-5 py-3.5 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-sm"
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
      {{ lockedMessage }}
    </div>

    <!-- Filters -->
    <div class="glass-card rounded-2xl p-5">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <!-- From Date -->
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">From Date</label>
          <input
            v-model="filters.from_date"
            type="date"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>

        <!-- To Date -->
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">To Date</label>
          <input
            v-model="filters.to_date"
            type="date"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
          />
        </div>

        <!-- Status -->
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Status</label>
          <select
            v-model="filters.status"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
          >
            <option value="" class="bg-gray-900">Select an option</option>
            <option value="generated" class="bg-gray-900">Generated</option>
            <option value="confirmed" class="bg-gray-900">Confirmed</option>
            <option value="locked" class="bg-gray-900">Locked</option>
            <option value="active" class="bg-gray-900">Active</option>
          </select>
        </div>

        <!-- Type -->
        <div>
          <label class="block text-xs font-medium mb-1 opacity-60">Type</label>
          <select
            v-model="filters.type"
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
          >
            <option value="" class="bg-gray-900">Select an option</option>
            <option value="national" class="bg-gray-900">National</option>
            <option value="observance" class="bg-gray-900">Observance</option>
            <option value="company" class="bg-gray-900">Company</option>
          </select>
        </div>
      </div>

      <!-- Search -->
      <div class="mt-4">
        <label class="block text-xs font-medium mb-1 opacity-60">Search</label>
        <div class="relative">
          <input
            v-model="filters.search"
            @keyup.enter="applyFilters"
            type="text"
            placeholder="Search holidays..."
            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm pr-10"
          />
          <svg
            class="w-4 h-4 absolute right-3 top-3 opacity-40"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </div>
      </div>

      <!-- Filter / Clear Buttons -->
      <div class="flex gap-3 mt-4">
        <button
          @click="applyFilters"
          class="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-medium transition flex items-center gap-2"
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
              d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591L15.25 12.75V18a2.25 2.25 0 0 1-1.034 1.875l-3 2A2.25 2.25 0 0 1 8.25 20v-7.25L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"
            />
          </svg>
          Filter
        </button>
        <button
          @click="clearFilters"
          class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-medium transition flex items-center gap-2"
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
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
            />
          </svg>
          Clear
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <!-- Loading state -->
      <div
        v-if="loading"
        class="absolute inset-0 flex items-center justify-center bg-black/10 z-10 rounded-2xl"
      >
        <span class="text-sm opacity-50">Loading...</span>
      </div>
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-white/10 text-left">
            <th class="px-4 py-3 font-medium opacity-60 w-10">#</th>
            <th class="px-4 py-3 font-medium opacity-60">Name</th>
            <th class="px-4 py-3 font-medium opacity-60">Date</th>
            <th class="px-4 py-3 font-medium opacity-60">Type</th>
            <th class="px-4 py-3 font-medium opacity-60">Description</th>
            <th class="px-4 py-3 font-medium opacity-60">Status</th>
            <th class="px-4 py-3 font-medium opacity-60 text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(h, idx) in holidays"
            :key="h.id"
            class="border-b border-white/5 hover:bg-white/5 transition"
          >
            <td class="px-4 py-3 opacity-50">{{ idx + 1 }}</td>
            <td class="px-4 py-3 font-medium">{{ h.name }}</td>
            <td class="px-4 py-3 opacity-70">{{ formatDate(h.date) }}</td>
            <td class="px-4 py-3">
              <span
                :class="typeClass(h.holiday_type)"
                class="px-2 py-0.5 rounded-md text-xs font-semibold capitalize"
              >
                {{
                  h.holiday_type === 'observance'
                    ? 'Observance'
                    : h.holiday_type.charAt(0).toUpperCase() + h.holiday_type.slice(1)
                }}
              </span>
            </td>
            <td class="px-4 py-3 opacity-50 text-xs">{{ h.description || '—' }}</td>
            <td class="px-4 py-3">
              <span :class="statusClass(h)" class="px-2 py-0.5 rounded-md text-xs font-semibold">
                {{ statusLabel(h) }}
              </span>
            </td>
            <td class="px-4 py-3 text-right">
              <div class="flex gap-1 justify-end">
                <button
                  v-if="!h.is_locked"
                  @click="editHoliday(h)"
                  class="p-1.5 rounded-lg bg-white/10 hover:bg-yellow-500/30 transition"
                  title="Edit"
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
                <button
                  v-if="!h.is_locked"
                  @click="deleteHoliday(h.id)"
                  class="p-1.5 rounded-lg bg-white/10 hover:bg-red-500/30 transition"
                  title="Delete"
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
                <span v-if="h.is_locked" class="text-xs opacity-40 px-2 py-1">🔒 Locked</span>
              </div>
            </td>
          </tr>
          <tr v-if="!holidays.length">
            <td colspan="7" class="text-center py-10 opacity-40 text-sm">No holidays found.</td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div
        v-if="pagination.last_page > 1"
        class="flex items-center justify-between px-4 py-3 border-t border-white/10"
      >
        <span class="text-xs opacity-50">
          Showing {{ pagination.from }}–{{ pagination.to }} of {{ pagination.total }}
        </span>
        <div class="flex gap-1">
          <button
            v-for="p in pagination.last_page"
            :key="p"
            @click="goToPage(p)"
            :class="
              p === pagination.current_page
                ? 'bg-orange-600 text-white'
                : 'bg-white/10 hover:bg-white/20'
            "
            class="w-8 h-8 rounded-lg text-xs font-medium transition"
          >
            {{ p }}
          </button>
        </div>
      </div>
    </div>

    <!-- Generate Modal -->
    <Teleport to="body">
      <div v-if="showGenerateModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="showGenerateModal = false"
        ></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-sm relative z-10">
          <h3 class="text-lg font-bold mb-1">Generate Holidays</h3>
          <p class="text-xs opacity-50 mb-4">Auto-generate Cambodian public holidays for a year.</p>
          <div>
            <label class="block text-xs font-medium mb-1 opacity-60">Year</label>
            <input
              v-model.number="generateYear"
              type="number"
              min="2020"
              max="2099"
              class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
            />
          </div>
          <div class="flex justify-end gap-3 mt-4">
            <button
              @click="showGenerateModal = false"
              class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm hover:bg-white/20 transition"
            >
              Cancel
            </button>
            <button
              @click="generateHolidays"
              class="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-500 transition"
            >
              Generate
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Add/Edit Modal -->
    <Teleport to="body">
      <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="showModal = false"></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-md relative z-10">
          <h3 class="text-lg font-bold mb-4">
            {{ editingHoliday ? 'Edit Holiday' : 'Add Holiday' }}
          </h3>
          <form @submit.prevent="saveHoliday" class="space-y-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Holiday Name</label>
              <input
                v-model="form.name"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Date</label>
              <input
                v-model="form.date"
                type="date"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Type</label>
              <select
                v-model="form.holiday_type"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
              >
                <option value="national" class="bg-gray-900">National</option>
                <option value="observance" class="bg-gray-900">Observance</option>
                <option value="company" class="bg-gray-900">Company</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Description</label>
              <textarea
                v-model="form.description"
                rows="2"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm resize-none"
              ></textarea>
            </div>
            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                @click="showModal = false"
                class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-6 py-2.5 rounded-xl bg-orange-600 text-white font-medium hover:bg-orange-500 transition"
              >
                {{ editingHoliday ? 'Update' : 'Create' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
    <!-- Unlock Request Modal -->
    <Teleport to="body">
      <div
        v-if="showUnlockRequestModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="showUnlockRequestModal = false"
        ></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-md relative z-10">
          <h3 class="text-lg font-bold mb-1">Request Holiday Unlock</h3>
          <p class="text-xs opacity-50 mb-4">
            This request will be sent to the Super Admin for review. Holidays will only be unlocked
            after approval.
          </p>
          <div class="space-y-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Year</label>
              <input
                v-model.number="unlockForm.year"
                type="number"
                min="2020"
                max="2099"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">
                Reason <span class="text-red-400">*</span>
              </label>
              <textarea
                v-model="unlockForm.reason"
                rows="4"
                placeholder="e.g. Government announced a new public holiday on 2026-07-18. Need to add it to the system."
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm resize-none"
              >
              </textarea>
              <p class="text-xs opacity-40 mt-1">
                Minimum 10 characters. Be specific about what needs to change.
              </p>
            </div>
          </div>
          <div class="flex justify-end gap-3 mt-4">
            <button
              @click="showUnlockRequestModal = false"
              class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm hover:bg-white/20 transition"
            >
              Cancel
            </button>
            <button
              @click="submitUnlockRequest"
              :disabled="unlockForm.reason.trim().length < 10"
              class="px-6 py-2.5 rounded-xl bg-red-600 text-white font-medium hover:bg-red-500 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Submit Request
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, onMounted } from 'vue'
import { watch } from 'vue'
import { holidayAPI, type Holiday } from '@/api/admin/holidays.api'
import { unlockRequestAPI, type UnlockRequest } from '@/api/admin/unlockRequests.api'

let searchTimeout: ReturnType<typeof setTimeout>
let lastSearch = ''

// State
const holidays = ref<Holiday[]>([])
const showModal = ref(false)
const showGenerateModal = ref(false)
const editingHoliday = ref<Holiday | null>(null)
const generateYear = ref(new Date().getFullYear())
const selectedYear = ref(new Date().getFullYear())
const showUnlockRequestModal = ref(false)
const unlockRequests = ref<UnlockRequest[]>([])
const loading = ref(false)
const lockedMessage = ref('')

const pagination = reactive({
  current_page: 1,
  last_page: 1,
  from: 0,
  to: 0,
  total: 0,
})

const currentYear = new Date().getFullYear()
const filters = reactive({
  from_date: `${currentYear}-01-01`,
  to_date: `${currentYear}-12-31`,
  status: '',
  type: '',
  search: '',
})

watch(
  () => filters.search,
  (newVal) => {
    clearTimeout(searchTimeout)

    searchTimeout = setTimeout(() => {
      // Avoid useless API calls.
      if (newVal.trim().length === 0) {
        applyFilters()
        return
      }

      if (newVal.trim().length < 2) return

      applyFilters()
    }, 500)
  },
)

const form = reactive({
  name: '',
  date: '',
  holiday_type: 'national' as 'national' | 'observance' | 'company',
  description: '',
})

const unlockForm = reactive({
  year: new Date().getFullYear(),
  reason: '',
})

// Workflow status
const hasGenerated = computed(() => holidays.value.some((h) => h.is_generated))
const hasConfirmed = computed(() => holidays.value.some((h) => h.is_confirmed))
const hasLocked = computed(() => holidays.value.some((h) => h.is_locked))
const canConfirm = computed(
  () => hasGenerated.value && !holidays.value.every((h) => h.is_confirmed),
)
const canLock = computed(() => hasConfirmed.value && !holidays.value.every((h) => h.is_locked))

const pendingUnlockRequest = computed(() =>
  unlockRequests.value.find((r) => r.year === selectedYear.value && r.status === 'pending'),
)
const approvedUnlockRequest = computed(() =>
  unlockRequests.value.find((r) => r.year === selectedYear.value && r.status === 'approved'),
)

const workflowSteps = computed(() => [
  {
    label: 'Generated',
    icon: '🔄',
    active: hasGenerated.value,
    activeClass: 'bg-blue-500/20 text-blue-300',
  },
  {
    label: 'Reviewed',
    icon: '👀',
    active: hasGenerated.value,
    activeClass: 'bg-yellow-500/20 text-yellow-300',
  },
  {
    label: 'Confirmed',
    icon: '✅',
    active: hasConfirmed.value,
    activeClass: 'bg-green-500/20 text-green-300',
  },
  {
    label: 'Locked',
    icon: '🔒',
    active: hasLocked.value,
    activeClass: 'bg-purple-500/20 text-purple-300',
  },
])

// Helpers
function typeClass(type: string) {
  return (
    {
      national: 'bg-green-600 text-white',
      observance: 'bg-yellow-600 text-white',
      company: 'bg-purple-600 text-white',
    }[type] ?? 'bg-gray-600 text-white'
  )
}

function formatDate(date: string) {
  return date ? date.substring(0, 10) : '—'
}

function statusLabel(h: Holiday) {
  if (h.is_locked) return 'Active'
  if (h.is_confirmed) return 'Confirmed'
  if (h.is_generated) return 'Generated'
  return 'Draft'
}

function statusClass(h: Holiday) {
  if (h.is_locked) return 'bg-green-600 text-white'
  if (h.is_confirmed) return 'bg-blue-600 text-white'
  if (h.is_generated) return 'bg-yellow-600 text-white'
  return 'bg-gray-600 text-white'
}

// Data loading
async function loadHolidays(page = 1) {
  try {
    loading.value = true

    const params: Record<string, any> = { page }
    if (filters.from_date) params.from_date = filters.from_date
    if (filters.to_date) params.to_date = filters.to_date
    if (filters.status) params.status = filters.status
    if (filters.type) params.type = filters.type
    if (filters.search) params.search = filters.search

    const res = await holidayAPI.getAll(params)
    const data = res.data

    holidays.value = data.data || []
    pagination.current_page = data.current_page
    pagination.last_page = data.last_page
    pagination.from = data.from
    pagination.to = data.to
    pagination.total = data.total

    // Derive selectedYear from loaded data or default to current year
    if (holidays.value.length) {
      selectedYear.value = new Date(holidays.value[0].date).getFullYear()
    }
  } finally {
    loading.value = false
  }
}

function applyFilters() {
  const currentSearch = filters.search.trim()

  //  avoid duplicate calls
  if (currentSearch === lastSearch) return
  lastSearch = currentSearch

  //  reset page when searching
  pagination.current_page = 1

  // Sync selectedYear
  if (filters.from_date) {
    selectedYear.value = new Date(filters.from_date).getFullYear()
  }

  loadHolidays(1)
}

function clearFilters() {
  const year = new Date().getFullYear()
  Object.assign(filters, {
    from_date: `${year}-01-01`,
    to_date: `${year}-12-31`,
    status: '',
    type: '',
    search: '',
  })
  selectedYear.value = year
  loadHolidays(1)
}

function goToPage(page: number) {
  loadHolidays(page)
}

// Generate
async function generateHolidays() {
  try {
    await holidayAPI.generate(generateYear.value)
    showGenerateModal.value = false
    selectedYear.value = generateYear.value
    // Auto-set date range to the generated year
    filters.from_date = `${generateYear.value}-01-01`
    filters.to_date = `${generateYear.value}-12-31`
    await loadHolidays()
  } catch {
    /* handled */
  }
}

// Confirm / Lock
async function confirmYear() {
  if (!confirm(`Confirm all holidays for ${selectedYear.value}?`)) return
  try {
    await holidayAPI.confirmYear(selectedYear.value)
    await loadHolidays()
  } catch {
    /* handled */
  }
}

async function lockYear() {
  if (!confirm(`Lock all confirmed holidays for ${selectedYear.value}? This cannot be undone.`))
    return
  try {
    await holidayAPI.lockYear(selectedYear.value)
    await loadHolidays()
  } catch {
    /* handled */
  }
}

async function loadUnlockRequests() {
  try {
    const res = await unlockRequestAPI.getAll()
    unlockRequests.value = res.data.data || res.data || []
  } catch {
    /* handled */
  }
}

async function submitUnlockRequest() {
  if (unlockForm.reason.trim().length < 10) return
  try {
    await unlockRequestAPI.submit({
      year: unlockForm.year,
      reason: unlockForm.reason,
    })
    showUnlockRequestModal.value = false
    unlockForm.reason = ''
    await loadUnlockRequests()
  } catch (err: unknown) {
    const error = err as { response?: { data?: { message?: string } } }
    const message = error.response?.data?.message || 'Failed to submit unlock request'
    alert(message)
  }
}

async function cancelUnlockRequest() {
  if (!pendingUnlockRequest.value) return
  if (!confirm('Are you sure you want to cancel this unlock request?')) return
  try {
    await unlockRequestAPI.cancel(pendingUnlockRequest.value.id)
    await loadUnlockRequests()
  } catch {
    alert('Failed to cancel unlock request')
  }
}

async function unlockHoliday(id: number) {
  if (!confirm('Unlock this holiday for editing?')) return
  try {
    await holidayAPI.unlockOne(id)
    await loadHolidays()
  } catch {
    /* handled */
  }
}

async function unlockYearAction() {
  if (
    !confirm(`Unlock ALL holidays for ${selectedYear.value}? They will go back to Confirmed state.`)
  )
    return
  try {
    await holidayAPI.unlockYear(selectedYear.value)
    await loadHolidays()
  } catch {
    /* handled */
  }
}

// CRUD Modal
function openAddModal() {
  editingHoliday.value = null
  Object.assign(form, { name: '', date: '', holiday_type: 'national', description: '' })
  showModal.value = true
}

function showLockedAlert() {
  lockedMessage.value = `Holidays for ${selectedYear.value} are locked. Please submit an unlock request to Super Admin first.`
  setTimeout(() => {
    lockedMessage.value = ''
  }, 7000)
}

function editHoliday(h: Holiday) {
  editingHoliday.value = h
  Object.assign(form, {
    name: h.name,
    date: h.date,
    holiday_type: h.holiday_type,
    description: h.description || '',
  })
  showModal.value = true
}

async function saveHoliday() {
  try {
    if (editingHoliday.value) {
      await holidayAPI.update(editingHoliday.value.id, form)
    } else {
      await holidayAPI.create(form)
    }
    showModal.value = false
    await loadHolidays()
  } catch {
    /* handled */
  }
}

async function deleteHoliday(id: number) {
  if (!confirm('Delete this holiday?')) return
  try {
    await holidayAPI.delete(id)
    await loadHolidays()
  } catch {
    /* handled */
  }
}

onMounted(async () => {
  await loadHolidays()
  await loadUnlockRequests()
})
</script>
