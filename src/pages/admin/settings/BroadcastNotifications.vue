<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center gap-3">
        <div
          class="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center"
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
              d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38a.497.497 0 0 1-.633-.12 11.95 11.95 0 0 1-2.072-4.554m5.14-7.557c-.253-.962-.584-1.892-.985-2.783-.247-.55-.06-1.21.463-1.511l.657-.38c.24-.139.553-.058.633.12a11.95 11.95 0 0 1 2.072 4.554M10.34 15.84A13.006 13.006 0 0 0 12 12m-1.66 3.84A13.006 13.006 0 0 1 12 12m0 0a12.99 12.99 0 0 0 1.66-3.84"
            />
          </svg>
        </div>
        <div>
          <h3 class="text-lg font-bold">Broadcast Notifications</h3>
          <p class="text-sm opacity-60">Send announcements to users and admins</p>
        </div>
      </div>
      <button
        @click="showCreate = true"
        class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium shadow-lg hover:shadow-purple-600/30 transition-all flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        New Broadcast
      </button>
    </div>

    <!-- Table -->
    <div class="overflow-x-auto rounded-xl border border-white/10">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-white/10">
            <th class="text-left px-4 py-3 opacity-60 font-medium">Title</th>
            <th class="text-left px-4 py-3 opacity-60 font-medium">Audience</th>
            <th class="text-left px-4 py-3 opacity-60 font-medium">Recipients</th>
            <th class="text-left px-4 py-3 opacity-60 font-medium">Sent</th>
            <th class="text-right px-4 py-3 opacity-60 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading" class="border-b border-white/5">
            <td colspan="5" class="px-4 py-8 text-center opacity-60">Loading...</td>
          </tr>
          <tr v-else-if="error" class="border-b border-white/5">
            <td colspan="5" class="px-4 py-8 text-center text-red-400">{{ error }}</td>
          </tr>
          <tr
            v-else
            v-for="n in notifications"
            :key="n.id"
            class="border-b border-white/5 hover:bg-white/5 transition-colors"
          >
            <td class="px-4 py-3">
              <p class="font-medium">{{ n.title }}</p>
              <p class="text-xs opacity-40 mt-0.5 line-clamp-1">{{ n.message }}</p>
            </td>
            <td class="px-4 py-3">
              <span
                :class="audienceBadge(n.target_role)"
                class="px-2 py-0.5 rounded-full text-xs font-medium"
                >{{ targetDisplayMap[n.target_role] || n.target_role }}</span
              >
            </td>
            <td class="px-4 py-3 opacity-60">{{ n.recipients_count }}</td>
            <td class="px-4 py-3 opacity-60">{{ formatDate(n.created_at) }}</td>
            <td class="px-4 py-3 text-right">
              <button
                @click="confirmDelete(n)"
                class="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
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
            </td>
          </tr>
        </tbody>
      </table>
      <div
        v-if="!loading && !error && notifications.length === 0"
        class="flex flex-col items-center justify-center py-16 opacity-40"
      >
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
            d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38a.497.497 0 0 1-.633-.12 11.95 11.95 0 0 1-2.072-4.554m5.14-7.557c-.253-.962-.584-1.892-.985-2.783-.247-.55-.06-1.21.463-1.511l.657-.38c.24-.139.553-.058.633.12a11.95 11.95 0 0 1 2.072 4.554M10.34 15.84A13.006 13.006 0 0 0 12 12m-1.66 3.84A13.006 13.006 0 0 1 12 12m0 0a12.99 12.99 0 0 0 1.66-3.84"
          />
        </svg>
        <p class="text-sm">No broadcasts sent yet</p>
      </div>
    </div>

    <!-- Create Modal -->
    <Teleport to="body">
      <div v-if="showCreate" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="showCreate = false"
        ></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-lg relative z-10">
          <h3 class="text-lg font-bold mb-4">New Broadcast</h3>
          <form @submit.prevent="createBroadcast" class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-1 opacity-80">Title</label>
              <input
                v-model="newNotification.title"
                type="text"
                required
                class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none focus:border-purple-400/50"
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-1 opacity-80">Message</label>
              <textarea
                v-model="newNotification.message"
                rows="4"
                required
                class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none focus:border-purple-400/50"
              ></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1 opacity-80">Target Audience</label>
              <select
                v-model="newNotification.target_role"
                class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none appearance-none"
              >
                <option v-for="opt in targetOptions" :key="opt.value" :value="opt.value">
                  {{ opt.label }}
                </option>
              </select>
            </div>
            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                @click="showCreate = false"
                class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="sending"
                class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium shadow-lg flex items-center gap-2 disabled:opacity-50"
              >
                <svg v-if="sending" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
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
                Send Broadcast
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <!-- Delete Confirmation Modal -->
    <Teleport to="body">
      <div v-if="deleteTarget" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="deleteTarget = null"
        ></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-sm relative z-10 text-center">
          <div
            class="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4"
          >
            <svg
              class="w-6 h-6 text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
              />
            </svg>
          </div>
          <h3 class="text-lg font-bold mb-1">Delete Broadcast?</h3>
          <p class="text-sm opacity-60 mb-6">This notification will be permanently removed.</p>
          <div class="flex justify-center gap-3">
            <button
              @click="deleteTarget = null"
              class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
            >
              Cancel
            </button>
            <button
              @click="deleteBroadcast"
              :disabled="deleting"
              class="px-6 py-2.5 rounded-xl bg-red-600 text-white text-sm font-medium hover:bg-red-500 transition flex items-center gap-2 disabled:opacity-50"
            >
              <svg v-if="deleting" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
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
              Delete
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { settingsApi } from '@/api/settings.api'

