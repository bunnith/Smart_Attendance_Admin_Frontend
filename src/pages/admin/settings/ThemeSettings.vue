<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center gap-3 mb-6">
      <div
        class="w-10 h-10 rounded-xl bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center"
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
            d="M21.752 15.002A9.718 9.718 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
          />
        </svg>
      </div>
      <div>
        <h3 class="text-lg font-bold">Default Appearance</h3>
        <p class="text-sm opacity-60">
          Set default theme mode, glass style, and tune glass rendering details
        </p>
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
        <span>You have unsaved changes — preview is live</span>
      </div>
      <button
        @click="revert"
        class="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500/20 border border-amber-500/30 hover:bg-amber-500/30 transition-colors"
      >
        Revert All
      </button>
    </div>

    <!-- Theme Mode -->
    <div class="flex gap-4 mb-6">
      <button
        v-for="mode in modes"
        :key="mode.value"
        type="button"
        @click="form.defaultTheme = mode.value"
        :class="
          form.defaultTheme === mode.value
            ? 'border-blue-500 bg-blue-500/20 shadow-lg shadow-blue-500/20'
            : 'border-white/10 bg-white/5 hover:border-white/30'
        "
        class="flex-1 p-4 rounded-xl border-2 transition-all duration-200"
      >
        <div
          :class="mode.previewBg"
          class="w-full h-20 rounded-lg mb-3 flex items-center justify-center"
        >
          <svg
            class="w-8 h-8"
            :class="mode.iconClass"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" :d="mode.iconPath" />
          </svg>
        </div>
        <span class="block text-sm font-medium text-center">{{ mode.label }}</span>
      </button>
    </div>

    <!-- Glass Style Selector -->
    <h4 class="text-sm font-semibold uppercase tracking-wider opacity-70 mb-3">
      Default Glass Style
    </h4>
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3 mb-6">
      <button
        v-for="gs in glassStyles"
        :key="gs.value"
        type="button"
        @click="form.defaultGlassStyle = gs.value"
        :class="
          form.defaultGlassStyle === gs.value
            ? gs.activeClass
            : 'border-white/10 bg-white/5 hover:border-white/30'
        "
        class="p-4 rounded-xl border-2 text-left transition-all duration-200"
      >
        <div class="text-sm font-semibold mb-1">{{ gs.label }}</div>
        <p class="text-xs opacity-60">{{ gs.description }}</p>
      </button>
    </div>

    <!-- Live Preview -->
    <div class="mb-6 rounded-2xl border border-white/10 bg-white/5 p-5">
      <div class="flex items-center justify-between gap-4 mb-4">
        <h4 class="text-sm font-semibold uppercase tracking-wider opacity-70 shrink-0">
          Live Preview
        </h4>
        <span class="text-[11px] opacity-40 text-right"
          >Updates instantly while you drag controls</span
        >
      </div>
      <div
        class="glass-card rounded-2xl p-5"
        :style="{
          backdropFilter: `blur(${form.glassBlur}px) brightness(${form.glassBrightness}) saturate(${form.glassSaturation})`,
          backgroundColor: `rgba(${tintRGB.r}, ${tintRGB.g}, ${tintRGB.b}, ${form.glassBgOpacity})`,
          borderColor: `rgba(255,255,255,${form.glassBorderOpacity})`,
          boxShadow: `0 8px 32px rgba(0,0,0,${form.glassShadowOpacity})`,
        }"
      >
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs opacity-60">Preview Card</p>
            <p class="text-base font-semibold">Glass surface sample</p>
          </div>
          <span class="px-2 py-1 rounded-lg bg-white/10 text-xs font-medium uppercase">{{
            form.defaultGlassStyle
          }}</span>
        </div>
        <div class="mt-4 grid grid-cols-3 gap-2">
          <div class="h-10 rounded-xl bg-white/10"></div>
          <div class="h-10 rounded-xl bg-white/10"></div>
          <div class="h-10 rounded-xl bg-white/10"></div>
        </div>
      </div>
    </div>

    <!-- Per-Style Glass Controls -->
    <div class="border-t border-white/10 pt-5 mb-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wider opacity-70">
            {{ form.defaultGlassStyle }} Glass Controls
          </h4>
          <p class="text-[11px] opacity-40 mt-0.5">
            Settings saved independently for the <strong>{{ form.defaultGlassStyle }}</strong> style
          </p>
        </div>
        <div class="flex items-center gap-2">
          <span
            v-if="styleIsCustomised"
            class="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30"
            >Customised</span
          >
          <span v-else class="text-[10px] px-2 py-0.5 rounded-full bg-white/10 opacity-50"
            >Default</span
          >
          <button
            type="button"
            @click="resetStyleToDefaults"
            :disabled="!styleIsCustomised"
            :class="
              styleIsCustomised
                ? 'border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
                : 'border-white/10 bg-white/5 text-white/40 cursor-not-allowed'
            "
            class="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all flex items-center gap-1.5"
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
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182"
              />
            </svg>
            Reset to Defaults
          </button>
        </div>
      </div>

      <!-- Tint Color -->
      <div class="mb-4">
        <label class="block text-xs font-medium opacity-70 mb-2">Tint Color</label>
        <div
          class="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 max-w-md"
        >
          <input
            type="color"
            v-model="form.glassTintColor"
            class="w-10 h-10 rounded-lg cursor-pointer border-2 border-white/20 bg-transparent"
          />
          <input
            type="text"
            v-model="form.glassTintColor"
            class="flex-1 bg-transparent border-0 text-sm font-mono uppercase focus:outline-none text-inherit"
          />
        </div>
      </div>

      <!-- Glass Sliders -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div v-for="ctrl in glassControls" :key="ctrl.field">
          <div class="flex justify-between items-center mb-1">
            <span class="text-xs font-medium opacity-70">{{ ctrl.label }}</span>
            <span class="text-xs font-mono px-2 py-0.5 rounded-md bg-white/5 opacity-60"
              >{{ (form as any)[ctrl.field] }}{{ ctrl.unit }}</span
            >
          </div>
          <input
            type="range"
            v-model.number="(form as any)[ctrl.field]"
            :min="ctrl.min"
            :max="ctrl.max"
            :step="ctrl.step"
            class="w-full accent-indigo-500"
          />
          <p class="text-[10px] opacity-35 mt-1">{{ ctrl.help }}</p>
        </div>
      </div>

      <!-- Noise Texture -->
      <div class="mt-4">
        <label class="block text-xs font-medium opacity-70 mb-2"
          >Noise Texture (for 3D Glass)</label
        >
        <select
          v-model="form.glassNoiseTexture"
          class="w-full max-w-md rounded-xl bg-white/5 border border-white/10 text-sm outline-none text-inherit py-2 px-3 appearance-none"
        >
          <option value="rice-paper">Rice paper</option>
          <option value="egg-shell">Egg shell</option>
          <option value="ink-jet">Ink jet</option>
          <option value="coarse">Coarse</option>
          <option value="topology">Topology</option>
        </select>
      </div>
    </div>

    <!-- Font Colors -->
    <div class="border-t border-white/10 pt-5 mb-6">
      <h4 class="text-sm font-semibold uppercase tracking-wider opacity-70 mb-4">Font Colors</h4>
      <p class="text-xs opacity-40 mb-4">Set the global text color for dark and light modes.</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg">
        <div>
          <label class="block text-xs font-medium opacity-70 mb-2">Dark Mode Text</label>
          <div class="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
            <input
              type="color"
              v-model="form.fontColorDark"
              class="w-10 h-10 rounded-lg cursor-pointer border-2 border-white/20 bg-transparent"
            />
            <input
              type="text"
              v-model="form.fontColorDark"
              class="flex-1 bg-transparent border-0 text-sm font-mono uppercase focus:outline-none text-inherit"
            />
          </div>
          <div class="mt-2 px-3 py-2 rounded-lg border border-white/10" style="background: #0f172a">
            <p class="text-sm" :style="{ color: form.fontColorDark }">Sample dark text</p>
          </div>
        </div>
        <div>
          <label class="block text-xs font-medium opacity-70 mb-2">Light Mode Text</label>
          <div class="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
            <input
              type="color"
              v-model="form.fontColorLight"
              class="w-10 h-10 rounded-lg cursor-pointer border-2 border-white/20 bg-transparent"
            />
            <input
              type="text"
              v-model="form.fontColorLight"
              class="flex-1 bg-transparent border-0 text-sm font-mono uppercase focus:outline-none text-inherit"
            />
          </div>
          <div class="mt-2 px-3 py-2 rounded-lg border border-white/10" style="background: #f1f5f9">
            <p class="text-sm" :style="{ color: form.fontColorLight }">Sample light text</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Save / Revert Bar -->
    <div class="flex items-center justify-between">
      <button
        v-if="isDirty"
        type="button"
        @click="revert"
        class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition-all flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3"
          />
        </svg>
        Revert Changes
      </button>
      <div v-else></div>
      <button
        @click="save"
        :disabled="saving"
        class="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all duration-200 shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 flex items-center gap-2 disabled:opacity-50"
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
        <svg
          v-else
          class="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
        </svg>
        Save {{ form.defaultGlassStyle }} Settings
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed, watch, onMounted } from 'vue'
import {
  applyThemeRuntime,
  loadThemeRuntimeFromStorage,
  type ThemeRuntimeSettings,
} from '@/services/themeRuntime'

