<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center gap-3 mb-6">
      <div
        class="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center"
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
            d="M7.5 3.75H6A2.25 2.25 0 0 0 3.75 6v1.5M16.5 3.75H18A2.25 2.25 0 0 1 20.25 6v1.5m0 9V18A2.25 2.25 0 0 1 18 20.25h-1.5m-9 0H6A2.25 2.25 0 0 1 3.75 18v-1.5"
          />
        </svg>
      </div>
      <div>
        <h3 class="text-lg font-bold">Footer Settings</h3>
        <p class="text-sm opacity-60">Customize footer appearance, links, and social media</p>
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
      <!-- Display Options -->
      <div>
        <h4 class="text-sm font-bold opacity-80 mb-3">Display Options</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          <label
            v-for="opt in displayOptions"
            :key="opt.key"
            class="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition cursor-pointer"
          >
            <input
              type="checkbox"
              v-model="(form as any)[opt.key]"
              class="w-4 h-4 rounded border-white/30 bg-white/10 text-blue-500 focus:ring-blue-500/30"
            />
            <span class="text-sm">{{ opt.label }}</span>
          </label>
        </div>
      </div>

      <!-- Copyright Text -->
      <div>
        <label class="block text-sm font-medium mb-2 opacity-80">Copyright Text</label>
        <input
          v-model="form.copyright_text"
          type="text"
          placeholder="&copy; 2026 MyApp. All rights reserved."
          class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none focus:border-emerald-400/50 transition"
        />
      </div>

      <!-- Custom Navigation Links -->
      <div>
        <h4 class="text-sm font-bold opacity-80 mb-3">Custom Navigation Links</h4>
        <div class="space-y-2 mb-3">
          <div
            v-for="(link, idx) in form.custom_links"
            :key="idx"
            class="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10"
          >
            <span class="text-sm flex-1"
              >{{ link.label }} → <span class="opacity-50">{{ link.url }}</span></span
            >
            <button
              type="button"
              @click="form.custom_links.splice(idx, 1)"
              class="p-1 rounded hover:bg-red-500/20 text-red-400 transition"
            >
              <svg
                class="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <div class="flex gap-2">
          <input
            v-model="newLink.label"
            type="text"
            placeholder="Label"
            class="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
          />
          <input
            v-model="newLink.url"
            type="text"
            placeholder="URL"
            class="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
          />
          <button
            type="button"
            @click="addLink"
            :disabled="!newLink.label || !newLink.url"
            class="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 transition disabled:opacity-50"
          >
            Add Link
          </button>
        </div>
      </div>

      <!-- Social Media Links -->
      <div>
        <h4 class="text-sm font-bold opacity-80 mb-3">Social Media Links</h4>
        <div class="flex flex-wrap gap-2 mb-3">
          <span
            v-for="(social, idx) in form.social_links"
            :key="idx"
            class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-sm"
          >
            {{ social.platform }}
            <button
              type="button"
              @click="form.social_links.splice(idx, 1)"
              class="text-red-400 hover:text-red-300"
            >
              <svg
                class="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </span>
        </div>
        <div class="flex gap-2">
          <select
            v-model="newSocial.platform"
            class="px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none appearance-none"
          >
            <option value="">Platform...</option>
            <option v-for="p in socialPlatforms" :key="p" :value="p">{{ p }}</option>
          </select>
          <input
            v-model="newSocial.url"
            type="text"
            placeholder="Profile URL"
            class="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
          />
          <button
            type="button"
            @click="addSocial"
            :disabled="!newSocial.platform || !newSocial.url"
            class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition disabled:opacity-50"
          >
            Add Social
          </button>
        </div>
      </div>

      <!-- Live Preview -->
      <div>
        <h4 class="text-sm font-bold opacity-80 mb-3">Footer Preview</h4>
        <div
          :class="
            form.footer_glass
              ? 'bg-white/10 backdrop-blur-xl border border-white/20'
              : 'bg-slate-900/80 border border-white/10'
          "
          class="rounded-xl p-4 text-center text-xs space-y-2"
          :style="form.footer_sticky ? 'position:sticky;bottom:0' : ''"
        >
          <div v-if="form.show_copyright" class="opacity-60">
            {{ form.copyright_text || '&copy; 2026 MyApp' }}
          </div>
          <div class="flex justify-center gap-4 flex-wrap">
            <span
              v-for="link in form.custom_links"
              :key="link.label"
              class="text-blue-400 hover:underline cursor-pointer"
              >{{ link.label }}</span
            >
            <span v-if="form.show_terms" class="text-blue-400 hover:underline cursor-pointer"
              >Terms</span
            >
            <span v-if="form.show_privacy" class="text-blue-400 hover:underline cursor-pointer"
              >Privacy</span
            >
            <span v-if="form.show_docs" class="text-blue-400 hover:underline cursor-pointer"
              >Docs</span
            >
          </div>
          <div v-if="form.social_links.length" class="flex justify-center gap-3">
            <span v-for="s in form.social_links" :key="s.platform" class="opacity-50 text-[10px]">{{
              s.platform
            }}</span>
          </div>
        </div>
      </div>

      <!-- Save Bar -->
      <div class="flex items-center justify-between pt-4 border-t border-white/10">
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
        <div v-else></div>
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
          Save Footer
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'

const displayOptions = [
  { key: 'footer_sticky', label: 'Sticky Footer' },
  { key: 'footer_glass', label: 'Glass Effect' },
  { key: 'show_copyright', label: 'Show Copyright' },
  { key: 'show_terms', label: 'Show Terms' },
  { key: 'show_privacy', label: 'Show Privacy' },
  { key: 'show_docs', label: 'Show Docs' },
]

const socialPlatforms = [
  'Twitter',
  'Facebook',
  'Instagram',
  'LinkedIn',
  'GitHub',
  'YouTube',
  'Discord',
  'Telegram',
  'Reddit',
  'TikTok',
]

const defaults = {
  footer_sticky: false,
  footer_glass: true,
  show_copyright: true,
  show_terms: true,
  show_privacy: true,
  show_docs: true,
  copyright_text: '',
  custom_links: [] as { label: string; url: string }[],
  social_links: [] as { platform: string; url: string }[],
}

const form = reactive(JSON.parse(JSON.stringify(defaults)))
const savedForm = reactive(JSON.parse(JSON.stringify(defaults)))
const newLink = reactive({ label: '', url: '' })
const newSocial = reactive({ platform: '', url: '' })
const saving = ref(false)
const successMessage = ref('')

const isDirty = computed(() => JSON.stringify(form) !== JSON.stringify(savedForm))

function revert() {
  Object.assign(form, JSON.parse(JSON.stringify(savedForm)))
}

function addLink() {
  if (!newLink.label || !newLink.url) return
  form.custom_links.push({ label: newLink.label, url: newLink.url })
  newLink.label = ''
  newLink.url = ''
}

function addSocial() {
  if (!newSocial.platform || !newSocial.url) return
  form.social_links.push({ platform: newSocial.platform, url: newSocial.url })
  newSocial.platform = ''
  newSocial.url = ''
}

async function save() {
  saving.value = true
  try {
    /* TODO: API PUT /api/admin/settings/footer */
    Object.assign(savedForm, JSON.parse(JSON.stringify(form)))
    successMessage.value = 'Footer settings saved!'
    setTimeout(() => (successMessage.value = ''), 3000)
  } finally {
    saving.value = false
  }
}
</script>
