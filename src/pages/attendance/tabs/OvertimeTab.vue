<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-bold">Overtime</h2>
      <button
        @click="showCreateModal = true"
        class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-medium shadow-lg hover:shadow-violet-600/30 transition-all flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Add Overtime
      </button>
    </div>

    <div class="glass-card rounded-2xl p-5">
      <div class="flex gap-3 mb-4">
        <input
          v-model="search"
          type="text"
          placeholder="Search employee..."
          class="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-sm text-inherit outline-none placeholder:opacity-40 flex-1"
        />
        <select
          v-model="statusFilter"
          class="px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-inherit text-sm outline-none appearance-none"
        >
          <option value="" class="bg-gray-900">All Status</option>
          <option value="pending" class="bg-gray-900">Pending</option>
          <option value="approved" class="bg-gray-900">Approved</option>
          <option value="rejected" class="bg-gray-900">Rejected</option>
        </select>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-50">
              <th class="text-left p-3">Employee</th>
              <th class="text-left p-3">Date</th>
              <th class="text-left p-3">Start</th>
              <th class="text-left p-3">End</th>
              <th class="text-left p-3">Hours</th>
              <th class="text-left p-3">Reason</th>
              <th class="text-left p-3">Status</th>
              <th class="text-right p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="ot in filteredRecords"
              :key="ot.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-3 font-medium">{{ ot.employee_name }}</td>
              <td class="p-3 opacity-60 text-xs">{{ ot.date }}</td>
              <td class="p-3 font-mono text-xs">{{ ot.start_time }}</td>
              <td class="p-3 font-mono text-xs">{{ ot.end_time }}</td>
              <td class="p-3 font-medium">{{ ot.hours }}h</td>
              <td class="p-3 opacity-50 text-xs max-w-[150px] truncate">{{ ot.reason }}</td>
              <td class="p-3">
                <span
                  class="px-2 py-0.5 rounded-full text-xs font-medium"
                  :class="statusClass(ot.status)"
                  >{{ ot.status }}</span
                >
              </td>
              <td class="p-3 text-right">
                <div v-if="ot.status === 'pending'" class="flex justify-end gap-1">
                  <button
                    @click="ot.status = 'approved'"
                    class="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition"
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
                        d="m4.5 12.75 6 6 9-13.5"
                      />
                    </svg>
                  </button>
                  <button
                    @click="ot.status = 'rejected'"
                    class="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition"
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
                        d="M6 18 18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!filteredRecords.length" class="text-center text-sm opacity-40 py-8">
        No overtime records
      </p>
    </div>

    <!-- Create Modal -->
    <Teleport to="body">
      <div v-if="showCreateModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="showCreateModal = false"
        ></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-md relative z-10">
          <h3 class="text-lg font-bold mb-4">Add Overtime</h3>
          <form @submit.prevent="showCreateModal = false" class="space-y-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Employee</label>
              <select
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm appearance-none"
              >
                <option value="" disabled selected class="bg-gray-900">Select employee</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Date</label>
              <input
                type="date"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">Start Time</label
                ><input
                  type="time"
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
                />
              </div>
              <div>
                <label class="block text-xs font-medium mb-1 opacity-60">End Time</label
                ><input
                  type="time"
                  class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
                />
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Reason</label
              ><textarea
                rows="2"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm resize-none"
              ></textarea>
            </div>
            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                @click="showCreateModal = false"
                class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-6 py-2.5 rounded-xl bg-violet-600 text-white font-medium hover:bg-violet-500 transition shadow-lg"
              >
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
import { ref, computed } from 'vue'

interface OTRecord {
  id: number
  employee_name: string
  date: string
  start_time: string
  end_time: string
  hours: number
  reason: string
  status: string
}

const search = ref('')
const statusFilter = ref('')
const showCreateModal = ref(false)
const records = ref<OTRecord[]>([])

const filteredRecords = computed(() => {
  let list = records.value
  if (search.value) {
    const q = search.value.toLowerCase()
    list = list.filter((r) => r.employee_name.toLowerCase().includes(q))
  }
  if (statusFilter.value) list = list.filter((r) => r.status === statusFilter.value)
  return list
})

function statusClass(s: string) {
  if (s === 'approved') return 'bg-emerald-500/20 text-emerald-400'
  if (s === 'rejected') return 'bg-red-500/20 text-red-400'
  return 'bg-amber-500/20 text-amber-400'
}
</script>