type ThemeForm = ThemeRuntimeSettings & {
  glassNoiseTexture: string
}

type ThemeMode = ThemeRuntimeSettings['defaultTheme']
type GlassStyle = ThemeRuntimeSettings['defaultGlassStyle']

const modes: Array<{
  value: ThemeMode
  label: string
  previewBg: string
  iconClass: string
  iconPath: string
}> = [
  {
    value: 'dark',
    label: 'Dark Mode',
    previewBg: 'bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900',
    iconClass: 'text-blue-300',
    iconPath:
      'M21.752 15.002A9.718 9.718 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z',
  },
  {
    value: 'light',
    label: 'Light Mode',
    previewBg: 'bg-gradient-to-br from-gray-100 via-blue-50 to-gray-200',
    iconClass: 'text-amber-500',
    iconPath:
      'M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z',
  },
]

const glassStyles: Array<{
  value: GlassStyle
  label: string
  description: string
  activeClass: string
}> = [
  {
    value: 'liquid',
    label: 'Liquid',
    description: 'Distortion + glossy shine',
    activeClass: 'border-cyan-400 bg-cyan-500/15 shadow-lg shadow-cyan-500/20',
  },
  {
    value: 'card',
    label: 'Card',
    description: 'Layered gradient panel look',
    activeClass: 'border-violet-400 bg-violet-500/15 shadow-lg shadow-violet-500/20',
  },
  {
    value: 'crystal',
    label: 'Crystal',
    description: 'Minimal blur, ultra-transparent',
    activeClass: 'border-emerald-400 bg-emerald-500/15 shadow-lg shadow-emerald-500/20',
  },
  {
    value: 'frosted',
    label: 'Frosted',
    description: 'Heavy blur, matte opaque panel',
    activeClass: 'border-sky-400 bg-sky-500/15 shadow-lg shadow-sky-500/20',
  },
  {
    value: 'glass3d',
    label: '3D Glass',
    description: 'Depth + texture + richer highlights',
    activeClass: 'border-cyan-300 bg-cyan-500/15 shadow-lg shadow-cyan-500/20',
  },
]

