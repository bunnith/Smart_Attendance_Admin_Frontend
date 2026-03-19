<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center gap-3 mb-6">
      <div
        class="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center"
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
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12"
          />
        </svg>
      </div>
      <div>
        <h3 class="text-lg font-bold">Font Settings</h3>
        <p class="text-sm opacity-60">Choose a Google Font for your application</p>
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

    <div class="space-y-6">
      <!-- Search -->
      <div class="relative">
        <label class="block text-sm font-medium mb-2 opacity-80">Search Google Fonts</label>
        <input
          v-model="search"
          type="text"
          placeholder="Type to search fonts…"
          @focus="dropOpen = true"
          class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none focus:border-pink-400/50 focus:ring-2 focus:ring-pink-400/20 transition"
        />
        <!-- Dropdown -->
        <div
          v-if="dropOpen && filteredFonts.length"
          class="absolute z-20 mt-1 w-full max-h-64 overflow-y-auto rounded-xl bg-slate-800/95 backdrop-blur-lg border border-white/20 shadow-2xl"
        >
          <button
            v-for="f in filteredFonts"
            :key="f.family"
            type="button"
            @click="selectFont(f)"
            class="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors flex items-center justify-between"
          >
            <span class="text-sm font-medium">{{ f.family }}</span>
            <span class="text-xs px-2 py-0.5 rounded-full bg-white/10 opacity-50">{{
              f.category
            }}</span>
          </button>
        </div>
      </div>

      <!-- Selected Font Preview -->
      <div v-if="selectedFont" class="p-5 rounded-xl bg-white/5 border border-white/10">
        <div class="flex items-center justify-between mb-3">
          <h4 class="text-sm font-bold opacity-80">Selected Font</h4>
          <span class="text-xs px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300">{{
            selectedFont.category
          }}</span>
        </div>
        <link :href="fontCdnUrl" rel="stylesheet" />
        <p class="text-2xl mb-1" :style="{ fontFamily: selectedFont.family }">
          {{ selectedFont.family }}
        </p>
        <p class="opacity-60 mb-3" :style="{ fontFamily: selectedFont.family }">
          The quick brown fox jumps over the lazy dog. 0123456789
        </p>
        <p class="text-xs opacity-40 font-mono break-all">{{ fontCdnUrl }}</p>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-3 pt-4 border-t border-white/10">
        <button
          @click="saveFont"
          :disabled="!selectedFont || saving"
          type="button"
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
          Save Font
        </button>
        <button
          @click="clearCache"
          :disabled="clearing"
          type="button"
          class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition-all flex items-center gap-2 disabled:opacity-50"
        >
          <svg v-if="clearing" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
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
          Clear Cache
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface FontItem {
  family: string
  category: string
}

const sampleFonts: FontItem[] = [
  { family: 'Inter', category: 'sans-serif' },
  { family: 'Roboto', category: 'sans-serif' },
  { family: 'Open Sans', category: 'sans-serif' },
  { family: 'Lato', category: 'sans-serif' },
  { family: 'Montserrat', category: 'sans-serif' },
  { family: 'Poppins', category: 'sans-serif' },
  { family: 'Raleway', category: 'sans-serif' },
  { family: 'Nunito', category: 'sans-serif' },
  { family: 'Work Sans', category: 'sans-serif' },
  { family: 'DM Sans', category: 'sans-serif' },
  { family: 'Playfair Display', category: 'serif' },
  { family: 'Merriweather', category: 'serif' },
  { family: 'Lora', category: 'serif' },
  { family: 'Source Serif Pro', category: 'serif' },
  { family: 'Fira Code', category: 'monospace' },
  { family: 'JetBrains Mono', category: 'monospace' },
  { family: 'Space Grotesk', category: 'sans-serif' },
  { family: 'Plus Jakarta Sans', category: 'sans-serif' },
]

const search = ref('')
const dropOpen = ref(false)
const selectedFont = ref<FontItem | null>(null)
const saving = ref(false)
const clearing = ref(false)
const successMessage = ref('')

const filteredFonts = computed(() => {
  const q = search.value.toLowerCase()
  return q ? sampleFonts.filter((f) => f.family.toLowerCase().includes(q)) : sampleFonts
})

const fontCdnUrl = computed(() => {
  if (!selectedFont.value) return ''
  return `https://fonts.googleapis.com/css2?family=${encodeURIComponent(selectedFont.value.family)}:wght@300;400;500;600;700&display=swap`
})

function selectFont(f: FontItem) {
  selectedFont.value = f
  search.value = f.family
  dropOpen.value = false
}

async function saveFont() {
  saving.value = true
  try {
    /* TODO: API PUT /api/admin/settings/font */
    successMessage.value = 'Font saved!'
    setTimeout(() => (successMessage.value = ''), 3000)
  } finally {
    saving.value = false
  }
}

async function clearCache() {
  clearing.value = true
  try {
    /* TODO: API POST /api/admin/settings/font/clear-cache */
    successMessage.value = 'Font cache cleared!'
    setTimeout(() => (successMessage.value = ''), 3000)
  } finally {
    clearing.value = false
  }
}
</script>
