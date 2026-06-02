<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center gap-3">
        <div
          class="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center"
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
              d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
            />
          </svg>
        </div>
        <div>
          <h3 class="text-lg font-bold">User Management</h3>
          <p class="text-sm opacity-60">Manage users, roles, and permissions</p>
        </div>
      </div>
      <button
        @click="openCreateModal"
        class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white text-sm font-medium shadow-lg hover:shadow-sky-600/30 transition-all flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM4 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 10.374 21c-2.331 0-4.512-.645-6.374-1.766Z"
          />
        </svg>
        Add User
      </button>
    </div>

    <!-- Filters -->
    <div class="flex flex-col sm:flex-row gap-3 mb-4">
      <div class="flex-1">
        <input
          v-model="search"
          type="text"
          placeholder="Search by name or email..."
          class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm placeholder:opacity-40"
        />
      </div>
      <select
        v-model="verifiedFilter"
        class="px-3 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit text-sm outline-none appearance-none"
      >
        <option value="" class="bg-gray-900">All Status</option>
        <option value="verified" class="bg-gray-900">Verified</option>
        <option value="unverified" class="bg-gray-900">Unverified</option>
      </select>
    </div>

    <!-- Error message -->
    <div
      v-if="error"
      class="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-sm"
    >
      {{ error }}
    </div>

    <!-- Table -->
    <div class="overflow-x-auto rounded-xl border border-white/10">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-white/10 text-xs uppercase tracking-wider opacity-60">
            <th class="text-left p-3">User</th>
            <th class="text-left p-3 cursor-pointer select-none" @click="toggleSort('email')">
              Email
              <span v-if="sortField === 'email'" class="ml-1">{{
                sortDir === 'asc' ? '↑' : '↓'
              }}</span>
            </th>
            <th class="text-left p-3">Role</th>
            <th class="text-center p-3">Email Status</th>
            <th class="text-center p-3">2FA</th>
            <th class="text-left p-3 cursor-pointer select-none" @click="toggleSort('created_at')">
              Joined
              <span v-if="sortField === 'created_at'" class="ml-1">{{
                sortDir === 'asc' ? '↑' : '↓'
              }}</span>
            </th>
            <th class="text-right p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading" class="border-b border-white/5">
            <td colspan="7" class="p-8 text-center opacity-60">Loading...</td>
          </tr>
          <template v-else>
            <tr
              v-for="user in filteredUsers"
              :key="user.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="p-3">
                <div class="flex items-center gap-3">
                  <div
                    class="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center text-white text-xs font-bold"
                  >
                    {{ user.name.charAt(0).toUpperCase() }}
                  </div>
                  <span class="font-medium">{{ user.name }}</span>
                </div>
              </td>
              <td class="p-3 opacity-70">{{ user.email }}</td>
              <td class="p-3">
                <span
                  v-if="user.role === 'admin'"
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-medium"
                >
                  <svg
                    class="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                    />
                  </svg>
                  Admin
                </span>
                <span
                  v-else-if="user.role === 'super_admin'"
                  class="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-medium"
                  >Super Admin</span
                >
                <span
                  v-else-if="user.role === 'employee'"
                  class="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-xs font-medium"
                  >Employee</span
                >
                <span
                  v-else
                  class="px-2 py-0.5 rounded-full bg-gray-500/20 text-gray-300 text-xs font-medium"
                  >{{ user.role }}</span
                >
              </td>
              <td class="p-3 text-center">
                <button
                  @click="toggleVerified(user)"
                  :class="user.email_verified_at ? 'text-emerald-400' : 'text-red-400'"
                  class="text-xs font-medium"
                >
                  {{ user.email_verified_at ? 'Verified' : 'Unverified' }}
                </button>
              </td>
              <td class="p-3 text-center">
                <span
                  :class="user.two_factor_enabled ? 'text-emerald-400' : 'text-white/30'"
                  class="text-xs font-medium"
                >
                  {{ user.two_factor_enabled ? 'On' : 'Off' }}
                </span>
              </td>
              <td class="p-3 opacity-60 text-xs">
                {{ new Date(user.created_at).toLocaleDateString() }}
              </td>
              <td class="p-3 text-right">
                <div class="flex items-center justify-end gap-1">
                  <button
                    @click="openEditModal(user)"
                    class="p-1.5 rounded-lg hover:bg-white/10 transition"
                    title="Edit"
                  >
                    <svg
                      class="w-4 h-4 opacity-60"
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
                    @click="confirmDelete(user)"
                    class="p-1.5 rounded-lg hover:bg-red-500/20 transition"
                    title="Delete"
                  >
                    <svg
                      class="w-4 h-4 text-red-400 opacity-60"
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
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <!-- Empty State -->
    <div
      v-if="!loading && !filteredUsers.length"
      class="flex flex-col items-center justify-center py-12 opacity-40"
    >
      <svg
        class="w-10 h-10 mb-2"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
        />
      </svg>
      <p class="text-sm">No users found</p>
    </div>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="flex items-center justify-between mt-4">
      <span class="text-xs opacity-40">Page {{ currentPage }} of {{ totalPages }} ({{ total }} total)</span>
      <div class="flex gap-1">
        <button
          @click="goToPage(currentPage - 1)"
          :disabled="currentPage === 1"
          class="w-8 h-8 rounded-lg text-xs font-medium transition bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          &lt;
        </button>
        <button
          v-for="p in totalPages"
          :key="p"
          @click="goToPage(p)"
          :class="p === currentPage ? 'bg-sky-600 text-white' : 'bg-white/10 hover:bg-white/20'"
          class="w-8 h-8 rounded-lg text-xs font-medium transition"
        >
          {{ p }}
        </button>
        <button
          @click="goToPage(currentPage + 1)"
          :disabled="currentPage === totalPages"
          class="w-8 h-8 rounded-lg text-xs font-medium transition bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          &gt;
        </button>
      </div>
    </div>

    <!-- Edit/Create Modal -->
    <Teleport to="body">
      <div v-if="modalUser" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="modalUser = null"></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-md relative z-10">
          <h3 class="text-lg font-bold mb-4">{{ modalUser.id ? 'Edit' : 'Create' }} User</h3>
          <form @submit.prevent="saveUser" class="space-y-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Name</label>
              <input
                v-model="modalUser.name"
                type="text"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Email</label>
              <input
                v-model="modalUser.email"
                type="email"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">
                Password {{ modalUser.id ? '(leave blank to keep current)' : '' }}
              </label>
              <input
                v-model="modalUser.password"
                type="password"
                :required="!modalUser.id"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Phone</label>
              <input
                v-model="modalUser.phone"
                type="text"
                class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-inherit outline-none text-sm"
              />
            </div>
            <div class="flex items-center gap-3">
              <input
                type="checkbox"
                v-model="modalUser.is_active"
                id="is_active"
                class="w-4 h-4 rounded border-white/30 bg-white/10"
              />
              <label for="is_active" class="text-sm">Active</label>
            </div>
            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                @click="modalUser = null"
                class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="saving"
                class="px-6 py-2.5 rounded-xl bg-sky-600 text-white font-medium hover:bg-sky-500 transition shadow-lg disabled:opacity-50 flex items-center gap-2"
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

    <!-- Delete Confirmation Modal -->
    <Teleport to="body">
      <div v-if="deletingUser" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="deletingUser = null"
        ></div>
        <div class="glass-card rounded-2xl p-6 w-full max-w-sm relative z-10 text-center">
          <div
            class="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-3"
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
          <h4 class="text-base font-bold mb-1">Delete User</h4>
          <p class="text-sm opacity-60 mb-4">
            Are you sure you want to delete <strong>{{ deletingUser.name }}</strong
            >? This action cannot be undone.
          </p>
          <div class="flex justify-center gap-3">
            <button
              @click="deletingUser = null"
              class="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
            >
              Cancel
            </button>
            <button
              @click="deleteUser"
              class="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-medium hover:bg-red-500 transition shadow-lg"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { settingsApi } from '@/api/settings.api'

