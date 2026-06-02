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
          class="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#0f1129]/95 backdrop-blur-xl shadow-2xl overflow-hidden"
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
            <svg class="w-8 h-8 animate-spin text-violet-400" fill="none" viewBox="0 0 24 24">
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
            <p class="text-sm opacity-50">Loading QR code...</p>
          </div>

          <!-- No QR state -->
          <div
            v-else-if="!qrToken"
            class="flex flex-col items-center justify-center py-16 px-6 gap-4 text-center"
          >
            <div class="w-14 h-14 rounded-full bg-amber-500/20 flex items-center justify-center">
              <svg
                class="w-7 h-7 text-amber-400"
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
              </svg>
            </div>
            <div>
              <p class="text-base font-medium mb-1">No QR Code Generated</p>
              <p class="text-xs opacity-50">Generate a QR code for employees to scan</p>
            </div>
            <button
              @click="generateQr"
              :disabled="generating"
              class="mt-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-sm font-medium shadow-lg shadow-violet-600/25 hover:shadow-violet-600/40 transition-all disabled:opacity-50"
            >
              <span v-if="generating">Generating...</span>
              <span v-else>Generate QR Code</span>
            </button>
          </div>

          <!-- Success state with QR -->
          <div v-else class="flex flex-col items-center py-6 px-6">
            <!-- Header -->
            <div
              class="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center mb-3"
            >
              <svg
                class="w-6 h-6 text-violet-400"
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
            <h3 class="text-lg font-bold mb-0.5">Attendance QR Code</h3>
            <p class="text-sm opacity-70 mb-1">{{ locationName }}</p>
            <p class="text-xs opacity-40 mb-5">Scan to check in / check out</p>

            <!-- QR Code -->
            <div class="bg-white rounded-2xl p-5 mb-5 shadow-lg shadow-violet-500/10">
              <canvas ref="qrCanvas" class="block"></canvas>
            </div>

            <!-- Status badge -->
            <div
              class="flex items-center gap-2 mb-5 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20"
            >
              <div class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <span class="text-xs text-emerald-300 font-medium">Active - Ready for scanning</span>
            </div>

            <!-- Instructions -->
            <div class="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 mb-5">
              <p class="text-[11px] opacity-40 leading-relaxed text-center">
                Employees can scan this QR code with the mobile app to check in or check out.
                Display this on a screen or print it for your office entrance.
              </p>
            </div>

            <!-- Action buttons -->
            <div class="flex gap-2 w-full">
              <button
                @click="printQr"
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
                    d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Zm-3 0h.008v.008H15V10.5Z"
                  />
                </svg>
                Print
              </button>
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
                @click="regenerateQr"
                :disabled="generating"
                class="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-sm font-medium shadow-lg shadow-violet-600/25 hover:shadow-violet-600/40 transition-all disabled:opacity-50"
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
                <span v-if="generating">...</span>
                <span v-else>Regenerate</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import QRCode from 'qrcode'
import { qrAttendanceAPI } from '@/api/admin/qr-attendance.api'

const props = defineProps<{
  visible: boolean
  locationId: number
  locationName: string
  initialQrToken?: string | null
}>()

const emit = defineEmits<{
  close: []
  generated: [token: string]
}>()

const loading = ref(false)
const generating = ref(false)
const qrToken = ref<string | null>(props.initialQrToken || null)
const qrCanvas = ref<HTMLCanvasElement | null>(null)

async function loadQr() {
  if (props.initialQrToken) {
    qrToken.value = props.initialQrToken
    await nextTick()
    await renderQr()
    return
  }

  loading.value = true
  try {
    const res = await qrAttendanceAPI.getQr(props.locationId)
    qrToken.value = res.data.qr_code?.qr_token || null
    if (qrToken.value) {
      await nextTick()
      await renderQr()
    }
  } catch (err) {
    console.error('Failed to load QR:', err)
    qrToken.value = null
  } finally {
    loading.value = false
  }
}

async function generateQr() {
  generating.value = true
  try {
    const res = await qrAttendanceAPI.generateQr(props.locationId)
    qrToken.value = res.data.qr_code?.qr_token || null
    if (qrToken.value) {
      await nextTick()
      await renderQr()
      emit('generated', qrToken.value)
    }
  } catch (err) {
    console.error('Failed to generate QR:', err)
  } finally {
    generating.value = false
  }
}

async function regenerateQr() {
  await generateQr()
}

async function renderQr() {
  if (!qrCanvas.value || !qrToken.value) return

  await QRCode.toCanvas(qrCanvas.value, qrToken.value, {
    width: 280,
    margin: 0,
    color: {
      dark: '#1e1b4b',
      light: '#ffffff',
    },
    errorCorrectionLevel: 'H',
  })
}

function downloadQr() {
  if (!qrCanvas.value) return

  const link = document.createElement('a')
  link.download = `attendance-qr-${props.locationName.replace(/\s+/g, '_')}.png`
  link.href = qrCanvas.value.toDataURL('image/png')
  link.click()
}

function printQr() {
  if (!qrCanvas.value) return

  const dataUrl = qrCanvas.value.toDataURL('image/png')
  const printWindow = window.open('', '_blank')
  if (!printWindow) return

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>QR Code - ${props.locationName}</title>
        <style>
          body {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            margin: 0;
            font-family: system-ui, -apple-system, sans-serif;
          }
          h1 { font-size: 24px; margin-bottom: 8px; }
          p { color: #666; margin-bottom: 24px; }
          img { border: 1px solid #eee; padding: 16px; }
          .instructions { 
            margin-top: 24px; 
            padding: 16px; 
            background: #f5f5f5; 
            border-radius: 8px;
            max-width: 300px;
            text-align: center;
            font-size: 14px;
            color: #666;
          }
        </style>
      </head>
      <body>
        <h1>${props.locationName}</h1>
        <p>Attendance QR Code</p>
        <img src="${dataUrl}" alt="QR Code" />
        <div class="instructions">
          Scan this QR code with the mobile app to check in or check out.
        </div>
        <script>window.onload = () => { window.print(); }<\/script>
      </body>
    </html>
  `)
  printWindow.document.close()
}

watch(
  () => props.visible,
  (val) => {
    if (val) {
      qrToken.value = props.initialQrToken || null
      loadQr()
    }
  },
)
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
