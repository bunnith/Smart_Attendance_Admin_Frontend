<template>
  <div class="space-y-6">
    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- SECTION 1: Admin Overview (converted from Blade dashboard) -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold">Dashboard</h1>
        <p class="text-sm opacity-50 mt-1">Welcome back, {{ authStore.user?.name }}</p>
      </div>
      <div v-if="lastSyncAt" class="flex items-center gap-2 text-xs opacity-40">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        Last updated: {{ lastSyncAt.toLocaleTimeString() }}
      </div>
    </div>

    <!-- Live Attendance Summary -->
    <div v-if="summary" class="grid grid-cols-2 lg:grid-cols-5 gap-3">
      <div class="glass-card rounded-2xl p-4 flex items-center gap-3">
        <span class="w-3 h-3 rounded-full bg-green-400"></span>
        <div>
          <p class="text-xs opacity-50">Present</p>
          <p class="text-xl font-bold text-green-400">{{ summary.present }}</p>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-4 flex items-center gap-3">
        <span class="w-3 h-3 rounded-full bg-yellow-400"></span>
        <div>
          <p class="text-xs opacity-50">Late</p>
          <p class="text-xl font-bold text-yellow-400">{{ summary.late }}</p>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-4 flex items-center gap-3">
        <span class="w-3 h-3 rounded-full bg-red-400"></span>
        <div>
          <p class="text-xs opacity-50">Absent</p>
          <p class="text-xl font-bold text-red-400">{{ summary.absent }}</p>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-4 flex items-center gap-3">
        <span class="w-3 h-3 rounded-full bg-blue-400"></span>
        <div>
          <p class="text-xs opacity-50">On Leave</p>
          <p class="text-xl font-bold text-blue-400">{{ summary.on_leave }}</p>
        </div>
      </div>
      <div class="glass-card rounded-2xl p-4 flex items-center gap-3">
        <span class="w-3 h-3 rounded-full bg-purple-400"></span>
        <div>
          <p class="text-xs opacity-50">Overtime</p>
          <p class="text-xl font-bold text-purple-400">{{ summary.overtime }}</p>
        </div>
      </div>
    </div>

    <!-- Admin Info Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <!-- Total Users -->
      <div class="glass-card rounded-2xl p-5 relative overflow-hidden">
        <span
          class="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/20 text-green-400"
          >+12%</span
        >
        <div class="flex flex-col gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
            <svg
              class="w-5 h-5 text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
              />
            </svg>
          </div>
          <div>
            <p class="text-2xl font-bold">{{ authStore.user?.totalUsers ?? 1 }}</p>
            <p class="text-xs opacity-50">Total Users</p>
          </div>
        </div>
      </div>

      <!-- Your Role -->
      <div class="glass-card rounded-2xl p-5">
        <div class="flex flex-col gap-3">
          <div class="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
            <svg
              class="w-5 h-5 text-green-400"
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
          </div>
          <div>
            <p class="text-2xl font-bold">{{ roleName }}</p>
            <p class="text-xs opacity-50">Your Role</p>
          </div>
        </div>
      </div>

      <!-- Email Status -->
      <div class="glass-card rounded-2xl p-5 relative overflow-hidden">
        <span
          class="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full"
          :class="
            authStore.user?.emailVerified
              ? 'bg-green-500/20 text-green-400'
              : 'bg-red-500/20 text-red-400'
          "
          >{{ authStore.user?.emailVerified ? 'Verified' : 'Unverified' }}</span
        >
        <div class="flex flex-col gap-3">
          <div class="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
            <svg
              class="w-5 h-5 text-indigo-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
              />
            </svg>
          </div>
          <div>
            <p
              class="text-2xl font-bold"
              :class="authStore.user?.emailVerified ? 'text-green-400' : 'text-red-400'"
            >
              {{ authStore.user?.emailVerified ? 'Active' : 'Inactive' }}
            </p>
            <p class="text-xs opacity-50">Email Status</p>
          </div>
        </div>
      </div>

      <!-- Two-Factor Auth -->
      <div class="glass-card rounded-2xl p-5 relative overflow-hidden">
        <span
          class="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full"
          :class="
            authStore.user?.twoFactorEnabled
              ? 'bg-green-500/20 text-green-400'
              : 'bg-red-500/20 text-red-400'
          "
          >{{ authStore.user?.twoFactorEnabled ? 'On' : 'Off' }}</span
        >
        <div class="flex flex-col gap-3">
          <div class="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
            <svg
              class="w-5 h-5 text-orange-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
              />
            </svg>
          </div>
          <div>
            <p
              class="text-2xl font-bold"
              :class="authStore.user?.twoFactorEnabled ? 'text-green-400' : 'text-red-400'"
            >
              {{ authStore.user?.twoFactorEnabled ? 'Enabled' : 'Disabled' }}
            </p>
            <p class="text-xs opacity-50">Two-Factor Auth</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions + Account Info -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Quick Actions -->
      <div class="lg:col-span-2">
        <div class="glass-card rounded-2xl p-5">
          <h2 class="font-semibold mb-4">Quick Actions</h2>
          <div class="space-y-1">
            <router-link
              to="/profile"
              class="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition group"
            >
              <div class="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <svg
                  class="w-5 h-5 text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                  />
                </svg>
              </div>
              <div class="flex-1">
                <p class="text-sm font-medium">Profile Settings</p>
                <p class="text-xs opacity-50">Update your profile info &amp; password</p>
              </div>
              <svg
                class="w-4 h-4 opacity-30 group-hover:opacity-60 transition"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </router-link>
            <router-link
              to="/documentation"
              class="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition group"
            >
              <div class="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                <svg
                  class="w-5 h-5 text-cyan-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z"
                  />
                </svg>
              </div>
              <div class="flex-1">
                <p class="text-sm font-medium">Documentation</p>
                <p class="text-xs opacity-50">View guides &amp; technical docs</p>
              </div>
              <svg
                class="w-4 h-4 opacity-30 group-hover:opacity-60 transition"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </router-link>
            <router-link
              to="/admin/users"
              class="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition group"
            >
              <div class="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                <svg
                  class="w-5 h-5 text-green-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
                  />
                </svg>
              </div>
              <div class="flex-1">
                <p class="text-sm font-medium">Manage Users</p>
                <p class="text-xs opacity-50">View, edit, verify &amp; manage all users</p>
              </div>
              <svg
                class="w-4 h-4 opacity-30 group-hover:opacity-60 transition"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </router-link>
            <router-link
              to="/admin/settings"
              class="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition group"
            >
              <div class="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <svg
                  class="w-5 h-5 text-purple-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                </svg>
              </div>
              <div class="flex-1">
                <p class="text-sm font-medium">Admin Settings</p>
                <p class="text-xs opacity-50">Themes, fonts, SMTP, branding &amp; security</p>
              </div>
              <svg
                class="w-4 h-4 opacity-30 group-hover:opacity-60 transition"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </router-link>
          </div>
        </div>
      </div>

      <!-- Account Info -->
      <div>
        <div class="glass-card rounded-2xl p-5">
          <h2 class="font-semibold mb-4">Account</h2>
          <div class="flex items-center gap-3 mb-5">
            <div
              class="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-lg font-bold"
            >
              {{ authStore.user?.name?.charAt(0) ?? 'S' }}
            </div>
            <div>
              <p class="font-medium">{{ authStore.user?.name }}</p>
              <p class="text-xs opacity-50">{{ authStore.user?.email }}</p>
            </div>
          </div>
          <div class="space-y-3 text-sm">
            <div class="flex justify-between">
              <span class="opacity-50">Member since</span>
              <span class="font-medium">{{ memberSince }}</span>
            </div>
            <div class="flex justify-between">
              <span class="opacity-50">Role</span>
              <span class="font-medium">{{ roleName }}</span>
            </div>
            <div class="flex justify-between">
              <span class="opacity-50">2FA</span>
              <span
                class="font-medium"
                :class="authStore.user?.twoFactorEnabled ? 'text-green-400' : 'text-red-400'"
                >{{ authStore.user?.twoFactorEnabled ? 'Enabled' : 'Disabled' }}</span
              >
            </div>
            <div class="flex justify-between">
              <span class="opacity-50">Email</span>
              <span
                class="font-medium"
                :class="authStore.user?.emailVerified ? 'text-green-400' : 'text-red-400'"
                >{{ authStore.user?.emailVerified ? 'Verified' : 'Unverified' }}</span
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import { liveAPI } from '@/api/admin/live.api'
import { usePollingManager } from '@/composables/usePollingManager'

const authStore = useAuthStore()

interface DashboardSummary {
  total_employees: number
  present: number
  late: number
  absent: number
  on_leave: number
  overtime: number
  not_checked_in: number
}

const summary = ref<DashboardSummary | null>(null)

async function fetchSummary() {
  try {
    const res = await liveAPI.getDashboardSummary()
    summary.value = res.data
  } catch {
    // silently fail — don't break the dashboard
  }
}

const { lastSyncAt } = usePollingManager({
  fetchFn: fetchSummary,
  intervalMs: 15_000,
  pauseOnHidden: true,
  idleSlowdownMs: 300_000,
  idleMultiplier: 4,
  fetchOnStart: true,
})

const roleName = computed(() => {
  const r = authStore.user?.role
  if (!r) return ''
  return r.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
})

const memberSince = computed(() => {
  const d = authStore.user?.createdAt
  if (!d) return '-'
  return new Date(d).toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  })
})
</script>

