<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center gap-3">
        <div
          class="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center"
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
              d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42"
            />
          </svg>
        </div>
        <div>
          <h3 class="text-lg font-bold">Theme Designer</h3>
          <p class="text-sm opacity-60">Create, edit, and manage saved themes</p>
        </div>
      </div>
      <button
        @click="createTheme"
        class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white text-sm font-medium shadow-lg hover:shadow-purple-600/30 transition-all flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        New Theme
      </button>
    </div>

    <!-- Theme Grid -->
    <div v-if="themes.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="theme in themes"
        :key="theme.id"
        class="rounded-xl border-2 overflow-hidden transition-all duration-200"
        :class="
          theme.active
            ? 'border-purple-500 shadow-lg shadow-purple-500/20'
            : 'border-white/10 hover:border-white/20'
        "
      >
        <!-- Preview -->
        <div
          class="h-24 relative"
          :style="{
            background: `linear-gradient(135deg, ${theme.gradientFrom}, ${theme.gradientVia || theme.gradientFrom}, ${theme.gradientTo})`,
          }"
        >
          <div class="absolute inset-0 flex items-center justify-center">
            <div
              class="w-16 h-10 rounded-lg backdrop-blur-md bg-white/10 border border-white/20"
            ></div>
          </div>
          <span
            v-if="theme.active"
            class="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-bold"
            >Active</span
          >
        </div>
        <!-- Info -->
        <div class="p-3 bg-white/5">
          <div class="flex items-center justify-between mb-2">
            <h5 class="text-sm font-bold truncate">{{ theme.name }}</h5>
            <div class="flex gap-1">
              <div
                v-for="c in [theme.primary, theme.secondary, theme.accent]"
                :key="c"
                :style="{ backgroundColor: c }"
                class="w-3 h-3 rounded-full border border-white/20"
              ></div>
            </div>
          </div>
          <div class="flex items-center gap-1.5">
            <button
              v-if="!theme.active"
              @click="activateTheme(theme)"
              class="px-2.5 py-1 rounded-lg bg-purple-600/20 text-purple-300 text-xs font-medium hover:bg-purple-600/30 transition"
            >
              Activate
            </button>
            <button
              @click="editTheme(theme)"
              class="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-medium hover:bg-white/20 transition"
            >
              Edit
            </button>
            <button
              @click="duplicateTheme(theme)"
              class="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-medium hover:bg-white/20 transition"
            >
              Duplicate
            </button>
            <button
              v-if="!theme.active"
              @click="deleteTheme(theme)"
              class="px-2.5 py-1 rounded-lg hover:bg-red-500/20 text-red-400 text-xs font-medium transition"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="flex flex-col items-center justify-center py-16 opacity-40">
      <svg
        class="w-12 h-12 mb-3"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42"
        />
      </svg>
      <p class="text-sm">No custom themes yet</p>
    </div>

    <!-- Edit Modal -->
    <Teleport to="body">
      <div v-if="editing" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="editing = null"></div>
        <div
          class="glass-card rounded-2xl p-6 w-full max-w-2xl relative z-10 max-h-[90vh] overflow-y-auto"
        >
          <h3 class="text-lg font-bold mb-4">{{ editing.id ? 'Edit' : 'New' }} Theme</h3>
          <form @submit.prevent="saveTheme" class="space-y-4">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Theme Name</label>
              <input
                v-model="editing.name"
                type="text"
                required
                class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>

            <!-- Tabs -->
            <div class="flex gap-2 border-b border-white/10 pb-2">
              <button
                v-for="et in editorTabs"
                :key="et"
                type="button"
                @click="editorTab = et"
                :class="
                  editorTab === et ? 'bg-purple-600 text-white' : 'bg-white/10 hover:bg-white/20'
                "
                class="px-3 py-1.5 rounded-lg text-xs font-medium transition capitalize"
              >
                {{ et }}
              </button>
            </div>

            <!-- Colors Tab -->
            <div v-show="editorTab === 'colors'" class="grid grid-cols-2 gap-4">
              <div v-for="cf in colorFields" :key="cf.key">
                <label class="block text-xs font-medium mb-1 opacity-60">{{ cf.label }}</label>
                <div class="flex items-center gap-2">
                  <input
                    type="color"
                    :value="(editing as any)[cf.key]"
                    @input="
                      (e: Event) =>
                        ((editing as any)[cf.key] = (e.target as HTMLInputElement).value)
                    "
                    class="w-8 h-8 rounded cursor-pointer border border-white/20 bg-transparent"
                  />
                  <input
                    type="text"
                    :value="(editing as any)[cf.key]"
                    @input="
                      (e: Event) =>
                        ((editing as any)[cf.key] = (e.target as HTMLInputElement).value)
                    "
                    class="flex-1 px-2 py-1 rounded-lg bg-white/10 border border-white/20 text-xs font-mono text-inherit outline-none"
                  />
                </div>
              </div>
            </div>

            <!-- Background Tab -->
            <div v-show="editorTab === 'background'" class="space-y-4">
              <div class="grid grid-cols-3 gap-3">
                <div>
                  <label class="block text-xs mb-1 opacity-60">Gradient From</label>
                  <input
                    type="color"
                    v-model="editing.gradientFrom"
                    class="w-full h-8 rounded cursor-pointer border border-white/20 bg-transparent"
                  />
                </div>
                <div>
                  <label class="block text-xs mb-1 opacity-60">Via</label>
                  <input
                    type="color"
                    v-model="editing.gradientVia"
                    class="w-full h-8 rounded cursor-pointer border border-white/20 bg-transparent"
                  />
                </div>
                <div>
                  <label class="block text-xs mb-1 opacity-60">To</label>
                  <input
                    type="color"
                    v-model="editing.gradientTo"
                    class="w-full h-8 rounded cursor-pointer border border-white/20 bg-transparent"
                  />
                </div>
              </div>
              <div
                class="h-8 rounded-lg"
                :style="{
                  background: `linear-gradient(to right, ${editing.gradientFrom}, ${editing.gradientVia}, ${editing.gradientTo})`,
                }"
              ></div>
            </div>

            <!-- Glass Tab -->
            <div v-show="editorTab === 'glass'" class="space-y-3">
              <div v-for="gc of glassFields" :key="gc.key">
                <div class="flex justify-between text-xs mb-1">
                  <span class="opacity-60">{{ gc.label }}</span>
                  <span class="font-mono opacity-40">{{ (editing as any)[gc.key] }}</span>
                </div>
                <input
                  type="range"
                  v-model.number="(editing as any)[gc.key]"
                  :min="gc.min"
                  :max="gc.max"
                  :step="gc.step"
                  class="w-full accent-purple-500"
                />
              </div>
            </div>

            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                @click="editing = null"
                class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-6 py-2.5 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-500 transition shadow-lg"
              >
                Save Theme
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Theme {
  id: number
  name: string
  active: boolean
  primary: string
  secondary: string
  accent: string
  success: string
  warning: string
  danger: string
  gradientFrom: string
  gradientVia: string
  gradientTo: string
  blur: number
  brightness: number
  opacity: number
  saturation: number
}

