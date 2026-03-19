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

        <!-- Notification Bell -->
        <button
          class="relative p-2 rounded-xl hover:bg-white/8 transition opacity-60 hover:opacity-100"
          title="Notifications"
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
            class="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center"
            >{{ notificationCount }}</span
          >
        </button>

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

const authStore = useAuthStore()

const searchQuery = ref('')
const currentTime = ref('')
const currentDate = ref('')
const timezone = ref('Asia/Phnom_Penh')
const isDark = ref(true)
const notificationCount = ref(0)

let timer: ReturnType<typeof setInterval> | null = null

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

onMounted(() => {
  tick()
  timer = setInterval(tick, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>