interface Notification {
  id: number
  title: string
  message: string
  target_role: string
  recipients_count: number
  created_at: string
  sender?: {
    id: number
    name: string
  }
}

interface PaginatedResponse {
  data: Notification[]
  current_page: number
  last_page: number
  total: number
}

const notifications = ref<Notification[]>([])
const showCreate = ref(false)
const sending = ref(false)
const deleting = ref(false)
const deleteTarget = ref<Notification | null>(null)
const loading = ref(false)
const error = ref('')
const currentPage = ref(1)
const lastPage = ref(1)
const allowedTargets = ref<string[]>(['user'])

const newNotification = reactive({ title: '', message: '', target_role: 'user' })

// Map backend target_role to display label
const targetDisplayMap: Record<string, string> = {
  user: 'Users',
  admin: 'Admins',
  all: 'Everyone',
}

// Map display label to backend target_role
const targetApiMap: Record<string, string> = {
  Users: 'user',
  Admins: 'admin',
  Everyone: 'all',
}

const targetOptions = computed(() => {
  return allowedTargets.value.map((t) => ({
    value: t,
    label: targetDisplayMap[t] || t,
  }))
})

function audienceBadge(target: string) {
  if (target === 'user') return 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
  if (target === 'admin') return 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
  return 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString()
}

function confirmDelete(n: Notification) {
  deleteTarget.value = n
}

async function fetchAllowedTargets() {
  try {
    const res = await settingsApi.getAllowedTargets()
    allowedTargets.value = res.data.targets || ['user']
    // Set default target to first allowed
    if (allowedTargets.value.length > 0) {
      newNotification.target_role = allowedTargets.value[0]
    }
  } catch (e) {
    console.error('Failed to fetch allowed targets:', e)
  }
}

async function fetchNotifications(page = 1) {
  loading.value = true
  error.value = ''
  try {
    const res = await settingsApi.getNotifications(page)
    const data = res.data as PaginatedResponse
    notifications.value = data.data
    currentPage.value = data.current_page
    lastPage.value = data.last_page
  } catch (e: any) {
    error.value = e.response?.data?.message || 'Failed to load notifications'
    console.error('Failed to fetch notifications:', e)
  } finally {
    loading.value = false
  }
}

async function createBroadcast() {
  sending.value = true
  error.value = ''
  try {
    await settingsApi.sendNotification({
      title: newNotification.title,
      message: newNotification.message,
      target_role: newNotification.target_role,
    })
    newNotification.title = ''
    newNotification.message = ''
    newNotification.target_role = allowedTargets.value[0] || 'user'
    showCreate.value = false
    // Refresh list
    await fetchNotifications(1)
  } catch (e: any) {
    error.value = e.response?.data?.message || 'Failed to send notification'
    console.error('Failed to create broadcast:', e)
  } finally {
    sending.value = false
  }
}

async function deleteBroadcast() {
  if (!deleteTarget.value) return
  deleting.value = true
  error.value = ''
  try {
    await settingsApi.deleteNotification(deleteTarget.value.id)
    deleteTarget.value = null
    // Refresh list
    await fetchNotifications(currentPage.value)
  } catch (e: any) {
    error.value = e.response?.data?.message || 'Failed to delete notification'
    console.error('Failed to delete broadcast:', e)
  } finally {
    deleting.value = false
  }
}

onMounted(async () => {
  await Promise.all([fetchAllowedTargets(), fetchNotifications()])
})
</script>