const editorTabs = ['colors', 'background', 'glass']
const editorTab = ref('colors')

const colorFields = [
  { key: 'primary', label: 'Primary' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'accent', label: 'Accent' },
  { key: 'success', label: 'Success' },
  { key: 'warning', label: 'Warning' },
  { key: 'danger', label: 'Danger' },
]
const glassFields = [
  { key: 'blur', label: 'Blur', min: 0, max: 60, step: 1 },
  { key: 'brightness', label: 'Brightness', min: 0.5, max: 1.4, step: 0.01 },
  { key: 'opacity', label: 'Opacity', min: 0, max: 0.8, step: 0.01 },
  { key: 'saturation', label: 'Saturation', min: 0.5, max: 3.5, step: 0.1 },
]

const themes = ref<Theme[]>([])
const editing = ref<Theme | null>(null)

function newThemeDefaults(): Theme {
  return {
    id: Date.now(),
    name: '',
    active: false,
    primary: '#3b82f6',
    secondary: '#06b6d4',
    accent: '#8b5cf6',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    gradientFrom: '#0f172a',
    gradientVia: '#1e1b4b',
    gradientTo: '#0f172a',
    blur: 20,
    brightness: 1.0,
    opacity: 0.15,
    saturation: 1.2,
  }
}

function createTheme() {
  editing.value = newThemeDefaults()
  editorTab.value = 'colors'
}
function editTheme(t: Theme) {
  editing.value = { ...t }
  editorTab.value = 'colors'
}
function duplicateTheme(t: Theme) {
  editing.value = { ...t, id: Date.now(), name: t.name + ' Copy', active: false }
  editorTab.value = 'colors'
}
function activateTheme(t: Theme) {
  themes.value.forEach((th) => (th.active = th.id === t.id))
}
function deleteTheme(t: Theme) {
  themes.value = themes.value.filter((th) => th.id !== t.id)
}

function saveTheme() {
  if (!editing.value) return
  const idx = themes.value.findIndex((t) => t.id === editing.value!.id)
  if (idx >= 0) themes.value[idx] = { ...editing.value }
  else themes.value.push({ ...editing.value })
  editing.value = null
}
</script>