const glassControls = [
  {
    field: 'glassBlur',
    label: 'Blur',
    min: 0,
    max: 60,
    step: 1,
    unit: 'px',
    help: 'More blur = stronger frosted look',
  },
  {
    field: 'glassBrightness',
    label: 'Brightness',
    min: 0.5,
    max: 1.4,
    step: 0.01,
    unit: '',
    help: 'Lower is moodier, higher is brighter glass',
  },
  {
    field: 'glassBgOpacity',
    label: 'Glass Opacity',
    min: 0,
    max: 0.8,
    step: 0.01,
    unit: '',
    help: 'Higher value makes glass less transparent',
  },
  {
    field: 'glassBorderOpacity',
    label: 'Outline Opacity',
    min: 0,
    max: 0.8,
    step: 0.01,
    unit: '',
    help: 'Controls edge visibility and glass outline',
  },
  {
    field: 'glassShadowOpacity',
    label: 'Shadow Opacity',
    min: 0,
    max: 0.8,
    step: 0.01,
    unit: '',
    help: 'Controls depth under cards',
  },
  {
    field: 'glassSaturation',
    label: 'Saturation',
    min: 0.5,
    max: 3.5,
    step: 0.1,
    unit: 'x',
    help: 'Boosts colors behind the glass',
  },
]

