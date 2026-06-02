<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center gap-3">
        <div
          class="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center"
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
              d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
            />
          </svg>
        </div>
        <div>
          <h3 class="text-lg font-bold">Landing Page Editor</h3>
          <p class="text-sm opacity-60">Manage content sections for your landing page</p>
        </div>
      </div>
      <button
        @click="addSection"
        class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 text-white text-sm font-medium shadow-lg hover:shadow-blue-600/30 transition-all flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Add Section
      </button>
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
      v-if="errorMessage"
      class="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-sm flex items-center gap-2"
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
          d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
        />
      </svg>
      {{ errorMessage }}
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center py-12">
      <svg class="animate-spin w-8 h-8 opacity-60" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
    </div>

    <!-- Section List -->
    <div v-else-if="sections.length" class="space-y-3 mb-6">
      <div
        v-for="(section, idx) in sections"
        :key="section.id"
        class="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
      >
        <!-- Reorder -->
        <div class="flex flex-col gap-1">
          <button
            type="button"
            @click="moveUp(idx)"
            :disabled="idx === 0"
            class="p-1 rounded hover:bg-white/20 transition disabled:opacity-20"
          >
            <svg
              class="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
            </svg>
          </button>
          <button
            type="button"
            @click="moveDown(idx)"
            :disabled="idx === sections.length - 1"
            class="p-1 rounded hover:bg-white/20 transition disabled:opacity-20"
          >
            <svg
              class="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </button>
        </div>
        <!-- Info -->
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1">
            <span class="text-xs px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 font-mono">{{
              section.section_key
            }}</span>
            <span
              v-if="!section.is_visible"
              class="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300"
              >Hidden</span
            >
          </div>
          <p class="text-sm font-medium truncate">{{ section.title || 'Untitled Section' }}</p>
        </div>
        <!-- Thumbnail -->
        <img
          v-if="section.image"
          :src="getImageUrl(section.image)"
          class="w-10 h-10 rounded-lg object-cover border border-white/10"
        />
        <span
          v-if="section.video_url"
          class="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300"
          >Video</span
        >
        <!-- Actions -->
        <div class="flex items-center gap-1">
          <button
            type="button"
            @click="toggleVisibility(section)"
            :class="section.is_visible ? 'text-emerald-400' : 'text-gray-500'"
            class="p-1.5 rounded-lg hover:bg-white/10 transition"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                v-if="section.is_visible"
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
              />
              <path
                v-if="section.is_visible"
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
              <path
                v-if="!section.is_visible"
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
              />
            </svg>
          </button>
          <button
            type="button"
            @click="editSection(section)"
            class="p-1.5 rounded-lg hover:bg-blue-500/20 text-blue-400 transition"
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
                d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125"
              />
            </svg>
          </button>
          <button
            type="button"
            @click="removeSection(idx)"
            class="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400 transition"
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
                d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="!loading" class="flex flex-col items-center justify-center py-16 opacity-40">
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
          d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
        />
      </svg>
      <p class="text-sm mb-2">No sections yet</p>
      <button type="button" @click="addSection" class="text-sm text-blue-400 hover:underline">
        Add your first section
      </button>
    </div>

    <!-- Section Editor Modal -->
    <Teleport to="body">
      <div v-if="editing" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="editing = null"></div>
        <div
          class="glass-card rounded-2xl p-6 w-full max-w-2xl relative z-10 max-h-[90vh] overflow-y-auto"
        >
          <h3 class="text-lg font-bold mb-4">Edit Section</h3>
          <form @submit.prevent="saveSection" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">Section Key</label>
                <input
                  v-model="editing.section_key"
                  type="text"
                  class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none font-mono"
                />
              </div>
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">Sort Order</label>
                <input
                  v-model.number="editing.sort_order"
                  type="number"
                  class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
                />
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Title</label>
              <input
                v-model="editing.title"
                type="text"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Subtitle</label>
              <input
                v-model="editing.subtitle"
                type="text"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Body (HTML)</label>
              <textarea
                v-model="editing.body"
                rows="5"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none font-mono"
              ></textarea>
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Image</label>
              <input
                type="file"
                accept="image/*"
                @change="onImageChange"
                class="text-sm file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-blue-600 file:text-white file:font-medium file:cursor-pointer"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Video URL</label>
              <input
                v-model="editing.video_url"
                type="text"
                placeholder="https://youtube.com/..."
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">Button Text</label>
                <input
                  v-model="editing.button_text"
                  type="text"
                  class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
                />
              </div>
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">Button URL</label>
                <input
                  v-model="editing.button_url"
                  type="text"
                  class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
                />
              </div>
            </div>
            <label class="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                v-model="editing.is_visible"
                class="w-4 h-4 rounded border-white/30 bg-white/10 text-blue-500"
              />
              <span class="text-sm">Visible</span>
            </label>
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
                :disabled="saving"
                class="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-500 transition shadow-lg disabled:opacity-50 flex items-center gap-2"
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
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { settingsApi } from '@/api/settings.api'

