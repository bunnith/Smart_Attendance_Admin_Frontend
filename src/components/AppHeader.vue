<template>
  <header class="glass-card rounded-2xl mx-4 mt-4 mb-4 z-30 !overflow-visible">
    <div class="px-5 py-3 flex items-center justify-between gap-4">
      <!-- Left: Search -->
      <div class="flex items-center gap-4 flex-1">
        <div class="relative w-full max-w-xs">
          <svg
            class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40"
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
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search..."
            class="w-full pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm placeholder:opacity-40 focus:outline-none focus:ring-1 focus:ring-white/20 focus:bg-white/8 transition"
          />
        </div>
      </div>

      <!-- Center: Date & Time -->
      <div class="hidden md:flex items-center gap-2 text-sm">
        <svg
          class="w-4 h-4 text-blue-400 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          />
        </svg>
        <span class="opacity-60">{{ currentDate }}</span>
        <span class="font-semibold">{{ currentTime }}</span>
        <span class="text-[10px] opacity-40">{{ timezone }}</span>
      </div>

      <!-- Right: Actions & User -->
      <div class="flex items-center gap-2">
        <!-- Theme Toggle -->
        <button
          @click="toggleTheme"
          class="p-2 rounded-xl hover:bg-white/8 transition opacity-60 hover:opacity-100"
          title="Toggle theme"
        >
          <svg
            v-if="isDark"
            class="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
            />
          </svg>
          <svg
            v-else
            class="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
            />
          </svg>
        </button>

        <div class="h-6 w-px bg-white/10"></div>

        <!-- Notification Bell with Dropdown -->
        <div class="relative" ref="notifDropdownRef">
          <button
            @click="toggleNotifDropdown"
            class="relative p-2 rounded-xl hover:bg-white/8 transition opacity-60 hover:opacity-100"
            title="Notifications"
            id="notification-bell"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
              />
            </svg>
            <span
              v-if="notificationCount > 0"
              class="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center animate-pulse"
              >{{ notificationCount > 99 ? '99+' : notificationCount }}</span
            >
          </button>

          <!-- Notification Dropdown -->
          <Transition name="dropdown">
            <div
              v-if="showNotifDropdown"
              class="absolute right-0 top-12 w-96 max-h-[480px] bg-[var(--glass-bg,rgba(15,20,35,0.95))] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
            >
              <!-- Header -->
              <div class="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <h3 class="font-semibold text-sm">Notifications</h3>
                <button
                  v-if="notificationCount > 0"
                  @click="handleMarkAllRead"
                  class="text-xs text-blue-400 hover:text-blue-300 transition"
                >
                  Mark all read
                </button>
              </div>

              <!-- Loading -->
              <div v-if="loadingNotif" class="flex items-center justify-center py-12">
                <div
                  class="w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"
                ></div>
              </div>

              <!-- Empty State -->
              <div
                v-else-if="notifications.length === 0"
                class="flex flex-col items-center justify-center py-12 text-white/40"
              >
                <svg
                  class="w-10 h-10 mb-3 opacity-30"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                  />
                </svg>
                <p class="text-sm">No notifications yet</p>
              </div>

              <!-- Notification List -->
              <div v-else class="overflow-y-auto max-h-[360px] divide-y divide-white/5">
                <div
                  v-for="notif in notifications"
                  :key="notif.id"
                  @click="handleNotifClick(notif)"
                  class="px-5 py-3.5 hover:bg-white/5 transition cursor-pointer flex gap-3"
                  :class="{ 'opacity-50': notif.is_read }"
                >
                  <!-- Icon -->
                  <div
                    class="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-sm"
                    :class="getNotifIconClass(notif.type)"
                  >
                    {{ getNotifIcon(notif.type) }}
                  </div>
                  <!-- Content -->
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium truncate">{{ notif.title }}</p>
                    <p class="text-xs opacity-60 truncate mt-0.5">{{ notif.body }}</p>
                    <p class="text-[10px] opacity-40 mt-1">{{ timeAgo(notif.created_at) }}</p>
                  </div>
                  <!-- Unread dot -->
                  <div v-if="!notif.is_read" class="shrink-0 mt-1.5">
                    <div class="w-2 h-2 bg-blue-400 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </Transition>
        </div>

        <div class="h-6 w-px bg-white/10"></div>

        <!-- User Avatar -->
        <router-link
          to="/profile"
          class="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl hover:bg-white/8 transition"
        >
          <div
            class="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold overflow-hidden"
          >
            <img
              v-if="authStore.user?.profilePhoto"
              :src="authStore.user?.profilePhoto"
              :alt="authStore.user?.name"
              class="w-full h-full object-cover"
            />
            <span v-else>{{ userInitial }}</span>
          </div>
          <div class="hidden sm:block">
            <p class="text-sm font-medium leading-tight">{{ authStore.user?.name }}</p>
          </div>
        </router-link>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import { adminNotificationsApi } from '@/api/admin/notifications.api'

