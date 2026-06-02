<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold">Leave Management</h1>
      <p class="text-sm opacity-50 mt-1">Review and manage employee leave requests</p>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-3 gap-4">
      <div class="glass-card rounded-2xl p-5 text-center">
        <p class="text-xs opacity-50 mb-1">Pending</p>
        <p class="text-2xl font-bold text-yellow-400">{{ summary.pending }}</p>
      </div>
      <div class="glass-card rounded-2xl p-5 text-center">
        <p class="text-xs opacity-50 mb-1">Approved</p>
        <p class="text-2xl font-bold text-green-400">{{ summary.approved }}</p>
      </div>
      <div class="glass-card rounded-2xl p-5 text-center">
        <p class="text-xs opacity-50 mb-1">Rejected</p>
        <p class="text-2xl font-bold text-red-400">{{ summary.rejected }}</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="glass-card rounded-2xl p-5">
      <div class="flex flex-wrap gap-3">
        <input
          type="text"
          v-model="search"
          placeholder="Search by employee name..."
          class="flex-1 min-w-[200px] px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm placeholder-white/30"
        />
        <select
          v-model="statusFilter"
          class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
        >
          <option value="" class="bg-gray-900">All Status</option>
          <option value="pending" class="bg-gray-900">Pending</option>
          <option value="approved" class="bg-gray-900">Approved</option>
          <option value="rejected" class="bg-gray-900">Rejected</option>
        </select>
        <select
          v-model="typeFilter"
          class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
        >
          <option value="" class="bg-gray-900">All Types</option>
          <option value="annual" class="bg-gray-900">Annual</option>
          <option value="sick" class="bg-gray-900">Sick</option>
          <option value="emergency" class="bg-gray-900">Emergency</option>
          <option value="unpaid" class="bg-gray-900">Unpaid</option>
        </select>
      </div>
    </div>

    <!-- Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-4">Employee</th>
              <th class="text-left p-4">Department</th>
              <th class="text-left p-4">Type</th>
              <th class="text-left p-4">Start</th>
              <th class="text-left p-4">End</th>
              <th class="text-left p-4">Reason</th>
              <th class="text-left p-4">Status</th>
              <th class="text-left p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="leave in filtered"
              :key="leave.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-4">
                <p class="font-medium">{{ leave.user?.name || '—' }}</p>
                <p class="text-xs opacity-50">{{ leave.user?.email }}</p>
              </td>
              <td class="p-4 text-xs">{{ leave.user?.department?.name || '—' }}</td>
              <td class="p-4">
                <span
                  class="px-2 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 text-xs capitalize"
                  >{{ leave.type }}</span
                >
              </td>
              <td class="p-4">{{ formatDate(leave.start_date) }}</td>
              <td class="p-4">{{ formatDate(leave.end_date) }}</td>
              <td class="p-4 max-w-[200px] truncate">{{ leave.reason }}</td>
              <td class="p-4">
                <span
                  :class="statusBadge(leave.status)"
                  class="px-2.5 py-1 rounded-lg text-xs font-medium capitalize"
                  >{{ leave.status }}</span
                >
              </td>
              <td class="p-4">
                <div v-if="leave.status === 'pending'" class="flex gap-2">
                  <button
                    @click="approveLeave(leave.id)"
                    class="px-3 py-1.5 rounded-lg bg-green-600 text-white text-xs hover:bg-green-500 transition"
                  >
                    Approve
                  </button>
                  <button
                    @click="openRejectModal(leave.id)"
                    class="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs hover:bg-red-500 transition"
                  >
                    Reject
                  </button>
                </div>
                <span v-else class="text-xs opacity-40">{{
                  leave.approved_by ? `By: ${leave.approved_by.name}` : '—'
                }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!filtered.length" class="text-center text-sm opacity-40 py-8">
        No leave requests found.
      </p>
    </div>

    <!-- Reject Reason Modal -->
    <Teleport to="body">
      <div v-if="showRejectModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="showRejectModal = false"
        ></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-md relative z-10">
          <h3 class="text-lg font-bold mb-4">Reject Leave Request</h3>
          <form @submit.prevent="confirmReject" class="space-y-3">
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
import { ref, computed, onMounted } from 'vue'
import { leaveAPI, type LeaveRequest } from '@/api/admin/leave.api'

const leaves = ref<LeaveRequest[]>([])
const search = ref('')
const statusFilter = ref('')
const typeFilter = ref('')
const showRejectModal = ref(false)
const rejectingId = ref<number | null>(null)
const rejectReason = ref('')

const summary = computed(() => ({
  pending: leaves.value.filter((l) => l.status === 'pending').length,
  approved: leaves.value.filter((l) => l.status === 'approved').length,
  rejected: leaves.value.filter((l) => l.status === 'rejected').length,
}))

const filtered = computed(() =>
  leaves.value.filter((l) => {
    const matchSearch =
      !search.value || l.user?.name?.toLowerCase().includes(search.value.toLowerCase())
    const matchStatus = !statusFilter.value || l.status === statusFilter.value
    const matchType = !typeFilter.value || l.type === typeFilter.value
    return matchSearch && matchStatus && matchType
  }),
)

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

function statusBadge(status: string) {
  if (status === 'approved') return 'bg-green-500/20 text-green-300'
  if (status === 'rejected') return 'bg-red-500/20 text-red-300'
  return 'bg-yellow-500/20 text-yellow-300'
}

async function approveLeave(id: number) {
  try {
    await leaveAPI.approve(id)
    await loadLeaves()
  } catch {
    /* handled */
  }
}

function openRejectModal(id: number) {
  rejectingId.value = id
  rejectReason.value = ''
  showRejectModal.value = true
}

async function confirmReject() {
  if (!rejectingId.value) return
  try {
    await leaveAPI.reject(rejectingId.value, rejectReason.value)
    showRejectModal.value = false
    await loadLeaves()
  } catch {
    /* handled */
  }
}

async function loadLeaves() {
  try {
    const res = await leaveAPI.getAll()
    leaves.value = res.data.data || []
  } catch {
    /* handled */
  }
}

onMounted(loadLeaves)
</script>
