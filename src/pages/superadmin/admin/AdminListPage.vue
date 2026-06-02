<!-- AdminListPage.vue -->
<template>
  <div class="p-6 space-y-5">
    <div class="flex items-center justify-between flex-wrap gap-3">
      <div>
        <h1 class="text-2xl font-bold">Admin Accounts</h1>
        <p class="text-sm opacity-40 mt-0.5">{{ total }} accounts across all companies</p>
      </div>
      <button
        @click="showForm = true"
        class="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition"
      >
        <svg
          class="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2.5"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        New Admin
      </button>
    </div>

    <!-- Filters -->
    <div class="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-3">
      <div class="relative flex-1 min-w-[160px]">
        <svg
          class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
        <input
          v-model="filters.search"
          @input="debouncedFetch"
          type="text"
          placeholder="Search by name or email…"
          class="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition placeholder:opacity-30"
        />
      </div>
      <select
        v-model="filters.is_active"
        @change="onFilterChange"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      >
        <option :value="undefined">All Status</option>
        <option :value="true">Active</option>
        <option :value="false">Disabled</option>
      </select>
    </div>

    <!-- Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <AdminTable
        :admins="admins"
        :loading="loading"
        @view="onView"
        @edit="onEdit"
        @reset-password="onResetPassword"
        @disable="onDisable"
        @enable="onEnable"
      />
      <div class="px-4 pb-4">
        <SuperAdminPagination
          :current-page="filters.page!"
          :last-page="totalPages"
          :total="total"
          @change="setPage"
        />
      </div>
    </div>

    <!-- Modals -->
    <AdminFormModal v-model="showForm" :edit-data="editAdmin" @saved="onSaved" />
    <ResetPasswordModal v-model="showReset" :admin="targetAdmin" @done="fetchAdmins" />
    <ConfirmDialog
      v-model="showDisableConfirm"
      title="Disable Admin"
      :message="`Disable ${targetAdmin?.name}'s account? They will be force-logged out immediately.`"
      confirm-label="Disable"
      variant="danger"
      :loading="actionLoading"
      @confirm="doDisable"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAdmins } from '@/composables/superadmin/useAdmins'
import AdminTable from '@/components/superadmin/admin/AdminTable.vue'
import AdminFormModal from '@/components/superadmin/admin/AdminFormModal.vue'
import ResetPasswordModal from '@/components/superadmin/admin/ResetPasswordModal.vue'
import SuperAdminPagination from '@/components/superadmin/shared/SuperAdminPagination.vue'
import ConfirmDialog from '@/components/superadmin/shared/ConfirmDialog.vue'
import type { AdminUser } from '@/api/superadmin/admins.api'

const router = useRouter()
const {
  admins,
  loading,
  filters,
  totalPages,
  total,
  fetchAdmins,
  disableAdmin,
  enableAdmin,
  setPage,
} = useAdmins()

const showForm = ref(false)
const showReset = ref(false)
const showDisableConfirm = ref(false)
const editAdmin = ref<AdminUser | null>(null)
const targetAdmin = ref<AdminUser | null>(null)
const actionLoading = ref(false)

let debounceTimer: ReturnType<typeof setTimeout>
function debouncedFetch() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    filters.page = 1
    fetchAdmins()
  }, 350)
}
function onFilterChange() {
  filters.page = 1
  fetchAdmins()
}

function onView(a: AdminUser) {
  router.push(`/superadmin/admins/${a.id}`)
}
function onEdit(a: AdminUser) {
  editAdmin.value = a
  showForm.value = true
}
function onResetPassword(a: AdminUser) {
  targetAdmin.value = a
  showReset.value = true
}
function onDisable(a: AdminUser) {
  targetAdmin.value = a
  showDisableConfirm.value = true
}
function onEnable(a: AdminUser) {
  enableAdmin(a.id)
}
function onSaved() {
  editAdmin.value = null
  fetchAdmins()
}

async function doDisable() {
  if (!targetAdmin.value) return
  actionLoading.value = true
  await disableAdmin(targetAdmin.value.id)
  actionLoading.value = false
  showDisableConfirm.value = false
}

onMounted(fetchAdmins)
</script>
