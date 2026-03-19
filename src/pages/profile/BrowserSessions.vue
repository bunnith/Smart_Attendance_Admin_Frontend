<template>
  <div class="glass-card rounded-2xl p-6">
    <h2 class="text-xl font-semibold mb-1">Browser Sessions</h2>
    <p class="text-sm opacity-50 mb-6">
      Manage and log out your active sessions on other browsers and devices.
    </p>

    <!-- TODO: Convert from profile/logout-other-browser-sessions-form.blade.php -->
    <div class="space-y-4 mb-6">
      <div v-for="(session, idx) in sessions" :key="idx" class="flex items-center gap-4">
        <!-- Device icon -->
        <div class="text-gray-400">
          <svg
            v-if="session.agent.includes('desktop')"
            class="w-8 h-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25Z"
            />
          </svg>
          <svg
            v-else
            class="w-8 h-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
            />
          </svg>
        </div>
        <div>
          <p class="text-sm font-medium">{{ session.agent }}</p>
          <p class="text-xs opacity-50">
            {{ session.ip }} · {{ session.isCurrent ? 'This device' : session.lastActive }}
          </p>
        </div>
      </div>
    </div>

    <button
      @click="logoutOtherSessions"
      class="px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-500 hover:to-indigo-500 transition-all duration-200"
    >
      Log Out Other Browser Sessions
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Session {
  agent: string
  ip: string
  isCurrent: boolean
  lastActive: string
}

const sessions = ref<Session[]>([
  { agent: 'Chrome — desktop', ip: '127.0.0.1', isCurrent: true, lastActive: '' },
])

function logoutOtherSessions() {
  // TODO: Call API DELETE /api/user/other-browser-sessions
  console.log('Logout other sessions')
}
</script>
