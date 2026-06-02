<template>
  <div class="p-6 space-y-5">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold">Audit Logs</h1>
      <p class="text-sm opacity-40 mt-0.5">Complete permanent record of all platform actions</p>
    </div>

    <!-- Search and Date Filters -->
    <div class="glass-card rounded-2xl p-4">
      <div class="flex flex-wrap items-center gap-3">
        <!-- Search Input -->
        <div class="relative flex-1 min-w-[280px]">
          <svg
            class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
          <input
            v-model="filters.search"
            @input="debouncedFetch"
            type="text"
            placeholder="Search logs (action, user, company)..."
            class="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 transition placeholder:opacity-30"
          />
        </div>

        <!-- Date Range -->
        <div class="flex items-center gap-2">
          <input
            v-model="filters.start_date"
            @change="onFilter"
            type="date"
            class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
          />
          <span class="opacity-40">to</span>
          <input
            v-model="filters.end_date"
            @change="onFilter"
            type="date"
            class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
          />
        </div>

        <!-- Reset Button -->
        <button
          v-if="hasActiveFilters"
          @click="resetFilters"
          class="px-3 py-2 text-xs font-medium text-white/60 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition"
        >
          Reset
        </button>
      </div>
    </div>

    <!-- Category Tabs -->
    <div class="flex flex-wrap gap-2">
      <button
        v-for="(config, key) in AUDIT_CATEGORIES"
        :key="key"
        @click="setCategory(key as AuditCategory)"
        class="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
        :class="[
          activeCategory === key
            ? `${config.bgColor} ${config.color} ${config.borderColor} border`
            : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/70 border border-transparent',
        ]"
      >
        <svg
          class="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path stroke-linecap="round" stroke-linejoin="round" :d="config.icon" />
        </svg>
        {{ config.label }}
      </button>
    </div>

    <!-- Results Summary -->
    <div class="flex items-center justify-between text-sm">
      <p class="opacity-50">
        <span v-if="loading">Loading...</span>
        <span v-else>{{ total.toLocaleString() }} logs found</span>
      </p>
    </div>

    <!-- Logs List -->
    <div class="space-y-6">
      <!-- Loading State -->
      <div v-if="loading" class="glass-card rounded-2xl p-8">
        <div class="flex items-center justify-center gap-3">
          <div
            class="w-5 h-5 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
          ></div>
          <span class="opacity-50">Loading audit logs...</span>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else-if="!logs.length" class="glass-card rounded-2xl p-12 text-center">
        <svg
          class="w-12 h-12 mx-auto opacity-20 mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
          />
        </svg>
        <p class="text-lg font-medium opacity-50">No audit logs found</p>
        <p class="text-sm opacity-30 mt-1">Try adjusting your filters or search query</p>
      </div>

      <!-- Grouped Logs by Date -->
      <template v-else>
        <div v-for="[dateGroup, groupLogs] in groupedLogs" :key="dateGroup" class="space-y-3">
          <!-- Date Group Header -->
          <div class="flex items-center gap-3">
            <h3 class="text-sm font-semibold opacity-60">{{ dateGroup }}</h3>
            <div class="flex-1 h-px bg-white/10"></div>
            <span class="text-xs opacity-40"
              >{{ groupLogs.length }} {{ groupLogs.length === 1 ? 'entry' : 'entries' }}</span
            >
          </div>

          <!-- Log Cards -->
          <div class="space-y-2">
            <div
              v-for="log in groupLogs"
              :key="log.id"
              @click="openDetail(log)"
              class="glass-card rounded-xl p-4 cursor-pointer hover:bg-white/[0.06] transition-all group"
            >
              <!-- Main Row: Badge + Message -->
              <div class="flex items-start gap-3">
                <!-- Category Icon -->
                <div
                  class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  :class="getCategoryStyle(log.action).bgColor"
                >
                  <svg
                    class="w-4.5 h-4.5"
                    :class="getCategoryStyle(log.action).color"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="1.5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      :d="getCategoryStyle(log.action).icon"
                    />
                  </svg>
                </div>

                <!-- Content -->
                <div class="flex-1 min-w-0">
                  <!-- Category Badge + Message -->
                  <div class="flex flex-wrap items-center gap-2">
                    <span
                      class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border"
                      :class="getBadgeClass(log.action)"
                    >
                      {{ getCategoryLabel(log.action) }}
                    </span>
                    <p class="font-medium text-sm">{{ getActionMessage(log) }}</p>
                  </div>

                  <!-- Metadata Row -->
                  <div class="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs opacity-50">
                    <!-- Company -->
                    <span v-if="log.company?.name" class="flex items-center gap-1.5">
                      <svg
                        class="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
                        />
                      </svg>
                      {{ log.company.name }}
                    </span>

                    <!-- IP Address -->
                    <span v-if="log.ip_address" class="flex items-center gap-1.5 font-mono">
                      <svg
                        class="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
                        />
                      </svg>
                      {{ log.ip_address }}
                    </span>

                    <!-- Time -->
                    <span class="flex items-center gap-1.5">
                      <svg
                        class="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                        />
                      </svg>
                      {{ formatTime(log.created_at) }}
                    </span>
                  </div>
                </div>

                <!-- Chevron -->
                <svg
                  class="w-5 h-5 opacity-0 group-hover:opacity-40 transition shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m8.25 4.5 7.5 7.5-7.5 7.5"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- Pagination -->
      <div v-if="logs.length" class="glass-card rounded-2xl p-4">
        <SuperAdminPagination
          :current-page="filters.page!"
          :last-page="totalPages"
          :total="total"
          @change="setPage"
        />
      </div>
    </div>

    <!-- Detail Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="showDetail && selectedLog"
          class="fixed inset-0 z-[200] flex items-center justify-center p-4"
          @click.self="showDetail = false"
        >
          <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
          <div
            class="relative glass-card rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <!-- Modal Header -->
            <div
              class="sticky top-0 z-10 bg-[#1a1a2e]/95 backdrop-blur-sm border-b border-white/10 p-5 flex items-center justify-between"
            >
              <div class="flex items-center gap-3">
                <div
                  class="w-10 h-10 rounded-xl flex items-center justify-center"
                  :class="getCategoryStyle(selectedLog.action).bgColor"
                >
                  <svg
                    class="w-5 h-5"
                    :class="getCategoryStyle(selectedLog.action).color"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="1.5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      :d="getCategoryStyle(selectedLog.action).icon"
                    />
                  </svg>
                </div>
                <div>
                  <span
                    class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border"
                    :class="getBadgeClass(selectedLog.action)"
                  >
                    {{ getCategoryLabel(selectedLog.action) }}
                  </span>
                  <p class="font-semibold mt-1">{{ getActionMessage(selectedLog) }}</p>
                </div>
              </div>
              <button
                @click="showDetail = false"
                class="p-2 rounded-lg hover:bg-white/10 opacity-50 hover:opacity-100 transition"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <!-- Modal Body -->
            <div class="p-5 space-y-5">
              <!-- Metadata Grid -->
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div class="bg-white/5 rounded-xl p-3">
                  <p class="text-[10px] uppercase tracking-wider opacity-40 mb-1">Performed By</p>
                  <p class="font-medium text-sm">{{ selectedLog.user?.name ?? 'System' }}</p>
                  <p v-if="selectedLog.user?.email" class="text-xs opacity-40 truncate">
                    {{ selectedLog.user.email }}
                  </p>
                </div>
                <div class="bg-white/5 rounded-xl p-3">
                  <p class="text-[10px] uppercase tracking-wider opacity-40 mb-1">Company</p>
                  <p class="font-medium text-sm">{{ selectedLog.company?.name ?? 'N/A' }}</p>
                </div>
                <div class="bg-white/5 rounded-xl p-3">
                  <p class="text-[10px] uppercase tracking-wider opacity-40 mb-1">IP Address</p>
                  <p class="font-mono text-sm">{{ selectedLog.ip_address ?? 'N/A' }}</p>
                </div>
                <div class="bg-white/5 rounded-xl p-3">
                  <p class="text-[10px] uppercase tracking-wider opacity-40 mb-1">Timestamp</p>
                  <p class="font-medium text-sm">{{ formatDateTime(selectedLog.created_at) }}</p>
                </div>
              </div>

              <!-- Before / After Comparison -->
              <div v-if="filteredOldValues || filteredNewValues">
                <h4 class="text-sm font-semibold mb-3 opacity-70">Changes</h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <!-- Before -->
                  <div v-if="filteredOldValues" class="space-y-2">
                    <div class="flex items-center gap-2">
                      <div class="w-2 h-2 rounded-full bg-red-400"></div>
                      <p class="text-xs font-bold uppercase tracking-wider text-red-400">Before</p>
                    </div>
                    <div class="bg-red-500/5 border border-red-500/15 rounded-xl p-4 space-y-2">
                      <div
                        v-for="(value, key) in filteredOldValues"
                        :key="key"
                        class="flex justify-between gap-3 text-sm"
                      >
                        <span class="opacity-50 shrink-0">{{ formatFieldName(String(key)) }}</span>
                        <span class="text-red-300 text-right break-words">{{
                          formatFieldValue(String(key), value)
                        }}</span>
                      </div>
                    </div>
                  </div>

                  <!-- After -->
                  <div v-if="filteredNewValues" class="space-y-2">
                    <div class="flex items-center gap-2">
                      <div class="w-2 h-2 rounded-full bg-emerald-400"></div>
                      <p class="text-xs font-bold uppercase tracking-wider text-emerald-400">
                        After
                      </p>
                    </div>
                    <div
                      class="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-4 space-y-2"
                    >
                      <div
                        v-for="(value, key) in filteredNewValues"
                        :key="key"
                        class="flex justify-between gap-3 text-sm"
                      >
                        <span class="opacity-50 shrink-0">{{ formatFieldName(String(key)) }}</span>
                        <span class="text-emerald-300 text-right break-words">{{
                          formatFieldValue(String(key), value)
                        }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- No Changes Message -->
              <div v-else class="bg-white/5 rounded-xl p-6 text-center">
                <svg
                  class="w-8 h-8 mx-auto opacity-30 mb-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
                  />
                </svg>
                <p class="text-sm opacity-40">No data snapshot available for this action</p>
              </div>

              <!-- Raw Action (for debugging) -->
              <div class="pt-3 border-t border-white/10">
                <p class="text-[10px] uppercase tracking-wider opacity-30 mb-1">Raw Action</p>
                <code class="text-xs font-mono opacity-40">{{ selectedLog.action }}</code>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuditLogs } from '@/composables/superadmin/useAuditLogs'
