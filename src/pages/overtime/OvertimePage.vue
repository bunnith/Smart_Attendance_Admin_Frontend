<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl font-bold">Overtime Management</h1>
        <p class="text-sm opacity-50 mt-1">Assign, approve and track overtime</p>
      </div>
      <button
        @click="openAssignModal()"
        class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-yellow-600 text-white text-sm font-medium shadow-lg hover:shadow-amber-600/30 transition-all flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Assign Overtime
      </button>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card rounded-2xl p-5 text-center">
        <p class="text-xs opacity-50 mb-1">Total Hours</p>
        <p class="text-2xl font-bold text-cyan-400">{{ summary.total_hours ?? 0 }}h</p>
      </div>
      <div class="glass-card rounded-2xl p-5 text-center">
        <p class="text-xs opacity-50 mb-1">Total Cost</p>
        <p class="text-2xl font-bold text-green-400">${{ summary.total_cost ?? 0 }}</p>
      </div>
      <div class="glass-card rounded-2xl p-5 text-center">
        <p class="text-xs opacity-50 mb-1">Pending</p>
        <p class="text-2xl font-bold text-yellow-400">{{ pending.length }}</p>
      </div>
      <div class="glass-card rounded-2xl p-5 text-center">
        <p class="text-xs opacity-50 mb-1">Approved</p>
        <p class="text-2xl font-bold text-emerald-400">{{ approved.length }}</p>
      </div>
    </div>

    <!-- Tabs -->
    <div class="flex gap-2">
      <button
        v-for="t in ['Pending', 'Approved']"
        :key="t"
        @click="tab = t"
        :class="tab === t ? 'bg-white/20 border-indigo-500' : 'bg-white/5 border-transparent'"
        class="px-4 py-2 rounded-xl border text-sm font-medium transition"
      >
        {{ t }}
      </button>
    </div>

    <!-- Pending Table -->
    <div v-if="tab === 'Pending'" class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-4">Employee</th>
              <th class="text-left p-4">Date</th>
              <th class="text-left p-4">Start</th>
              <th class="text-left p-4">End</th>
              <th class="text-left p-4">Notes</th>
              <th class="text-left p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="rec in pending"
              :key="rec.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-4 font-medium">{{ rec.user?.name ?? `User #${rec.user_id}` }}</td>
              <td class="p-4">{{ formatDate(rec.date) }}</td>
              <td class="p-4">{{ formatTime(rec.start_time) }}</td>
              <td class="p-4">{{ formatTime(rec.end_time) }}</td>
              <td class="p-4 max-w-[150px] truncate">{{ rec.notes || '—' }}</td>
              <td class="p-4">
                <div class="flex gap-2">
                  <button
                    @click="approveOT(rec.id)"
                    class="px-3 py-1.5 rounded-lg bg-green-600 text-white text-xs hover:bg-green-500 transition"
                  >
                    Approve
                  </button>
                  <button
                    @click="openRejectModal(rec.id)"
                    class="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs hover:bg-red-500 transition"
                  >
                    Reject
                  </button>
                  <button
                    @click="deleteOT(rec.id)"
                    class="px-3 py-1.5 rounded-lg bg-white/10 text-xs hover:bg-red-500/30 transition"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!pending.length" class="text-center text-sm opacity-40 py-8">No pending overtime.</p>
    </div>

    <!-- Approved Table -->
    <div v-if="tab === 'Approved'" class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-4">Employee</th>
              <th class="text-left p-4">Date</th>
              <th class="text-left p-4">Start</th>
              <th class="text-left p-4">End</th>
              <th class="text-left p-4">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="rec in approved"
              :key="rec.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-4 font-medium">{{ rec.user?.name ?? `User #${rec.user_id}` }}</td>
              <td class="p-4">{{ formatDate(rec.date) }}</td>
              <td class="p-4">{{ formatTime(rec.start_time) }}</td>
              <td class="p-4">{{ formatTime(rec.end_time) }}</td>
              <td class="p-4 max-w-[150px] truncate">{{ rec.notes || '—' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!approved.length" class="text-center text-sm opacity-40 py-8">
        No approved overtime.
      </p>
    </div>

    <!-- Assign Overtime Modal -->
    <Teleport to="body">
      <div v-if="showAssignModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="showAssignModal = false"
        ></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-md relative z-10">
          <h3 class="text-lg font-bold mb-4">Assign Overtime</h3>
          <form @submit.prevent="submitAssign" class="space-y-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Employee ID</label>
              <input
                v-model.number="assignForm.user_id"
                type="number"
                min="1"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Date</label>
              <input
                v-model="assignForm.date"
                type="date"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">Start Time</label>
                <input
                  v-model="assignForm.start_time"
                  type="time"
                  required
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
                />
              </div>
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">End Time</label>
                <input
                  v-model="assignForm.end_time"
                  type="time"
                  required
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
                />
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Notes (optional)</label>
              <textarea
                v-model="assignForm.notes"
                rows="2"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm resize-none"
              ></textarea>
            </div>
            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                @click="showAssignModal = false"
                class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-6 py-2.5 rounded-xl bg-amber-600 text-white font-medium hover:bg-amber-500 transition shadow-lg"
              >
                Assign
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <!-- Reject Reason Modal -->
    <Teleport to="body">
      <div v-if="showRejectModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="showRejectModal = false"
        ></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-md relative z-10">
          <h3 class="text-lg font-bold mb-4">Reject Overtime</h3>
          <form @submit.prevent="submitReject" class="space-y-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Reason for rejection</label>
              <textarea
                v-model="rejectReason"
                rows="3"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm resize-none"
              ></textarea>
            </div>
            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                @click="showRejectModal = false"
                class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-6 py-2.5 rounded-xl bg-red-600 text-white font-medium hover:bg-red-500 transition shadow-lg"
              >
                Reject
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
import { overtimeAPI } from '@/api/admin/overtime.api'

const tab = ref('Pending')
const pending = ref<any[]>([])
const approved = ref<any[]>([])
const summary = ref<any>({})
const showAssignModal = ref(false)
const showRejectModal = ref(false)
const rejectingId = ref<number | null>(null)
const rejectReason = ref('')
const assignForm = reactive({
  user_id: null as number | null,
  date: '',
  start_time: '',
  end_time: '',
  notes: '',
})

function formatDate(dateString: string) {
  if (!dateString) return '—'
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return dateString
  }
}

function formatTime(timeString: string) {
  if (!timeString) return '—'
  // If it's a full datetime string, extract just the time part
  if (timeString.includes('T')) {
    try {
      const date = new Date(timeString)
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    } catch {
      return timeString
    }
  }
  // If it's already in HH:MM format, just return it
  return timeString
}

function openAssignModal() {
  Object.assign(assignForm, { user_id: null, date: '', start_time: '', end_time: '', notes: '' })
  showAssignModal.value = true
}

function openRejectModal(id: number) {
  rejectingId.value = id
  rejectReason.value = ''
  showRejectModal.value = true
}

async function submitAssign() {
  try {
    const payload: any = {
      user_id: assignForm.user_id,
      date: assignForm.date,
      start_time: assignForm.start_time,
      end_time: assignForm.end_time,
    }
    if (assignForm.notes) payload.notes = assignForm.notes
    await overtimeAPI.assign(payload)
    showAssignModal.value = false
    await loadAll()
  } catch {
    /* handled */
  }
}

async function approveOT(id: number) {
  try {
    await overtimeAPI.approve(id)
    await loadAll()
  } catch {
    /* handled */
  }
}

async function submitReject() {
  if (!rejectingId.value) return
  try {
    await overtimeAPI.reject(rejectingId.value, rejectReason.value)
    showRejectModal.value = false
    await loadAll()
  } catch {
    /* handled */
  }
}

async function deleteOT(id: number) {
  if (!confirm('Delete this overtime record?')) return
  try {
    await overtimeAPI.delete(id)
    await loadAll()
  } catch {
    /* handled */
  }
}

async function loadAll() {
  try {
    const [p, a, s] = await Promise.all([
      overtimeAPI.getPending(),
      overtimeAPI.getApproved(),
      overtimeAPI.getSummary(),
    ])
    pending.value = p.data.data || p.data || []
    approved.value = a.data.data || a.data || []
    summary.value = s.data.data || s.data || {}
  } catch {
    /* handled */
  }
}

onMounted(loadAll)
</script>
