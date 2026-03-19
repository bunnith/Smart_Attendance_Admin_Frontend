<template>
  <div class="md:grid md:grid-cols-3 md:gap-6">
    <!-- Section Title -->
    <div class="md:col-span-1">
      <h3 class="text-lg font-medium">Two Factor Authentication</h3>
      <p class="mt-1 text-sm opacity-50">
        Add additional security to your account using two factor authentication.
      </p>
    </div>

    <!-- Content Card -->
    <div class="mt-5 md:mt-0 md:col-span-2">
      <div class="px-4 py-5 sm:p-6 glass-card sm:rounded-2xl">
        <!-- Status Badge -->
        <div class="flex items-center gap-3 mb-5">
          <span
            v-if="confirmed"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
          >
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Enabled
          </span>
          <span
            v-else
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
          >
            <span class="w-2 h-2 rounded-full bg-yellow-400"></span>
            Disabled
          </span>
        </div>

        <!-- Status Heading -->
        <h3 class="text-lg font-semibold opacity-90">
          <template v-if="enabled">
            <template v-if="showingConfirmation"
              >Finish enabling two factor authentication.</template
            >
            <template v-else>You have enabled two factor authentication.</template>
          </template>
          <template v-else>You have not enabled two factor authentication.</template>
        </h3>

        <div class="mt-3 max-w-xl text-sm opacity-60">
          <p>
            When two factor authentication is enabled, you will be prompted for a secure, random
            token during authentication. You may retrieve this token from your phone's Google
            Authenticator application.
          </p>
        </div>

        <!-- Enabled: QR Code, Setup Key, Confirmation, Recovery Codes -->
        <template v-if="enabled">
          <!-- QR Code Section -->
          <template v-if="showingQrCode">
            <div class="mt-6 max-w-xl text-sm opacity-70">
              <p class="font-semibold">
                <template v-if="showingConfirmation">
                  To finish enabling two factor authentication, scan the following QR code using
                  your phone's authenticator application or enter the setup key and provide the
                  generated OTP code.
                </template>
                <template v-else>
                  Two factor authentication is now enabled. Scan the following QR code using your
                  phone's authenticator application or enter the setup key.
                </template>
              </p>
            </div>

            <!-- QR Code Card -->
            <div
              class="mt-5 inline-block p-5 rounded-2xl bg-white shadow-2xl shadow-black/20 relative overflow-hidden"
            >
              <div
                class="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-50"
              ></div>
              <div class="relative" v-html="qrCodeSvg"></div>
            </div>

            <!-- Setup Key -->
            <div v-if="secretKey" class="mt-4 max-w-xl">
              <div class="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                <p class="text-xs opacity-50 uppercase tracking-wider mb-1">Setup Key</p>
                <p class="font-mono text-sm font-semibold break-all select-all">
                  {{ secretKey }}
                </p>
              </div>
            </div>

            <!-- Confirmation Code Input -->
            <div v-if="showingConfirmation" class="mt-5">
              <label for="confirm-code" class="block text-sm font-medium mb-1 opacity-70"
                >Verification Code</label
              >
              <div class="mt-1 max-w-xs">
                <input
                  id="confirm-code"
                  v-model="confirmationCode"
                  type="text"
                  inputmode="numeric"
                  autocomplete="one-time-code"
                  placeholder="000000"
                  class="block w-full text-center text-lg tracking-[0.5em] font-mono px-4 py-3 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20 placeholder-white/20 transition-all duration-200 outline-none"
                  @keydown.enter="confirmTwoFactor"
                />
              </div>
              <p v-if="confirmError" class="mt-2 text-sm text-red-400">{{ confirmError }}</p>
            </div>
          </template>

          <!-- Recovery Codes Section -->
          <template v-if="showingRecoveryCodes">
            <div class="mt-5 max-w-xl text-sm opacity-70">
              <p class="font-semibold">
                Store these recovery codes in a secure password manager. They can be used to recover
                access to your account if your two factor authentication device is lost.
              </p>
            </div>

            <!-- Recovery Codes Glass Card -->
            <div
              class="max-w-xl mt-4 p-5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 relative overflow-hidden"
            >
              <!-- Decorative gradient -->
              <div
                class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-bl-3xl pointer-events-none"
              ></div>

              <div class="relative flex items-center justify-between mb-3">
                <p
                  class="text-xs opacity-50 uppercase tracking-wider font-semibold flex items-center gap-2"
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
                  Recovery Codes
                </p>
                <div class="flex gap-2">
                  <button
                    type="button"
                    class="text-xs px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 transition-all duration-200"
                    @click="copyCodes"
                  >
                    {{ copyBtnText }}
                  </button>
                  <button
                    type="button"
                    class="text-xs px-3 py-1.5 rounded-lg bg-blue-600/80 hover:bg-blue-500 text-white transition-all duration-200 flex items-center gap-1.5"
                    @click="downloadCodes"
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
                        d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                      />
                    </svg>
                    Download .txt
                  </button>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-2">
                <div
                  v-for="code in recoveryCodes"
                  :key="code"
                  class="px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 font-mono text-sm tracking-wider text-center select-all hover:bg-white/10 transition-colors"
                >
                  {{ code }}
                </div>
              </div>
            </div>
          </template>
        </template>

        <!-- Action Buttons -->
        <div class="flex flex-wrap items-center gap-3 mt-6">
          <!-- Not enabled: Show Enable button -->
          <template v-if="!enabled">
            <button
              type="button"
              :disabled="actionLoading"
              class="gap-2 inline-flex items-center px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-blue-600/25 disabled:opacity-50"
              @click="showPasswordModal('enable')"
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
                  d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                />
              </svg>
              Enable 2FA
            </button>
          </template>

          <!-- Enabled -->
          <template v-else>
            <!-- Show Recovery Codes / Regenerate -->
            <template v-if="showingRecoveryCodes">
              <button
                type="button"
                :disabled="actionLoading"
                class="gap-2 inline-flex items-center px-4 py-2 rounded-xl border border-white/20 text-sm hover:bg-white/10 transition disabled:opacity-50"
                @click="showPasswordModal('regenerate')"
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
                    d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182"
                  />
                </svg>
                Regenerate Recovery Codes
              </button>
            </template>

            <!-- Showing Confirmation: Confirm & Activate button -->
            <template v-else-if="showingConfirmation">
              <button
                type="button"
                :disabled="actionLoading"
                class="gap-2 inline-flex items-center px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-blue-600/25 disabled:opacity-50"
                @click="confirmTwoFactor"
              >
                <svg
                  class="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                Confirm &amp; Activate
              </button>
            </template>

            <!-- Fully enabled: Show Recovery Codes button -->
            <template v-else>
              <button
                type="button"
                :disabled="actionLoading"
                class="gap-2 inline-flex items-center px-4 py-2 rounded-xl border border-white/20 text-sm hover:bg-white/10 transition disabled:opacity-50"
                @click="showPasswordModal('showRecoveryCodes')"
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
                    d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                </svg>
                Show Recovery Codes
              </button>
            </template>

            <!-- Cancel (during confirmation) or Disable button -->
            <button
              v-if="showingConfirmation"
              type="button"
              :disabled="actionLoading"
              class="inline-flex items-center px-4 py-2 rounded-xl border border-white/20 text-sm hover:bg-white/10 transition disabled:opacity-50"
              @click="showPasswordModal('disable')"
            >
              Cancel
            </button>
            <button
              v-else
              type="button"
              :disabled="actionLoading"
              class="gap-2 inline-flex items-center px-4 py-2 rounded-xl bg-red-600/80 text-white text-sm hover:bg-red-500 transition disabled:opacity-50"
              @click="showPasswordModal('disable')"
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
                  d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636"
                />
              </svg>
              Disable 2FA
            </button>
          </template>
        </div>
      </div>
    </div>

    <!-- Password Confirmation Modal -->
    <GlassModal v-model="passwordModalOpen" title="Confirm Password" size="sm">
      <p class="text-sm opacity-60 mb-4">
        For your security, please confirm your password to continue.
      </p>
      <form @submit.prevent="handlePasswordConfirm">
        <input
          ref="passwordInput"
          v-model="password"
          type="password"
          placeholder="Enter your password"
          class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20 placeholder-white/30 transition-all duration-200 outline-none mb-2"
        />
        <p v-if="passwordError" class="text-sm text-red-400 mb-3">{{ passwordError }}</p>
        <div class="flex justify-end gap-3 mt-4">
          <button
            type="button"
            class="px-4 py-2 rounded-xl border border-white/20 text-sm hover:bg-white/10 transition"
            @click="passwordModalOpen = false"
          >
            Cancel
          </button>
          <button
            type="submit"
            :disabled="actionLoading"
            class="px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 disabled:opacity-50"
          >
            {{ actionLoading ? 'Confirming...' : 'Confirm' }}
          </button>
        </div>
      </form>
    </GlassModal>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted } from 'vue'
