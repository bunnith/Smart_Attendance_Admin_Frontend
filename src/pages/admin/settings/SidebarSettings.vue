<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center gap-3 mb-6">
      <div
        class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center"
      >
        <svg
          class="w-5 h-5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6Zm0 9.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25Z"
          />
        </svg>
      </div>
      <div>
        <h3 class="text-lg font-bold">Sidebar Settings</h3>
        <p class="text-sm opacity-60">Customize sidebar dimensions and typography</p>
      </div>
    </div>

    <div
      v-if="successMessage"
      class="mb-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2"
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
          d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      </svg>
      {{ successMessage }}
    </div>
    <div
      v-if="isDirty"
      class="mb-4 p-3 rounded-xl bg-amber-500/15 border border-amber-500/25 text-amber-300 text-sm flex items-center justify-between"
    >
      <div class="flex items-center gap-2">
        <svg
          class="w-4 h-4 shrink-0 animate-pulse"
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
        <span>You have unsaved changes</span>
      </div>
      <button
        @click="revert"
        class="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500/20 border border-amber-500/30 hover:bg-amber-500/30 transition-colors"
      >
        Revert
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Controls -->
      <form @submit.prevent="save" class="space-y-6">
        <div v-for="s in sliders" :key="s.key">
          <div class="flex justify-between items-center mb-2">
            <label class="text-sm font-medium opacity-80">{{ s.label }}</label>
            <span class="text-xs font-mono px-2 py-0.5 rounded bg-white/10"
              >{{ (form as any)[s.key] }}{{ s.unit }}</span
            >
          </div>
          <input
            type="range"
            v-model.number="(form as any)[s.key]"
            :min="s.min"
            :max="s.max"
            :step="s.step"
            class="w-full h-2 rounded-full appearance-none bg-white/20 accent-indigo-500 cursor-pointer"
          />
          <div class="flex justify-between text-[10px] opacity-40 mt-1">
            <span>{{ s.min }}{{ s.unit }}</span
            ><span>{{ s.max }}{{ s.unit }}</span>
          </div>
        </div>

        <div class="flex items-center justify-between pt-4 border-t border-white/10">
          <div class="flex gap-2">
            <button
              v-if="isDirty"
              type="button"
              @click="revert"
              class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition-all flex items-center gap-2"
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
                  d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3"
                />
              </svg>
              Revert
            </button>
            <button
              type="button"
              @click="resetDefaults"
              class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition-all"
            >
              Reset Defaults
            </button>
          </div>
          <button
            type="submit"
            :disabled="saving"
            class="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all shadow-lg shadow-blue-600/25 flex items-center gap-2 disabled:opacity-50"
          >
            <svg v-if="saving" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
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
            Save
          </button>
        </div>
      </form>

      <!-- Live Preview -->
      <div>
        <h4 class="text-sm font-bold opacity-80 mb-3">Live Preview</h4>
        <div class="p-4 rounded-xl bg-white/5 border border-white/10">
          <!-- Mini sidebar preview -->
          <div
            class="rounded-lg bg-slate-800/80 border border-white/10 overflow-hidden"
            :style="{ width: form.width + 'px', maxWidth: '100%' }"
          >
            <div class="p-3 border-b border-white/10">
              <div
                class="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 mb-2"
              ></div>
            </div>
            <div class="p-2 space-y-1">
              <div
                class="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-600/30"
                :style="{ fontSize: form.fontSize + 'px' }"
              >
                <svg
                  :width="form.iconSize"
                  :height="form.iconSize"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                  />
                </svg>
                <span>Dashboard</span>
              </div>
              <div
                class="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 opacity-60"
                :style="{ fontSize: form.fontSize + 'px' }"
              >
                <svg
                  :width="form.iconSize"
                  :height="form.iconSize"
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
                <span>Profile</span>
              </div>
            </div>
          </div>
          <p class="text-xs opacity-40 mt-3">
            Collapsed: {{ form.collapsedWidth }}px · Expanded: {{ form.width }}px
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'

const sliders = [
  { key: 'width', label: 'Expanded Width', min: 280, max: 480, step: 10, unit: 'px' },
  { key: 'collapsedWidth', label: 'Collapsed Width', min: 56, max: 120, step: 2, unit: 'px' },
  { key: 'fontSize', label: 'Font Size', min: 11, max: 22, step: 1, unit: 'px' },
  { key: 'iconSize', label: 'Icon Size', min: 14, max: 32, step: 1, unit: 'px' },
]

const defaults = { width: 360, collapsedWidth: 72, fontSize: 15, iconSize: 20 }

const form = reactive({ ...defaults })
const savedForm = reactive({ ...defaults })
const saving = ref(false)
const successMessage = ref('')

const isDirty = computed(() => JSON.stringify(form) !== JSON.stringify(savedForm))

function revert() {
  Object.assign(form, { ...savedForm })
}
function resetDefaults() {
  Object.assign(form, { ...defaults })
}

async function save() {
  saving.value = true
  try {
    /* TODO: API PUT /api/admin/settings/sidebar */
    Object.assign(savedForm, { ...form })
    successMessage.value = 'Sidebar settings saved!'
    setTimeout(() => (successMessage.value = ''), 3000)
  } finally {
    saving.value = false
  }
}
</script>