const defaults: ThemeForm = {
  defaultTheme: 'dark',
  defaultGlassStyle: 'liquid',
  glassTintColor: '#ffffff',
  glassBlur: 20,
  glassBrightness: 1.0,
  glassBgOpacity: 0.15,
  glassBorderOpacity: 0.2,
  glassShadowOpacity: 0.3,
  glassSaturation: 1.2,
  glassNoiseTexture: 'egg-shell',
  fontColorDark: '#bfdbfe',
  fontColorLight: '#334155',
}

const form = reactive<ThemeForm>({ ...defaults })
const savedForm = reactive<ThemeForm>({ ...defaults })
const saving = ref(false)
const successMessage = ref('')

function toRuntimeSettings(value: ThemeForm): ThemeRuntimeSettings {
  return {
    defaultTheme: value.defaultTheme,
    defaultGlassStyle: value.defaultGlassStyle,
    glassTintColor: value.glassTintColor,
    glassBlur: value.glassBlur,
    glassBrightness: value.glassBrightness,
    glassBgOpacity: value.glassBgOpacity,
    glassBorderOpacity: value.glassBorderOpacity,
    glassShadowOpacity: value.glassShadowOpacity,
    glassSaturation: value.glassSaturation,
    fontColorDark: value.fontColorDark,
    fontColorLight: value.fontColorLight,
  }
}

const isDirty = computed(() => JSON.stringify(form) !== JSON.stringify(savedForm))
const styleIsCustomised = computed(() => {
  return (
    form.glassTintColor !== defaults.glassTintColor ||
    form.glassBlur !== defaults.glassBlur ||
    form.glassBrightness !== defaults.glassBrightness ||
    form.glassBgOpacity !== defaults.glassBgOpacity ||
    form.glassBorderOpacity !== defaults.glassBorderOpacity ||
    form.glassShadowOpacity !== defaults.glassShadowOpacity ||
    form.glassSaturation !== defaults.glassSaturation
  )
})

const tintRGB = computed(() => {
  const hex = (form.glassTintColor || '#ffffff').replace('#', '')
  return {
    r: parseInt(hex.slice(0, 2), 16) || 255,
    g: parseInt(hex.slice(2, 4), 16) || 255,
    b: parseInt(hex.slice(4, 6), 16) || 255,
  }
})

function revert() {
  Object.assign(form, { ...savedForm })
}
function resetStyleToDefaults() {
  form.glassTintColor = defaults.glassTintColor
  form.glassBlur = defaults.glassBlur
  form.glassBrightness = defaults.glassBrightness
  form.glassBgOpacity = defaults.glassBgOpacity
  form.glassBorderOpacity = defaults.glassBorderOpacity
  form.glassShadowOpacity = defaults.glassShadowOpacity
  form.glassSaturation = defaults.glassSaturation
}

async function save() {
  saving.value = true
  try {
    /* TODO: API PUT /api/admin/settings/theme */
    applyThemeRuntime(toRuntimeSettings(form), true)
    Object.assign(savedForm, { ...form })
    successMessage.value = `${form.defaultGlassStyle} theme settings saved!`
    setTimeout(() => (successMessage.value = ''), 3000)
  } finally {
    saving.value = false
  }
}

watch(
  form,
  () => {
    applyThemeRuntime(toRuntimeSettings(form))
  },
  { deep: true },
)

onMounted(() => {
  const stored = loadThemeRuntimeFromStorage()
  if (stored) {
    Object.assign(form, stored)
    Object.assign(savedForm, stored)
  }

  applyThemeRuntime(toRuntimeSettings(form))
})
</script>