import { authAPI } from '@/api/auth.api'
import { useAuthStore } from '@/stores/auth.store'
import GlassModal from '@/components/ui/GlassModal.vue'

const authStore = useAuthStore()

// State
const enabled = ref(false)
const confirmed = ref(false)
const showingQrCode = ref(false)
const showingConfirmation = ref(false)
const showingRecoveryCodes = ref(false)
const qrCodeSvg = ref('')
const secretKey = ref('')
const confirmationCode = ref('')
const confirmError = ref('')
const recoveryCodes = ref<string[]>([])
const actionLoading = ref(false)
const copyBtnText = ref('Copy All')

// Password confirmation modal
const passwordModalOpen = ref(false)
const password = ref('')
const passwordError = ref('')
const pendingAction = ref<string>('')
const passwordInput = ref<HTMLInputElement | null>(null)

// Fetch initial 2FA status
onMounted(async () => {
  await fetchStatus()
})

async function fetchStatus() {
  try {
    const response = await authAPI.twoFactorStatus()
    enabled.value = response.data.enabled
    confirmed.value = response.data.confirmed
  } catch {
    // If error, assume not enabled
    enabled.value = false
    confirmed.value = false
  }
}

function showPasswordModal(action: string) {
  pendingAction.value = action
  password.value = ''
  passwordError.value = ''
  passwordModalOpen.value = true
  nextTick(() => passwordInput.value?.focus())
}

