<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-xl font-bold">Work Schedules</h1>
        <p class="text-sm opacity-50 mt-0.5">Manage schedule templates and assign to employees</p>
      </div>
      <div class="flex items-center gap-2">
        <!-- Tab switcher -->
        <div class="flex rounded-xl bg-white/8 border border-white/10 p-1 gap-1">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            @click="activeTab = tab.key"
            class="px-4 py-1.5 rounded-lg text-sm font-medium transition"
            :class="
              activeTab === tab.key ? 'bg-white/15 text-white' : 'text-white/40 hover:text-white/70'
            "
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- Actions (shown only on Templates tab) -->
        <template v-if="activeTab === 'templates'">
          <button
            @click="showAssignModal = true"
            class="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600/80 hover:bg-teal-500 text-white text-sm font-medium transition"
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
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            Assign Schedule
          </button>
          <button
            @click="openAddModal"
            class="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add Schedule
          </button>
        </template>
      </div>
    </div>

    <!-- TAB: Schedule Templates                   -->
    <div v-if="activeTab === 'templates'">
      <!-- Loading -->
      <div
        v-if="loading"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        <div
          v-for="i in 4"
          :key="i"
          class="glass-card rounded-2xl p-5 h-44 animate-pulse opacity-30"
        />
      </div>

      <!-- Empty -->
      <div v-else-if="!schedules.length" class="text-center py-16 opacity-40">
        <svg
          class="w-12 h-12 mx-auto mb-3 opacity-30"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
          />
        </svg>
        <p class="text-sm">No schedules yet. Create your first one.</p>
      </div>

      <!-- Grid of cards -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <ScheduleCard
          v-for="s in schedules"
          :key="s.id"
          :schedule="s"
          @edit="openEditModal(s)"
          @delete="confirmDelete(s)"
        />
      </div>
    </div>

    <!-- TAB: Work Day / Time Dashboard            -->
    <div v-else-if="activeTab === 'dashboard'">
      <WorkDayDashboard :departments="departments" :positions="positions" />
    </div>

    <!-- ── Modals ── -->
    <ScheduleModal v-model="showModal" :editing-schedule="editingSchedule" @saved="loadSchedules" />

    <AssignScheduleModal
      v-model="showAssignModal"
      :schedules="schedules"
      @assigned="loadSchedules"
    />

    <!-- Delete confirm dialog -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="deleteTarget" class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="deleteTarget = null" />
          <div class="glass-card rounded-2xl p-6 w-full max-w-sm relative z-10">
            <h3 class="font-bold mb-2">Delete Schedule?</h3>
            <p class="text-sm opacity-60 mb-5">
              Are you sure you want to delete <strong>{{ deleteTarget.name }}</strong
              >? This cannot be undone.
            </p>
            <div class="flex justify-end gap-3">
              <button
                @click="deleteTarget = null"
                class="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-sm hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                @click="doDelete"
                :disabled="deleting"
                class="px-4 py-2 rounded-xl bg-red-600 text-white text-sm hover:bg-red-500 transition disabled:opacity-50"
              >
                {{ deleting ? 'Deleting…' : 'Delete' }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { type Schedule } from '@/api/admin/schedules.api'
import { departmentAPI, type Department } from '@/api/admin/departments.api'
import { positionAPI, type Position } from '@/api/admin/positions.api'
import { useSchedules } from '@/composables/useSchedules'
import ScheduleCard from '@/components/schedules/ScheduleCard.vue'
import ScheduleModal from '@/components/schedules/ScheduleModal.vue'
import AssignScheduleModal from '@/components/schedules/AssignScheduleModal.vue'
import WorkDayDashboard from '@/components/schedules/WorkDayDashboard.vue'

// Props (departments + positions passed from parent page/router) ─
// defineProps<{
//   departments: { id: number; name: string }[]
//   positions: { id: number; name: string }[]
// }>()

const departments = ref<Department[]>([])
const positions = ref<Position[]>([])

// Tabs
const tabs = [
  { key: 'templates', label: 'Templates' },
  { key: 'dashboard', label: 'Work Day / Time Dashboard' },
]
const activeTab = ref<'templates' | 'dashboard'>('templates')

// Schedule list
const { schedules, loading, loadSchedules, deleteSchedule } = useSchedules()

// Add / Edit modal
const showModal = ref(false)
const editingSchedule = ref<Schedule | null>(null)

function openAddModal() {
  editingSchedule.value = null
  showModal.value = true
}
function openEditModal(s: Schedule) {
  editingSchedule.value = s
  showModal.value = true
}

// Assign modal
const showAssignModal = ref(false)

// Delete
const deleteTarget = ref<Schedule | null>(null)
const deleting = ref(false)

function confirmDelete(s: Schedule) {
  deleteTarget.value = s
}
async function doDelete() {
  if (!deleteTarget.value) return
  deleting.value = true
  try {
    await deleteSchedule(deleteTarget.value.id)
    deleteTarget.value = null
  } finally {
    deleting.value = false
  }
}

// Init
onMounted(async () => {
  await Promise.all([
    loadSchedules(),
    departmentAPI
      .getAll()
      .then((res) => {
        departments.value = res.data?.data ?? res.data ?? []
      })
      .catch(() => {}),
    positionAPI
      .getAll()
      .then((res) => {
        positions.value = res.data?.data ?? res.data ?? []
      })
      .catch(() => {}),
  ])
})
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition:
    opacity 0.2s,
    transform 0.2s;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(0.97);
}
</style>