const authStore = useAuthStore()

const searchQuery = ref('')
const currentTime = ref('')
const currentDate = ref('')
const timezone = ref('Asia/Phnom_Penh')
const isDark = ref(true)
const notificationCount = ref(0)
const showNotifDropdown = ref(false)
const loadingNotif = ref(false)
const notifications = ref<any[]>([])
const notifDropdownRef = ref<HTMLElement | null>(null)

let timer: ReturnType<typeof setInterval> | null = null
let pollTimer: ReturnType<typeof setInterval> | null = null

const userInitial = computed(() => authStore.user?.name?.charAt(0).toUpperCase() ?? '?')

function tick() {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('en-US', {
    timeZone: timezone.value,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
  currentDate.value = now.toLocaleDateString('en-US', {
    timeZone: timezone.value,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
}

// ────────── Notification Logic ──────────
async function fetchUnreadCount() {
  try {
    const { data } = await adminNotificationsApi.getUnreadCount()
    notificationCount.value = data.unread_count ?? 0
  } catch {
    // Silently fail — not critical
  }
}

async function fetchNotifications() {
  loadingNotif.value = true
  try {
    const { data } = await adminNotificationsApi.getNotifications({ per_page: 15 })
    notifications.value = data.data ?? []
  } catch {
    notifications.value = []
  } finally {
    loadingNotif.value = false
  }
}

function toggleNotifDropdown() {
  showNotifDropdown.value = !showNotifDropdown.value
  if (showNotifDropdown.value) {
    fetchNotifications()
  }
}

async function handleMarkAllRead() {
  try {
    await adminNotificationsApi.markAllRead()
    notificationCount.value = 0
    notifications.value = notifications.value.map((n) => ({ ...n, is_read: true }))
  } catch {
    // Ignore
  }
}

async function handleNotifClick(notif: any) {
  if (!notif.is_read) {
    try {
      await adminNotificationsApi.markRead(notif.id)
      notif.is_read = true
      notificationCount.value = Math.max(0, notificationCount.value - 1)
    } catch {
      // Ignore
    }
  }
}

function getNotifIcon(type: string): string {
  const icons: Record<string, string> = {
    new_leave_request: '📋',
    leave_approved: '✅',
    leave_rejected: '❌',
    overtime_request: '⏰',
    overtime_approved: '✅',
    checkin_confirmed: '📍',
    late_arrival: '⚠️',
    geofence_violation: '🚨',
    absent_alert: '🔴',
    daily_summary: '📊',
    broadcast: '📢',
    announcement: '📢',
    new_device_login: '📱',
  }
  return icons[type] || '🔔'
}

function getNotifIconClass(type: string): string {
  const classes: Record<string, string> = {
    new_leave_request: 'bg-amber-500/20',
    leave_approved: 'bg-green-500/20',
    leave_rejected: 'bg-red-500/20',
    late_arrival: 'bg-orange-500/20',
    geofence_violation: 'bg-red-500/20',
    absent_alert: 'bg-red-500/20',
    broadcast: 'bg-blue-500/20',
    announcement: 'bg-blue-500/20',
  }
  return classes[type] || 'bg-white/10'
}

function timeAgo(dateStr: string): string {
  const now = new Date()
  const date = new Date(dateStr)
  const diffMs = now.getTime() - date.getTime()
  const diffMin = Math.floor(diffMs / 60000)
  if (diffMin < 1) return 'Just now'
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr}h ago`
  const diffDay = Math.floor(diffHr / 24)
  if (diffDay < 7) return `${diffDay}d ago`
  return date.toLocaleDateString()
}

function handleClickOutside(event: MouseEvent) {
  if (notifDropdownRef.value && !notifDropdownRef.value.contains(event.target as Node)) {
    showNotifDropdown.value = false
  }
}

onMounted(() => {
  tick()
  timer = setInterval(tick, 1000)

  // Fetch unread count on mount and poll every 30s (cPanel-friendly, no WebSocket needed)
  fetchUnreadCount()
  pollTimer = setInterval(fetchUnreadCount, 30000)

  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
  if (pollTimer) clearInterval(pollTimer)
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.95);
}
</style>
