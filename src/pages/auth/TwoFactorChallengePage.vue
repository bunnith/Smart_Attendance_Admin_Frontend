<template>
  <div class="min-h-screen flex items-center justify-center px-6" style="z-index: 2">
    <div class="w-full max-w-md">
      <div class="glass-card rounded-2xl p-8 auth-card">
        <!-- Shield Icon & Title -->
        <div class="text-center mb-6">
          <div
            class="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/30 flex items-center justify-center mb-4"
          >
            <svg
              class="w-8 h-8 text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
              />
            </svg>
          </div>
          <h2 class="text-xl font-bold mb-1">Two-Factor Authentication</h2>
          <p v-if="!recovery" class="text-sm opacity-50">
            Enter the code from your authenticator app
          </p>
          <p v-else class="text-sm opacity-50">Enter one of your emergency recovery codes</p>
        </div>

        <!-- Validation Errors -->
        <div
          v-if="errors.length"
          class="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30"
        >
          <ul class="text-sm text-red-400 space-y-1">
            <li v-for="(err, i) in errors" :key="i">{{ err }}</li>
          </ul>
        </div>

        <form @submit.prevent="handleSubmit">
          <!-- Authenticator Code Input -->
          <div v-if="!recovery">
            <label for="code" class="block text-sm font-medium mb-2 opacity-70"
              >Authentication Code</label
            >
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg
                  class="w-5 h-5 opacity-30"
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
              <input
                id="code"
                ref="codeInput"
                v-model="code"
                type="text"
                inputmode="numeric"
                maxlength="6"
                autocomplete="one-time-code"
                placeholder="0 0 0  0 0 0"
                class="block w-full pl-12 pr-4 py-3.5 text-center text-2xl tracking-[0.5em] font-bold rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20 placeholder-white/20 transition-all duration-200 outline-none"
                style="
                  font-family:
                    'JetBrains Mono', 'Fira Code', 'SF Mono', 'Cascadia Code', 'Consolas', monospace;
                "
              />
            </div>
          </div>

          <!-- Recovery Code Input -->
          <div v-else>
            <label for="recovery_code" class="block text-sm font-medium mb-2 opacity-70"
              >Recovery Code</label
            >
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg
                  class="w-5 h-5 opacity-30"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"
                  />
                </svg>
              </div>
              <input
                id="recovery_code"
                ref="recoveryInput"
                v-model="recoveryCode"
                type="text"
                autocomplete="one-time-code"
                placeholder="xxxxx-xxxxx"
                class="block w-full pl-12 pr-4 py-3.5 text-center text-lg tracking-widest font-mono rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20 placeholder-white/20 transition-all duration-200 outline-none"
              />
            </div>
          </div>

          <!-- Action Button -->
          <div class="mt-6">
            <button
              type="submit"
              :disabled="loading"
              class="w-full justify-center py-3 text-base rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-blue-600/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <svg v-if="loading" class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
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
              {{ loading ? 'Verifying...' : 'Verify & Log in' }}
            </button>
          </div>

          <!-- Toggle Link -->
          <div class="mt-4 text-center">
            <button
              v-if="!recovery"
              type="button"
              class="inline-flex items-center gap-1.5 text-sm opacity-60 hover:opacity-100 transition-opacity duration-200"
              @click="switchToRecovery"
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
                  d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"
                />
              </svg>
              Use a recovery code
            </button>

            <button
              v-else
              type="button"
              class="inline-flex items-center gap-1.5 text-sm opacity-60 hover:opacity-100 transition-opacity duration-200"
              @click="switchToCode"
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
                  d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
                />
              </svg>
              Use an authentication code
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { authAPI, type TwoFactorChallengePayload } from '@/api/auth.api'
import { useAuthStore, type AuthUser } from '@/stores/auth.store'

const router = useRouter()
const authStore = useAuthStore()

const code = ref('')
const recoveryCode = ref('')
const recovery = ref(false)
const loading = ref(false)
const errors = ref<string[]>([])

const codeInput = ref<HTMLInputElement | null>(null)
const recoveryInput = ref<HTMLInputElement | null>(null)

// The credentials are passed via router query or sessionStorage from the login page
const pendingEmail = ref(sessionStorage.getItem('2fa_email') || '')
const pendingPassword = ref(sessionStorage.getItem('2fa_password') || '')

onMounted(() => {
  // If no pending credentials, redirect back to login
  if (!pendingEmail.value || !pendingPassword.value) {
    router.replace({ name: 'login' })
    return
  }
  nextTick(() => codeInput.value?.focus())
})

function switchToRecovery() {
  recovery.value = true
  errors.value = []
  nextTick(() => recoveryInput.value?.focus())
}

function switchToCode() {
  recovery.value = false
  errors.value = []
  nextTick(() => codeInput.value?.focus())
}

async function handleSubmit() {
  errors.value = []
  loading.value = true

  try {
    const payload: TwoFactorChallengePayload = {
      email: pendingEmail.value,
      password: pendingPassword.value,
    }

    if (recovery.value) {
      if (!recoveryCode.value.trim()) {
        errors.value = ['Please enter a recovery code.']
        loading.value = false
        return
      }
      payload.recovery_code = recoveryCode.value.trim()
    } else {
      if (!code.value.trim()) {
        errors.value = ['Please enter your authentication code.']
        loading.value = false
        return
      }
      payload.code = code.value.trim()
    }

    const response = await authAPI.twoFactorChallenge(payload)
    const { user: userData, token } = response.data

    // Clear pending credentials
    sessionStorage.removeItem('2fa_email')
    sessionStorage.removeItem('2fa_password')

    // Store auth data
    authStore.setToken(token)
    authStore.setUser({
      id: userData.id,
      name: userData.name,
      email: userData.email,
      role: userData.role as AuthUser['role'],
      company: (userData.company as Record<string, string>)?.name || '',
      company_id: userData.company_id,
      emailVerified: true,
      twoFactorEnabled: true,
      createdAt: null,
    })

    router.push({ name: 'dashboard' })
  } catch (err: unknown) {
    const error = err as {
      response?: { data?: { errors?: Record<string, string[]>; message?: string } }
    }
    if (error.response?.data?.errors) {
      const fieldErrors = error.response.data.errors
      errors.value = Object.values(fieldErrors).flat()
    } else if (error.response?.data?.message) {
      errors.value = [error.response.data.message]
    } else {
      errors.value = ['An unexpected error occurred. Please try again.']
    }
  } finally {
    loading.value = false
  }
}
</script>
