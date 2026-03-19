<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center gap-3 mb-6">
      <div
        class="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center"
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
            d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z"
          />
        </svg>
      </div>
      <div>
        <h3 class="text-lg font-bold">Custom Theme</h3>
        <p class="text-sm opacity-60">Colors, gradients, and custom CSS</p>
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

    <form @submit.prevent="save" class="space-y-8">
      <!-- Quick Presets -->
      <div>
        <h4 class="text-sm font-bold opacity-80 mb-3">Quick Presets</h4>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          <button
            v-for="p in presets"
            :key="p.name"
            type="button"
            @click="applyPreset(p)"
            class="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-center group"
          >
            <div class="flex justify-center gap-1 mb-2">
              <div
                v-for="c in p.swatches"
                :key="c"
                :style="{ backgroundColor: c }"
                class="w-4 h-4 rounded-full border border-white/20"
              ></div>
            </div>
            <span class="text-xs font-medium opacity-60 group-hover:opacity-100">{{ p.name }}</span>
          </button>
        </div>
      </div>

      <!-- Color Palette -->
      <div>
        <h4 class="text-sm font-bold opacity-80 mb-3">Color Palette</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div
            v-for="c in colorFields"
            :key="c.key"
            class="p-3 rounded-xl bg-white/5 border border-white/10"
          >
            <label class="block text-xs font-medium mb-2 opacity-60">{{ c.label }}</label>
            <div class="flex items-center gap-2">
              <input
                type="color"
                :value="(form as any)[c.key]"
                @input="(e: Event) => ((form as any)[c.key] = (e.target as HTMLInputElement).value)"
                class="w-10 h-10 rounded-lg cursor-pointer border border-white/20 bg-transparent"
              />
              <input
                type="text"
                :value="(form as any)[c.key]"
                @input="(e: Event) => ((form as any)[c.key] = (e.target as HTMLInputElement).value)"
                class="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-xs font-mono text-inherit outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Background Gradients -->
      <div>
        <h4 class="text-sm font-bold opacity-80 mb-3">Background Gradients</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Dark Mode -->
          <div class="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
            <h5 class="text-xs font-bold opacity-60 uppercase tracking-wider">Dark Mode</h5>
            <div
              class="h-6 rounded-lg"
              :style="{
                background: `linear-gradient(to right, ${form.dark_grad_from}, ${form.dark_grad_via}, ${form.dark_grad_to})`,
              }"
            ></div>
            <div class="grid grid-cols-3 gap-2">
              <div>
                <label class="block text-[10px] opacity-50 mb-1">From</label>
                <input
                  type="color"
                  v-model="form.dark_grad_from"
                  class="w-8 h-8 rounded cursor-pointer border border-white/20 bg-transparent"
                />
              </div>
              <div>
                <label class="block text-[10px] opacity-50 mb-1">Via</label>
                <input
                  type="color"
                  v-model="form.dark_grad_via"
                  class="w-8 h-8 rounded cursor-pointer border border-white/20 bg-transparent"
                />
              </div>
              <div>
                <label class="block text-[10px] opacity-50 mb-1">To</label>
                <input
                  type="color"
                  v-model="form.dark_grad_to"
                  class="w-8 h-8 rounded cursor-pointer border border-white/20 bg-transparent"
                />
              </div>
            </div>
          </div>
          <!-- Light Mode -->
          <div class="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
            <h5 class="text-xs font-bold opacity-60 uppercase tracking-wider">Light Mode</h5>
            <div
              class="h-6 rounded-lg"
              :style="{
                background: `linear-gradient(to right, ${form.light_grad_from}, ${form.light_grad_via}, ${form.light_grad_to})`,
              }"
            ></div>
            <div class="grid grid-cols-3 gap-2">
              <div>
                <label class="block text-[10px] opacity-50 mb-1">From</label>
                <input
                  type="color"
                  v-model="form.light_grad_from"
                  class="w-8 h-8 rounded cursor-pointer border border-white/20 bg-transparent"
                />
              </div>
              <div>
                <label class="block text-[10px] opacity-50 mb-1">Via</label>
                <input
                  type="color"
                  v-model="form.light_grad_via"
                  class="w-8 h-8 rounded cursor-pointer border border-white/20 bg-transparent"
                />
              </div>
              <div>
                <label class="block text-[10px] opacity-50 mb-1">To</label>
                <input
                  type="color"
                  v-model="form.light_grad_to"
                  class="w-8 h-8 rounded cursor-pointer border border-white/20 bg-transparent"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-3 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
          <p class="text-xs opacity-70">
            <strong class="text-indigo-300">Note:</strong> Glass morphism settings are in the
            <strong>Default Theme</strong> panel (Theme Designer).
          </p>
        </div>
      </div>

      <!-- Custom CSS Plugin -->
      <div>
        <h4 class="text-sm font-bold opacity-80 mb-3">Custom CSS Plugin</h4>
        <div class="flex gap-2 mb-4 border-b border-white/10 pb-3">
          <button
            v-for="ct in cssTabs"
            :key="ct.key"
            type="button"
            @click="cssTab = ct.key"
            :class="
              cssTab === ct.key ? 'bg-violet-600 text-white' : 'bg-white/10 hover:bg-white/20'
            "
            class="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
          >
            {{ ct.label }}
          </button>
        </div>
        <div v-for="ct in cssTabs" :key="ct.key" v-show="cssTab === ct.key" class="space-y-3">
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="(form as any)[ct.enableKey]" class="sr-only peer" />
            <div
              class="w-9 h-5 bg-white/20 rounded-full peer peer-checked:bg-emerald-600 after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"
            ></div>
            <span class="ml-2 text-sm">Enable {{ ct.label }} CSS</span>
          </label>
          <textarea
            v-model="(form as any)[ct.cssKey]"
            rows="10"
            :placeholder="ct.placeholder"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm font-mono text-inherit outline-none focus:border-violet-400/50"
          ></textarea>
        </div>
        <div class="mt-3 p-3 rounded-xl bg-violet-500/10 border border-violet-500/20">
          <p class="text-xs opacity-70">
            Use CSS variables like
            <code class="bg-white/10 px-1 rounded">var(--color-primary)</code> for theme-aware
            styling.
          </p>
        </div>
      </div>

      <!-- Action Bar -->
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
            Reset to Defaults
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
          Save Theme
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'

