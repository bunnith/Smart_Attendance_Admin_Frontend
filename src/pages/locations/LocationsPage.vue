<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl font-bold">Locations</h1>
        <p class="text-sm opacity-50 mt-1">Manage office locations and geofencing for attendance</p>
      </div>
      <button
        @click="openAddModal()"
        class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 text-white text-sm font-medium shadow-lg hover:shadow-emerald-600/30 transition-all flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Add Location
      </button>
    </div>

    <!-- Location Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="loc in locations"
        :key="loc.id"
        class="glass-card rounded-2xl p-5 hover:border hover:border-emerald-500/30 transition"
      >
        <div class="flex items-start justify-between mb-3">
          <div
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center"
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
                d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
              />
            </svg>
          </div>
          <div class="flex gap-1">
            <button
              @click="editLoc(loc)"
              class="p-1.5 rounded-lg bg-white/10 hover:bg-yellow-500/30 transition"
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
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                />
              </svg>
            </button>
            <button
              @click="deleteLoc(loc.id)"
              class="p-1.5 rounded-lg bg-white/10 hover:bg-red-500/30 transition"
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
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
          </div>
        </div>
        <h3 class="font-semibold text-lg">{{ loc.name }}</h3>
        <p class="text-sm opacity-50 mt-1">{{ loc.address }}</p>
        <div class="flex items-center gap-4 mt-3 text-xs opacity-40">
          <span>Lat: {{ loc.latitude }}</span>
          <span>Lng: {{ loc.longitude }}</span>
          <span>Radius: {{ loc.radius }}m</span>
          <span
            :class="loc.is_active ? 'text-green-400' : 'text-red-400'"
            class="opacity-100 font-medium"
            >{{ loc.is_active ? 'Active' : 'Inactive' }}</span
          >
        </div>
      </div>
    </div>
    <p v-if="!locations.length" class="text-center text-sm opacity-40 py-8">
      No locations added yet.
    </p>

    <!-- Modal -->
    <Teleport to="body">
      <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="showModal = false"></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-md relative z-10">
          <h3 class="text-lg font-bold mb-4">
            {{ editingLoc ? 'Edit Location' : 'Add Location' }}
          </h3>
          <form @submit.prevent="saveLoc" class="space-y-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Name</label
              ><input
                v-model="form.name"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Address</label
              ><input
                v-model="form.address"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">Latitude</label
                ><input
                  v-model.number="form.latitude"
                  type="number"
                  step="any"
                  required
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
                />
              </div>
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">Longitude</label
                ><input
                  v-model.number="form.longitude"
                  type="number"
                  step="any"
                  required
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
                />
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Radius (meters)</label
              ><input
                v-model.number="form.radius"
                type="number"
                min="10"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                @click="showModal = false"
                class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-500 transition shadow-lg"
              >
                {{ editingLoc ? 'Update' : 'Create' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { locationAPI, type OfficeLocation } from '@/api/admin/locations.api'

const locations = ref<OfficeLocation[]>([])
const showModal = ref(false)
const editingLoc = ref<OfficeLocation | null>(null)
const form = reactive({ name: '', address: '', latitude: 0, longitude: 0, radius: 100 })

function openAddModal() {
  editingLoc.value = null
  resetForm()
  showModal.value = true
}

function resetForm() {
  Object.assign(form, { name: '', address: '', latitude: 0, longitude: 0, radius: 100 })
}

function editLoc(l: OfficeLocation) {
  editingLoc.value = l
  Object.assign(form, {
    name: l.name,
    address: l.address,
    latitude: l.latitude,
    longitude: l.longitude,
    radius: l.radius,
  })
  showModal.value = true
}

async function saveLoc() {
  try {
    if (editingLoc.value) {
      await locationAPI.update(editingLoc.value.id, form)
    } else {
      await locationAPI.create(form)
    }
    showModal.value = false
    await loadLocations()
  } catch {
    /* handled */
  }
}

async function deleteLoc(id: number) {
  if (!confirm('Delete this location?')) return
  try {
    await locationAPI.delete(id)
    await loadLocations()
  } catch {
    /* handled */
  }
}

async function loadLocations() {
  try {
    const res = await locationAPI.getAll()
    locations.value = res.data.data || []
  } catch {
    /* handled */
  }
}

onMounted(loadLocations)
</script>
