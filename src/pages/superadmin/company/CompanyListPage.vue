<template>
  <div class="p-6 space-y-5">
    <!-- Header -->
    <div class="flex items-center justify-between flex-wrap gap-3">
      <div>
        <h1 class="text-2xl font-bold">Companies</h1>
        <p class="text-sm opacity-40 mt-0.5">{{ total }} companies on the platform</p>
      </div>
      <button
        @click="onCreate"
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
        New Company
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
          placeholder="Search companies…"
          class="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition placeholder:opacity-30"
        />
      </div>
      <select
        v-model="filters.status"
        @change="onFilterChange"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      >
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="trial">Trial</option>
        <option value="suspended">Suspended</option>
        <option value="expired">Expired</option>
      </select>
      <select
        v-model="filters.plan"
        @change="onFilterChange"
        class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 transition"
      >
        <option value="">All Plans</option>
        <option value="free">Free</option>
        <option value="pro">Pro</option>
        <option value="enterprise">Enterprise</option>
      </select>
    </div>

    <!-- Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <CompanyTable
        :companies="companies"
        :loading="loading"
        @view="onView"
        @edit="onEdit"
        @plan="onPlan"
        @suspend="onSuspend"
        @activate="onActivate"
        @delete="onDelete"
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
    <CompanyFormModal v-model="showForm" :edit-data="editCompany" @saved="onSaved" />
    <CompanyPlanModal v-model="showPlan" :company="planCompany" @saved="onSaved" />

    <!-- Suspend confirm -->
    <ConfirmDialog
      v-model="showSuspendConfirm"
      title="Suspend Company"
      :message="`Suspend ${targetCompany?.name}? All users will be immediately logged out.`"
      confirm-label="Suspend"
      variant="warning"
      :loading="actionLoading"
      @confirm="doSuspend"
    />

    <!-- Delete confirm -->
    <ConfirmDialog
      v-model="showDeleteConfirm"
      title="Delete Company"
      :message="`This will permanently delete ${targetCompany?.name} and all its data. This cannot be undone.`"
      confirm-label="Delete Forever"
      variant="danger"
      require-input="DELETE"
      :loading="actionLoading"
      @confirm="doDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCompanies } from '@/composables/superadmin/useCompanies'
import CompanyTable from '@/components/superadmin/company/CompanyTable.vue'
import CompanyFormModal from '@/components/superadmin/company/CompanyFormModal.vue'
import CompanyPlanModal from '@/components/superadmin/company/CompanyPlanModal.vue'
import SuperAdminPagination from '@/components/superadmin/shared/SuperAdminPagination.vue'
import ConfirmDialog from '@/components/superadmin/shared/ConfirmDialog.vue'
import type { Company } from '@/api/superadmin/companies.api'

const router = useRouter()
const {
  companies,
  loading,
  filters,
  totalPages,
  total,
  fetchCompanies,
  suspendCompany,
  activateCompany,
  deleteCompany,
  setPage,
} = useCompanies()

const showForm = ref(false)
const showPlan = ref(false)
const showSuspendConfirm = ref(false)
const showDeleteConfirm = ref(false)
const editCompany = ref<Company | null>(null)
const planCompany = ref<Company | null>(null)
const targetCompany = ref<Company | null>(null)
const actionLoading = ref(false)

let debounceTimer: ReturnType<typeof setTimeout>
function debouncedFetch() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    filters.page = 1
    fetchCompanies()
  }, 350)
}

function onFilterChange() {
  filters.page = 1
  fetchCompanies()
}

function onView(c: Company) {
  router.push(`/superadmin/companies/${c.id}`)
}
function onCreate() {
  editCompany.value = null
  showForm.value = true
}
function onEdit(c: Company) {
  editCompany.value = c
  showForm.value = true
}
function onPlan(c: Company) {
  planCompany.value = c
  showPlan.value = true
}
function onSuspend(c: Company) {
  targetCompany.value = c
  showSuspendConfirm.value = true
}
function onActivate(c: Company) {
  activateCompany(c.id)
}
function onDelete(c: Company) {
  targetCompany.value = c
  showDeleteConfirm.value = true
}
function onSaved() {
  editCompany.value = null
  fetchCompanies()
}

async function doSuspend() {
  if (!targetCompany.value) return
  actionLoading.value = true
  await suspendCompany(targetCompany.value.id)
  actionLoading.value = false
  showSuspendConfirm.value = false
}

async function doDelete() {
  if (!targetCompany.value) return
  actionLoading.value = true
  await deleteCompany(targetCompany.value.id)
  actionLoading.value = false
  showDeleteConfirm.value = false
}

onMounted(fetchCompanies)
</script>