interface User {
  id: number
  name: string
  email: string
  role: string
  email_verified_at: string | null
  two_factor_enabled?: boolean
  created_at: string
  is_active: boolean
  phone?: string
  department_id?: number
  company_id?: number
  company?: { id: number; name: string }
  department?: { id: number; name: string }
}

interface PaginatedResponse {
  data: User[]
  current_page: number
  last_page: number
  total: number
}

const search = ref('')
const verifiedFilter = ref<'' | 'verified' | 'unverified'>('')
const sortField = ref<'email' | 'created_at' | 'name'>('created_at')
const sortDir = ref<'asc' | 'desc'>('desc')
const currentPage = ref(1)
const lastPage = ref(1)
const total = ref(0)
const users = ref<User[]>([])
const modalUser = ref<Partial<User & { password?: string }> | null>(null)
const deletingUser = ref<User | null>(null)
const loading = ref(false)
const saving = ref(false)
const error = ref('')

// Debounce search
let searchTimeout: ReturnType<typeof setTimeout> | null = null

function toggleSort(field: 'email' | 'created_at' | 'name') {
  if (sortField.value === field) sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  else {
    sortField.value = field
    sortDir.value = 'asc'
  }
  fetchUsers()
}

// Note: The backend filters by role hierarchy (super_admin sees admins, admin sees employees)
// so we don't need a roleFilter here - the backend enforces it automatically
const filteredUsers = computed(() => users.value)

