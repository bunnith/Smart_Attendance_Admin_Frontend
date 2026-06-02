<template>
  <div class="p-6 space-y-5">
    <div>
      <h1 class="text-2xl font-bold">Holiday Unlock Requests</h1>
      <p class="text-sm opacity-40 mt-0.5">
        Review and approve or reject company holiday unlock requests
      </p>
    </div>

    <!-- Filters -->
    <div class="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-3">
      <select
        v-model="filters.status"
        @change="onFilter"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      >
        <option :value="undefined">All Status</option>
        <option value="pending">Pending</option>
        <option value="approved">Approved</option>
        <option value="rejected">Rejected</option>
      </select>
      <input
        v-model.number="filters.year"
        @change="onFilter"
        type="number"
        placeholder="Filter by year…"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm w-36 focus:outline-none focus:border-violet-400/50 transition placeholder:opacity-30"
      />
    </div>

    <!-- Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10">
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Company
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Year
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Submitted By
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Status
              </th>
              <th
                class="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest opacity-40"
              >
                Date
              </th>
              <th class="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            <tr v-if="loading">
              <td colspan="6" class="px-4 py-10 text-center opacity-40 text-sm">
                <div class="flex items-center justify-center gap-2">
                  <div
                    class="w-4 h-4 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"
                  ></div>
                  Loading…
                </div>
              </td>
            </tr>
            <tr v-else-if="!requests.length">
              <td colspan="6" class="px-4 py-10 text-center opacity-40 text-sm">
                No unlock requests found.
              </td>
            </tr>
            <tr
              v-else
              v-for="req in requests"
              :key="req.id"
              class="hover:bg-white/[0.03] transition group"
            >
              <td class="px-4 py-3 font-medium">{{ req.company?.name ?? '—' }}</td>
              <td class="px-4 py-3 font-bold text-violet-300">{{ req.year }}</td>
              <td class="px-4 py-3">
                <p class="text-sm">{{ req.requestedBy?.name ?? '—' }}</p>
                <p class="text-xs opacity-40">{{ req.requestedBy?.email }}</p>
              </td>
              <td class="px-4 py-3"><SuperAdminBadge :value="req.status" dot /></td>
              <td class="px-4 py-3 text-xs opacity-40">{{ formatDate(req.created_at) }}</td>
              <td class="px-4 py-3">
                <div
                  class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition"
                >
                  <button
                    @click="openDetail(req)"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 transition"
                  >
                    View
                  </button>
                  <button
                    v-if="req.status === 'pending'"
                    @click="onApprove(req)"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 transition"
                  >
                    Approve
                  </button>
                  <button
                    v-if="req.status === 'pending'"
                    @click="onReject(req)"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition"
                  >
                    Reject
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="px-4 pb-4">
        <SuperAdminPagination
          :current-page="filters.page!"
          :last-page="totalPages"
          :total="total"
          @change="setPage"
        />
      </div>
    </div>

    <!-- Detail modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
      >
        <div
          v-if="showDetail && selectedReq"
          class="fixed inset-0 z-[200] flex items-center justify-center p-4"
          @click.self="showDetail = false"
        >
          <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
          <div class="relative glass-card rounded-2xl w-full max-w-lg shadow-2xl p-6 space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="font-bold text-lg">Unlock Request #{{ selectedReq.id }}</h2>
              <button
                @click="showDetail = false"
                class="p-1.5 rounded-lg hover:bg-white/10 opacity-50 hover:opacity-100 transition"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p class="text-xs opacity-40">Company</p>
                <p class="font-semibold mt-0.5">{{ selectedReq.company?.name }}</p>
              </div>
              <div>
                <p class="text-xs opacity-40">Year</p>
                <p class="font-bold text-violet-300 mt-0.5">{{ selectedReq.year }}</p>
              </div>
              <div>
                <p class="text-xs opacity-40">Submitted By</p>
                <p class="font-medium mt-0.5">{{ selectedReq.requestedBy?.name }}</p>
              </div>
              <div>
                <p class="text-xs opacity-40">Status</p>
                <div class="mt-0.5"><SuperAdminBadge :value="selectedReq.status" dot /></div>
              </div>
            </div>
            <div>
              <p class="text-xs opacity-40 mb-1">Reason</p>
              <p class="text-sm bg-white/5 border border-white/10 rounded-xl px-3 py-2.5">
                {{ selectedReq.reason }}
              </p>
            </div>
            <div v-if="selectedReq.reviewer_note">
              <p class="text-xs opacity-40 mb-1">Reviewer Note</p>
              <p class="text-sm bg-white/5 border border-white/10 rounded-xl px-3 py-2.5">
                {{ selectedReq.reviewer_note }}
              </p>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Approve modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
      >
        <div
          v-if="showApproveModal"
          class="fixed inset-0 z-[200] flex items-center justify-center p-4"
          @click.self="showApproveModal = false"
        >
          <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
          <div class="relative glass-card rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4">
            <h2 class="font-bold text-lg text-emerald-400">Approve Request</h2>
            <p class="text-sm opacity-60">
              Approving will immediately unlock all holidays for
              <strong class="opacity-100">{{ actionTarget?.company?.name }}</strong> for year
              <strong class="opacity-100">{{ actionTarget?.year }}</strong
              >.
            </p>
            <div>
              <label class="block text-xs font-semibold opacity-60 mb-1.5"
                >Reviewer Note (optional)</label
              >
              <textarea
                v-model="reviewerNote"
                rows="2"
                placeholder="Optional note…"
                class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-400/50 transition placeholder:opacity-30 resize-none"
              ></textarea>
            </div>
            <div class="flex items-center justify-end gap-3">
              <button
                @click="showApproveModal = false"
                class="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition"
              >
                Cancel
              </button>
              <button
                @click="doApprove"
                :disabled="loading"
                class="px-5 py-2 rounded-xl text-sm font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 transition disabled:opacity-40"
              >
                {{ loading ? 'Approving…' : 'Approve' }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Reject modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
      >
        <div
          v-if="showRejectModal"
          class="fixed inset-0 z-[200] flex items-center justify-center p-4"
          @click.self="showRejectModal = false"
        >
          <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
          <div class="relative glass-card rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4">
            <h2 class="font-bold text-lg text-red-400">Reject Request</h2>
            <div>
              <label class="block text-xs font-semibold opacity-60 mb-1.5"
                >Reason for Rejection *</label
              >
              <textarea
                v-model="reviewerNote"
                rows="3"
                required
                placeholder="Explain why you're rejecting this request…"
                class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-red-400/50 transition placeholder:opacity-30 resize-none"
              ></textarea>
            </div>
            <div class="flex items-center justify-end gap-3">
              <button
                @click="showRejectModal = false"
                class="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition"
              >
                Cancel
              </button>
              <button
                @click="doReject"
                :disabled="!reviewerNote.trim() || loading"
                class="px-5 py-2 rounded-xl text-sm font-bold bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 transition disabled:opacity-40"
              >
                {{ loading ? 'Rejecting…' : 'Reject' }}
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
import { useUnlockRequests } from '@/composables/superadmin/useUnlockRequests'
import SuperAdminBadge from '@/components/superadmin/shared/SuperAdminBadge.vue'
import SuperAdminPagination from '@/components/superadmin/shared/SuperAdminPagination.vue'
import type { UnlockRequest } from '@/api/superadmin/holidays.api'

const { requests, loading, filters, totalPages, total, fetchRequests, approve, reject, setPage } =
  useUnlockRequests()

const showDetail = ref(false)
const showApproveModal = ref(false)
const showRejectModal = ref(false)
const selectedReq = ref<UnlockRequest | null>(null)
const actionTarget = ref<UnlockRequest | null>(null)
const reviewerNote = ref('')

function onFilter() {
  filters.page = 1
  fetchRequests()
}
function openDetail(r: UnlockRequest) {
  selectedReq.value = r
  showDetail.value = true
}
function onApprove(r: UnlockRequest) {
  actionTarget.value = r
  reviewerNote.value = ''
  showApproveModal.value = true
}
function onReject(r: UnlockRequest) {
  actionTarget.value = r
  reviewerNote.value = ''
  showRejectModal.value = true
}

async function doApprove() {
  if (!actionTarget.value) return
  await approve(actionTarget.value.id, reviewerNote.value || undefined)
  showApproveModal.value = false
}

async function doReject() {
  if (!actionTarget.value || !reviewerNote.value.trim()) return
  await reject(actionTarget.value.id, reviewerNote.value)
  showRejectModal.value = false
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

onMounted(fetchRequests)
</script>