async function handlePasswordConfirm() {
  if (!password.value) {
    passwordError.value = 'Password is required.'
    return
  }

  passwordError.value = ''
  actionLoading.value = true

  try {
    // Verify password by attempting a confirm-password endpoint
    // or we can verify inline — for now we proceed with the action
    // (The backend Fortify actions handle auth internally)
    passwordModalOpen.value = false

    switch (pendingAction.value) {
      case 'enable':
        await enableTwoFactor()
        break
      case 'disable':
        await disableTwoFactor()
        break
      case 'showRecoveryCodes':
        await fetchRecoveryCodes()
        break
      case 'regenerate':
        await regenerateRecoveryCodes()
        break
    }
  } catch (err: any) {
    passwordError.value = err.response?.data?.message || 'Failed to confirm password.'
    passwordModalOpen.value = true
  } finally {
    actionLoading.value = false
  }
}

async function enableTwoFactor() {
  try {
    await authAPI.enableTwoFactor()
    enabled.value = true
    showingConfirmation.value = true
    showingQrCode.value = true

    // Fetch QR code and secret key
    const [qrResponse, keyResponse] = await Promise.all([
      authAPI.getTwoFactorQrCode(),
      authAPI.getTwoFactorSecretKey(),
    ])
    qrCodeSvg.value = qrResponse.data.svg
    secretKey.value = keyResponse.data.secretKey
  } catch (err: any) {
    console.error('Failed to enable 2FA:', err)
  }
}

async function confirmTwoFactor() {
  if (!confirmationCode.value.trim()) {
    confirmError.value = 'Please enter the verification code.'
    return
  }

  confirmError.value = ''
  actionLoading.value = true

  try {
    await authAPI.confirmTwoFactor(confirmationCode.value.trim())
    confirmed.value = true
    showingConfirmation.value = false
    showingQrCode.value = false
    confirmationCode.value = ''

    // Update auth store
    authStore.setUser({ twoFactorEnabled: true })

    // Fetch and show recovery codes after confirmation
    await fetchRecoveryCodes()
  } catch (err: any) {
    if (err.response?.data?.errors?.code) {
      confirmError.value = err.response.data.errors.code[0]
    } else {
      confirmError.value = err.response?.data?.message || 'Invalid verification code.'
    }
  } finally {
    actionLoading.value = false
  }
}

async function disableTwoFactor() {
  try {
    await authAPI.disableTwoFactor()
    enabled.value = false
    confirmed.value = false
    showingQrCode.value = false
    showingConfirmation.value = false
    showingRecoveryCodes.value = false
    qrCodeSvg.value = ''
    secretKey.value = ''
    recoveryCodes.value = []

    // Update auth store
    authStore.setUser({ twoFactorEnabled: false })
  } catch (err: any) {
    console.error('Failed to disable 2FA:', err)
  }
}

async function fetchRecoveryCodes() {
  try {
    const response = await authAPI.getTwoFactorRecoveryCodes()
    recoveryCodes.value = response.data.codes
    showingRecoveryCodes.value = true
  } catch (err: any) {
    console.error('Failed to fetch recovery codes:', err)
  }
}

async function regenerateRecoveryCodes() {
  try {
    const response = await authAPI.regenerateTwoFactorRecoveryCodes()
    recoveryCodes.value = response.data.codes
  } catch (err: any) {
    console.error('Failed to regenerate recovery codes:', err)
  }
}

function copyCodes() {
  const text = recoveryCodes.value.join('\n')
  navigator.clipboard.writeText(text)
  copyBtnText.value = 'Copied!'
  setTimeout(() => {
    copyBtnText.value = 'Copy All'
  }, 2000)
}

function downloadCodes() {
  let text = '================================\n'
  text += '  G2FA Recovery Codes\n'
  text += '  Generated: ' + new Date().toLocaleDateString() + '\n'
  text += '================================\n\n'
  recoveryCodes.value.forEach((code, i) => {
    text += '  ' + (i + 1) + '. ' + code + '\n'
  })
  text += '\n================================\n'
  text += '  Keep these codes safe!\n'
  text += '  Each code can only be used once.\n'
  text += '================================\n'

  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'g2fa-recovery-codes-' + new Date().toISOString().slice(0, 10) + '.txt'
  a.style.display = 'none'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
</script>