const totalPages = computed(() => lastPage.value)

async function fetchUsers(page = 1) {
  loading.value = true
  error.value = ''
  try {
    const res = await settingsApi.getUsers({
      page,
      search: search.value || undefined,
      verified: verifiedFilter.value || undefined,
      sort_by: sortField.value,
      sort_dir: sortDir.value,
    })
    const data = res.data as PaginatedResponse
    users.value = data.data
    currentPage.value = data.current_page
    lastPage.value = data.last_page
    total.value = data.total
  } catch (e: any) {
    error.value = e.response?.data?.message || 'Failed to load users'
    console.error('Failed to fetch users:', e)
  } finally {
    loading.value = false
  }
}

async function toggleVerified(user: User) {
  try {
    if (user.email_verified_at) {
      await settingsApi.unverifyUserEmail(user.id)
      user.email_verified_at = null
    } else {
      await settingsApi.verifyUserEmail(user.id)
      user.email_verified_at = new Date().toISOString()
    }
  } catch (e: any) {
    error.value = e.response?.data?.message || 'Failed to update email verification'
    console.error('Failed to toggle verification:', e)
  }
}

function openCreateModal() {
  modalUser.value = { name: '', email: '', password: '', is_active: true }
}

function openEditModal(user: User) {
  modalUser.value = { ...user, password: '' }
}

function confirmDelete(user: User) {
  deletingUser.value = user
}

async function saveUser() {
  if (!modalUser.value) return
  saving.value = true
  error.value = ''
  try {
    if (modalUser.value.id) {
      // Update existing user
      const payload: {
        name: string
        email: string
        password?: string
        phone?: string
        department_id?: number
        is_active?: boolean
      } = {
        name: modalUser.value.name!,
        email: modalUser.value.email!,
        phone: modalUser.value.phone,
        department_id: modalUser.value.department_id,
        is_active: modalUser.value.is_active,
      }
      if (modalUser.value.password) {
        payload.password = modalUser.value.password
      }
      await settingsApi.updateUser(modalUser.value.id, payload)
    } else {
      // Create new user
      await settingsApi.createUser({
        name: modalUser.value.name!,
        email: modalUser.value.email!,
        password: modalUser.value.password!,
        phone: modalUser.value.phone,
        department_id: modalUser.value.department_id,
        company_id: modalUser.value.company_id,
        is_active: modalUser.value.is_active ?? true,
      })
    }
    modalUser.value = null
    await fetchUsers(currentPage.value)
  } catch (e: any) {
    error.value = e.response?.data?.message || 'Failed to save user'
    console.error('Failed to save user:', e)
  } finally {
    saving.value = false
  }
}

async function deleteUser() {
  if (!deletingUser.value) return
  saving.value = true
  error.value = ''
  try {
    await settingsApi.deleteUser(deletingUser.value.id)
    deletingUser.value = null
    await fetchUsers(currentPage.value)
  } catch (e: any) {
    error.value = e.response?.data?.message || 'Failed to delete user'
    console.error('Failed to delete user:', e)
  } finally {
    saving.value = false
  }
}

function goToPage(page: number) {
  if (page >= 1 && page <= lastPage.value) {
    fetchUsers(page)
  }
}

// Watch search with debounce
watch(search, () => {
  if (searchTimeout) clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    fetchUsers(1)
  }, 300)
})

// Watch verified filter
watch(verifiedFilter, () => {
  fetchUsers(1)
})

onMounted(() => {
  fetchUsers()
})
</script>