const colorFields = [
  { key: 'primary', label: 'Primary' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'accent', label: 'Accent' },
  { key: 'success', label: 'Success' },
  { key: 'warning', label: 'Warning' },
  { key: 'danger', label: 'Danger' },
]

const cssTabs = [
  {
    key: 'global',
    label: 'Global',
    enableKey: 'css_global_enabled',
    cssKey: 'css_global',
    placeholder: '/* Global CSS */\nbody { ... }',
  },
  {
    key: 'landing',
    label: 'Landing',
    enableKey: 'css_landing_enabled',
    cssKey: 'css_landing',
    placeholder: '/* Landing page CSS */\n.hero { ... }',
  },
  {
    key: 'dashboard',
    label: 'Dashboard',
    enableKey: 'css_dashboard_enabled',
    cssKey: 'css_dashboard',
    placeholder: '/* Dashboard CSS */\n.sidebar { ... }',
  },
]
const cssTab = ref('global')

const presets = [
  {
    name: 'Ocean',
    swatches: ['#3b82f6', '#06b6d4', '#10b981'],
    values: {
      primary: '#3b82f6',
      secondary: '#06b6d4',
      accent: '#8b5cf6',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
    },
  },
  {
    name: 'Sunset',
    swatches: ['#f97316', '#ef4444', '#ec4899'],
    values: {
      primary: '#f97316',
      secondary: '#ef4444',
      accent: '#ec4899',
      success: '#22c55e',
      warning: '#eab308',
      danger: '#dc2626',
    },
  },
  {
    name: 'Forest',
    swatches: ['#22c55e', '#14b8a6', '#06b6d4'],
    values: {
      primary: '#22c55e',
      secondary: '#14b8a6',
      accent: '#06b6d4',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
    },
  },
  {
    name: 'Royal',
    swatches: ['#8b5cf6', '#6366f1', '#a855f7'],
    values: {
      primary: '#8b5cf6',
      secondary: '#6366f1',
      accent: '#a855f7',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
    },
  },
  {
    name: 'Midnight',
    swatches: ['#1e293b', '#334155', '#475569'],
    values: {
      primary: '#3b82f6',
      secondary: '#64748b',
      accent: '#94a3b8',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
    },
  },
  {
    name: 'Rose',
    swatches: ['#f43f5e', '#ec4899', '#d946ef'],
    values: {
      primary: '#f43f5e',
      secondary: '#ec4899',
      accent: '#d946ef',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
    },
  },
]

const defaults = {
  primary: '#3b82f6',
  secondary: '#06b6d4',
  accent: '#8b5cf6',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  dark_grad_from: '#0f172a',
  dark_grad_via: '#1e1b4b',
  dark_grad_to: '#0f172a',
  light_grad_from: '#f8fafc',
  light_grad_via: '#e0e7ff',
  light_grad_to: '#f8fafc',
  css_global_enabled: false,
  css_global: '',
  css_landing_enabled: false,
  css_landing: '',
  css_dashboard_enabled: false,
  css_dashboard: '',
}

const form = reactive({ ...defaults })
const savedForm = reactive({ ...defaults })
const saving = ref(false)
const successMessage = ref('')

const isDirty = computed(() => JSON.stringify(form) !== JSON.stringify(savedForm))

function revert() {
  Object.assign(form, JSON.parse(JSON.stringify(savedForm)))
}
function resetDefaults() {
  Object.assign(form, { ...defaults })
}
function applyPreset(p: (typeof presets)[0]) {
  Object.assign(form, p.values)
}

async function save() {
  saving.value = true
  try {
    /* TODO: API PUT /api/admin/settings/custom-theme */
    Object.assign(savedForm, JSON.parse(JSON.stringify(form)))
    successMessage.value = 'Custom theme saved!'
    setTimeout(() => (successMessage.value = ''), 3000)
  } finally {
    saving.value = false
  }
}
</script>