interface Section {
  id: number
  section_key: string
  sort_order: number
  title: string | null
  subtitle: string | null
  body: string | null
  image: string | null
  video_url: string | null
  button_text: string | null
  button_url: string | null
  is_visible: boolean
}

const sections = ref<Section[]>([])
const editing = ref<(Section & { image_file?: File | null }) | null>(null)
const successMessage = ref('')
const errorMessage = ref('')
const loading = ref(false)
const saving = ref(false)

async function fetchSections() {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await settingsApi.getLandingSections()
    sections.value = res.data
  } catch (e: any) {
    errorMessage.value = e.response?.data?.message || 'Failed to load sections'
    console.error('Failed to fetch sections:', e)
  } finally {
    loading.value = false
  }
}

function addSection() {
  editing.value = {
    id: 0, // 0 indicates new section
    section_key: '',
    sort_order: sections.value.length + 1,
    title: '',
    subtitle: '',
    body: '',
    image: null,
    video_url: '',
    button_text: '',
    button_url: '',
    is_visible: true,
    image_file: null,
  }
}

function editSection(s: Section) {
  editing.value = { ...s, image_file: null }
}

async function moveUp(idx: number) {
  if (idx === 0) return
  const section = sections.value[idx]
  try {
    await settingsApi.moveLandingSectionUp(section.id)
    await fetchSections()
  } catch (e: any) {
    errorMessage.value = e.response?.data?.message || 'Failed to move section'
  }
}

async function moveDown(idx: number) {
  if (idx === sections.value.length - 1) return
  const section = sections.value[idx]
  try {
    await settingsApi.moveLandingSectionDown(section.id)
    await fetchSections()
  } catch (e: any) {
    errorMessage.value = e.response?.data?.message || 'Failed to move section'
  }
}

async function toggleVisibility(section: Section) {
  try {
    const res = await settingsApi.toggleLandingSectionVisibility(section.id)
    section.is_visible = res.data.is_visible
  } catch (e: any) {
    errorMessage.value = e.response?.data?.message || 'Failed to toggle visibility'
  }
}

async function removeSection(idx: number) {
  const section = sections.value[idx]
  try {
    await settingsApi.deleteLandingSection(section.id)
    sections.value.splice(idx, 1)
    successMessage.value = 'Section deleted!'
    setTimeout(() => (successMessage.value = ''), 3000)
  } catch (e: any) {
    errorMessage.value = e.response?.data?.message || 'Failed to delete section'
  }
}

function onImageChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file && editing.value) {
    editing.value.image_file = file
    // Show preview
    editing.value.image = URL.createObjectURL(file)
  }
}

async function saveSection() {
  if (!editing.value) return

  saving.value = true
  errorMessage.value = ''

  try {
    const formData = new FormData()
    formData.append('section_key', editing.value.section_key)
    formData.append('sort_order', String(editing.value.sort_order))
    formData.append('is_visible', editing.value.is_visible ? '1' : '0')

    if (editing.value.title) formData.append('title', editing.value.title)
    if (editing.value.subtitle) formData.append('subtitle', editing.value.subtitle)
    if (editing.value.body) formData.append('body', editing.value.body)
    if (editing.value.video_url) formData.append('video_url', editing.value.video_url)
    if (editing.value.button_text) formData.append('button_text', editing.value.button_text)
    if (editing.value.button_url) formData.append('button_url', editing.value.button_url)
    if (editing.value.image_file) formData.append('image_upload', editing.value.image_file)

    if (editing.value.id) {
      // Update existing section - need to use POST with _method override for file uploads
      formData.append('_method', 'PUT')
      await settingsApi.updateLandingSection(editing.value.id, formData)
    } else {
      // Create new section
      await settingsApi.createLandingSection(formData)
    }

    editing.value = null
    successMessage.value = 'Section saved!'
    setTimeout(() => (successMessage.value = ''), 3000)
    await fetchSections()
  } catch (e: any) {
    errorMessage.value = e.response?.data?.message || 'Failed to save section'
    console.error('Failed to save section:', e)
  } finally {
    saving.value = false
  }
}

// Get full image URL
function getImageUrl(path: string | null): string {
  if (!path) return ''
  if (path.startsWith('blob:') || path.startsWith('http')) return path
  // Assuming Laravel storage URL
  return `/storage/${path}`
}

onMounted(() => {
  fetchSections()
})
</script>