import {
  AUDIT_CATEGORIES,
  getActionMessage,
  getActionCategory,
  getActionBadgeType,
  BADGE_STYLES,
  formatFieldName,
  filterDisplayFields,
  formatFieldValue,
} from '@/api/superadmin/auditlogs.api'
import type { AuditLog, AuditCategory } from '@/api/superadmin/auditlogs.api'
import SuperAdminPagination from '@/components/superadmin/shared/SuperAdminPagination.vue'

const {
  logs,
  groupedLogs,
  loading,
  filters,
  totalPages,
  total,
  activeCategory,
  fetchLogs,
  setPage,
  setCategory,
  resetFilters: composableResetFilters,
} = useAuditLogs()

const showDetail = ref(false)
const selectedLog = ref<AuditLog | null>(null)

// Computed filtered values for the detail modal
const filteredOldValues = computed(() => {
  if (!selectedLog.value) return null
  return filterDisplayFields(selectedLog.value.old_values)
})

const filteredNewValues = computed(() => {
  if (!selectedLog.value) return null
  return filterDisplayFields(selectedLog.value.new_values)
})

// Check if any filters are active
const hasActiveFilters = computed(() => {
  return filters.search || filters.start_date || filters.end_date || activeCategory.value !== 'all'
})

// Debounced search
let debTimer: ReturnType<typeof setTimeout>
function debouncedFetch() {
  clearTimeout(debTimer)
  debTimer = setTimeout(() => {
    filters.page = 1
    fetchLogs()
  }, 350)
}

function onFilter() {
  filters.page = 1
  fetchLogs()
}

function resetFilters() {
  composableResetFilters()
}

function openDetail(log: AuditLog) {
  selectedLog.value = log
  showDetail.value = true
}

// Get category styling for a log action
function getCategoryStyle(action: string) {
  const category = getActionCategory(action)
  return AUDIT_CATEGORIES[category]
}

// Get category label (uppercase)
function getCategoryLabel(action: string): string {
  const category = getActionCategory(action)
  return AUDIT_CATEGORIES[category].label.toUpperCase()
}

// Get badge class based on action type
function getBadgeClass(action: string): string {
  const badgeType = getActionBadgeType(action)
  const style = BADGE_STYLES[badgeType]
  return `${style.bg} ${style.text} ${style.border}`
}

// Format time only (for list items)
function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Format full date time (for modal)
function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

onMounted(fetchLogs)
</script>
