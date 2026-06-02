<template>
  <div
    class="glass-card rounded-2xl overflow-hidden border transition-all"
    :class="location.is_default ? 'border-violet-500/30' : 'border-white/10'"
  >
    <!-- Header -->
    <div class="px-5 py-4 flex items-start justify-between gap-3 border-b border-white/10">
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="font-semibold text-sm truncate">{{ location.name }}</h3>
          <!-- Default badge — shown when Super Admin seeded this location -->
          <span
            v-if="location.is_default"
            class="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-400 border border-violet-500/30 shrink-0"
          >
            Default
          </span>
          <!-- Active / Inactive badge -->
          <span
            class="text-[10px] px-2 py-0.5 rounded-full shrink-0"
            :class="
              location.is_active
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                : 'bg-white/5 text-white/40 border border-white/10'
            "
          >
            {{ location.is_active ? 'Active' : 'Inactive' }}
          </span>
        </div>
        <p v-if="location.address" class="text-xs opacity-40 mt-0.5 truncate">
          {{ location.address }}
        </p>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-1 shrink-0">
        <button
          @click="$emit('edit', location)"
          class="p-1.5 rounded-lg hover:bg-white/10 transition opacity-50 hover:opacity-100"
          title="Edit location"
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
              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z"
            />
          </svg>
        </button>

        <!--
          Delete is disabled for default locations.
          Tooltip explains why so the admin understands the SaaS rule.
        -->
        <button
          @click="handleDelete"
          :disabled="location.is_default"
          class="p-1.5 rounded-lg transition"
          :class="
            location.is_default
              ? 'opacity-20 cursor-not-allowed'
              : 'hover:bg-red-500/10 hover:text-red-400 opacity-50 hover:opacity-100'
          "
          :title="
            location.is_default
              ? 'Default location cannot be deleted — update coordinates instead'
              : 'Delete location'
          "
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

    <!-- Stats Row -->
    <div class="px-5 py-3 grid grid-cols-3 gap-3 text-center border-b border-white/[0.06]">
      <div>
        <p class="text-xs opacity-40 mb-0.5">Radius</p>
        <p class="text-sm font-semibold">{{ location.radius }}m</p>
      </div>
      <div>
        <p class="text-xs opacity-40 mb-0.5">Methods</p>
        <p class="text-sm font-semibold">{{ enabledMethodCount }}</p>
      </div>
      <div>
        <p class="text-xs opacity-40 mb-0.5">Auto Check-in</p>
        <p
          class="text-sm font-semibold"
          :class="location.auto_checkin_enabled ? 'text-emerald-400' : 'text-white/30'"
        >
          {{ location.auto_checkin_enabled ? 'On' : 'Off' }}
        </p>
      </div>
    </div>

    <!-- Methods chips -->
    <div class="px-5 py-3 flex flex-wrap gap-1.5">
      <span
        v-for="method in enabledMethods"
        :key="method.method"
        class="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 font-mono"
      >
        {{ method.method }}
      </span>
      <span v-if="!enabledMethods.length" class="text-[10px] opacity-30">No methods enabled</span>
    </div>

    <!-- Default location hint -->
    <div
      v-if="location.is_default"
      class="px-5 py-2.5 bg-violet-500/5 border-t border-violet-500/15 flex items-center gap-2"
    >
      <svg
        class="w-3.5 h-3.5 text-violet-400 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="2"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
        />
      </svg>
      <p class="text-[10px] text-violet-300 opacity-70">
        This is your default office location. You can edit coordinates but cannot delete it.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface AttendanceMethod {
  method: string
  is_enabled: boolean
}

interface Location {
  id: number
  name: string
  address?: string
  radius: number
  is_active: boolean
  is_default: boolean
  auto_checkin_enabled: boolean
  enabled_methods?: AttendanceMethod[]
}

const props = defineProps<{
  location: Location
}>()

const emit = defineEmits<{
  edit: [location: Location]
  delete: [location: Location]
}>()

const enabledMethods = computed(
  () => props.location.enabled_methods?.filter((m) => m.is_enabled) ?? [],
)
const enabledMethodCount = computed(() => enabledMethods.value.length)

function handleDelete() {
  if (props.location.is_default) return
  emit('delete', props.location)
}
</script>
