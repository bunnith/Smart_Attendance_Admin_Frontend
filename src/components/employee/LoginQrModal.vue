<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="visible"
        class="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        @click.self="$emit('close')"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

        <!-- Modal -->
        <div
          class="relative w-full max-w-sm rounded-2xl border border-white/15 bg-[#0f1129]/95 backdrop-blur-xl shadow-2xl overflow-hidden"
        >
          <!-- Close button -->
          <button
            @click="$emit('close')"
            class="absolute top-3 right-3 z-10 p-1.5 rounded-lg bg-white/8 hover:bg-white/15 transition"
          >
            <svg
              class="w-4 h-4 opacity-60"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Loading state -->
          <div v-if="loading" class="flex flex-col items-center justify-center py-16 px-6 gap-4">
            <svg class="w-8 h-8 animate-spin text-blue-400" fill="none" viewBox="0 0 24 24">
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
            <p class="text-sm opacity-50">Generating QR code...</p>
          </div>

          <!-- Error state -->
          <div
            v-else-if="error"
            class="flex flex-col items-center justify-center py-16 px-6 gap-4 text-center"
          >
            <div class="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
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
                  d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                />
              </svg>
            </div>
            <p class="text-sm text-red-400">{{ error }}</p>
            <button
              @click="generate"
              class="px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-sm hover:bg-white/15 transition"
            >
              Try Again
            </button>
          </div>

          <!-- Success state -->
          <div v-else class="flex flex-col items-center py-6 px-6">
            <!-- Header -->
            <div class="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center mb-3">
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
                  d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75Z"
                />
              </svg>
            </div>
            <h3 class="text-lg font-bold mb-0.5">Login QR Code</h3>
            <p class="text-xs opacity-50 mb-5">{{ employeeName }}</p>

            <!-- QR Code -->
            <div class="bg-white rounded-2xl p-4 mb-5 shadow-lg shadow-blue-500/10">
              <canvas ref="qrCanvas" class="block"></canvas>
            </div>

            <!-- Expiry -->
            <div
              class="flex items-center gap-2 mb-5 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20"
            >
              <svg
                class="w-4 h-4 text-amber-400 shrink-0"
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
              <span class="text-xs text-amber-300"
                >Expires in <strong>{{ timeLeft }}</strong></span
              >
            </div>

            <!-- Instructions -->
            <div class="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 mb-5">
              <p class="text-[11px] opacity-40 leading-relaxed text-center">
                Employee scans this QR code with the mobile app to log in and bind their device.
                Each QR code can only be used once.
              </p>
            </div>

            <!-- Action buttons -->
            <div class="flex gap-2 w-full">
              <button
                @click="downloadQr"
                class="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/8 border border-white/15 text-sm font-medium hover:bg-white/15 transition"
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
                    d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                  />
                </svg>
                Download
              </button>
              <button
                @click="generate"
                class="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-sm font-medium shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transition-all"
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
                Regenerate
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue'
import QRCode from 'qrcode'
import { employeeAPI } from '@/api/admin/employees.api'

const props = defineProps<{
  visible: boolean
  employeeId: number
  employeeName: string
}>()

defineEmits<{ close: [] }>()

const loading = ref(false)
const error = ref('')
const token = ref('')
const expiresAt = ref('')
const timeLeft = ref('24h 00m')
const qrCanvas = ref<HTMLCanvasElement | null>(null)

let countdownTimer: ReturnType<typeof setInterval> | null = null

async function generate() {
  loading.value = true
  error.value = ''
  token.value = ''

  try {
    const res = await employeeAPI.generateLoginQr(props.employeeId)
    token.value = res.data.token
    expiresAt.value = res.data.expires_at
    loading.value = false // ← move this BEFORE nextTick

    await nextTick() // wait for canvas to appear in DOM
    await renderQr()
    startCountdown()
  } catch (err: any) {
    error.value = err?.response?.data?.message || 'Failed to generate QR code.'
    loading.value = false
  }
}

async function renderQr() {
  if (!qrCanvas.value || !token.value) return

  await QRCode.toCanvas(qrCanvas.value, token.value, {
    width: 220,
    margin: 0,
    color: {
      dark: '#1e1b4b',
      light: '#ffffff',
    },
    errorCorrectionLevel: 'H',
  })
}

function startCountdown() {
  if (countdownTimer) clearInterval(countdownTimer)

  countdownTimer = setInterval(() => {
    if (!expiresAt.value) return

    const diff = new Date(expiresAt.value).getTime() - Date.now()
    if (diff <= 0) {
      timeLeft.value = 'Expired'
      if (countdownTimer) clearInterval(countdownTimer)
      return
    }

    const hours = Math.floor(diff / 3600000)
    const minutes = Math.floor((diff % 3600000) / 60000)
    const seconds = Math.floor((diff % 60000) / 1000)
    timeLeft.value = `${hours}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`
  }, 1000)
}

function downloadQr() {
  if (!qrCanvas.value) return

  const link = document.createElement('a')
  link.download = `login-qr-${props.employeeName.replace(/\s+/g, '_')}.png`
  link.href = qrCanvas.value.toDataURL('image/png')
  link.click()
}

watch(
  () => props.visible,
  (val) => {
    if (val) generate()
    else if (countdownTimer) clearInterval(countdownTimer)
  },
)

onMounted(() => {
  if (props.visible) generate()
})

onUnmounted(() => {
  if (countdownTimer) clearInterval(countdownTimer)
})
</script>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;
}
.modal-fade-enter-active .relative,
.modal-fade-leave-active .relative {
  transition: transform 0.2s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-fade-enter-from .relative {
  transform: scale(0.95);
}
</style>
