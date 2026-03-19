<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight">Positions</h1>
        <p class="text-sm opacity-50 mt-0.5">Manage job positions within your company</p>
      </div>
      <button
        @click="openCreate"
        class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transition-all"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Add Position
      </button>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
      <div class="glass-card rounded-2xl p-4">
        <p class="text-[11px] uppercase tracking-wider opacity-50 mb-1">Total Positions</p>
        <p class="text-2xl font-bold">{{ positions.length }}</p>
      </div>
      <div class="glass-card rounded-2xl p-4">
        <p class="text-[11px] uppercase tracking-wider opacity-50 mb-1">Total Employees</p>
        <p class="text-2xl font-bold text-blue-400">{{ totalEmployees }}</p>
      </div>
      <div class="glass-card rounded-2xl p-4 col-span-2 sm:col-span-1">
        <p class="text-[11px] uppercase tracking-wider opacity-50 mb-1">Unassigned</p>
        <p class="text-2xl font-bold text-amber-400">
          {{ positions.filter((p) => p.employees_count === 0).length }}
        </p>
      </div>
    </div>

    <!-- Create / Edit inline form -->
    <transition name="slide-down">
      <div v-if="showForm" class="glass-card rounded-2xl p-6 border border-white/15">
        <div class="flex items-center justify-between mb-5">
          <h2 class="text-lg font-bold">{{ editingId ? 'Edit Position' : 'New Position' }}</h2>
          <button
            @click="closeForm"
            class="p-1.5 rounded-lg hover:bg-white/10 transition opacity-50 hover:opacity-100"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2.5"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Error banner -->
        <div
          v-if="formError"
          class="mb-4 flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 text-sm"
        >
          <svg
            class="w-4 h-4 shrink-0"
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
          {{ formError }}
        </div>

        <!-- Form fields: Position | Department | Description -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <!-- Position Name -->
          <div>
            <label
              class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
            >
              Position <span class="text-red-400">*</span>
            </label>
            <input
              v-model="form.name"
              type="text"
              placeholder="e.g. Software Engineer"
              class="w-full px-3 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm focus:border-white/40 transition"
              @keyup.enter="savePosition"
            />
            <p v-if="fieldErrors.name" class="mt-1 text-[11px] text-red-400">
              {{ fieldErrors.name }}
            </p>
          </div>

          <!-- Department -->
          <div>
            <label
              class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
            >
              Department
            </label>
            <div class="relative">
              <select
                v-model="form.department_id"
                class="w-full px-3 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm appearance-none pr-8 focus:border-white/40 transition"
              >
                <option value="" class="bg-gray-900">Select an option</option>
                <option v-for="d in departments" :key="d.id" :value="d.id" class="bg-gray-900">
                  {{ d.name }}
                </option>
              </select>
              <svg
                class="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-40 pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2.5"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </div>
          </div>

          <!-- Description -->
          <div>
            <label
              class="block text-[11px] font-semibold uppercase tracking-wider opacity-50 mb-1.5"
            >
              Description
            </label>
            <input
              v-model="form.description"
              type="text"
              placeholder="Brief description (optional)"
              class="w-full px-3 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm focus:border-white/40 transition"
              @keyup.enter="savePosition"
            />
          </div>
        </div>

        <div class="flex justify-end gap-3 mt-5">
          <button
            @click="closeForm"
            class="px-5 py-2.5 rounded-xl bg-white/8 border border-white/15 text-sm font-medium hover:bg-white/15 transition"
          >
            Cancel
          </button>
          <button
            @click="savePosition"
            :disabled="saving"
            class="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 text-white text-sm font-semibold shadow-lg shadow-blue-600/20 transition"
          >
            <svg v-if="saving" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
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
            {{ saving ? 'Saving…' : editingId ? 'Update Position' : 'Create Position' }}
          </button>
        </div>
      </div>
    </transition>

    <!-- Search + department filter -->
    <div class="glass-card rounded-2xl p-4">
      <div class="flex flex-wrap gap-3">
        <div class="relative flex-1 min-w-[180px]">
          <input
            v-model="search"
            type="text"
            placeholder="Search positions..."
            class="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm placeholder:opacity-30 focus:border-white/40 transition"
          />
          <svg
            class="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-35"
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
        </div>
        <div class="relative">
          <select
            v-model="deptFilter"
            class="pl-3 pr-8 py-2.5 rounded-xl bg-white/8 border border-white/15 text-inherit outline-none text-sm appearance-none focus:border-white/40 transition"
          >
            <option value="" class="bg-gray-900">All Departments</option>
            <option v-for="d in departments" :key="d.id" :value="d.id" class="bg-gray-900">
              {{ d.name }}
            </option>
          </select>
          <svg
            class="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-40 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-[11px] uppercase tracking-wider opacity-50">
              <th class="text-left px-4 py-3 w-10">#</th>
              <th class="text-left px-4 py-3">Position Name</th>
              <th class="text-left px-4 py-3">Department</th>
              <th class="text-left px-4 py-3">Description</th>
              <th class="text-left px-4 py-3">Employees</th>
              <th class="text-left px-4 py-3">Created</th>
              <th class="text-right px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="loading">
              <td colspan="7" class="text-center py-12">
                <div class="flex items-center justify-center gap-2 opacity-40">
                  <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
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
                  <span class="text-sm">Loading...</span>
                </div>
              </td>
            </tr>

            <tr v-else-if="!filtered.length">
              <td colspan="7" class="text-center py-12">
                <div class="flex flex-col items-center gap-3 opacity-40">
                  <svg
                    class="w-10 h-10"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"
                    />
                  </svg>
                  <p class="text-sm">
                    {{
                      search || deptFilter
                        ? 'No positions match your filter.'
                        : 'No positions yet. Create your first one.'
                    }}
                  </p>
                </div>
              </td>
            </tr>

            <tr
              v-else
              v-for="(pos, i) in filtered"
              :key="pos.id"
              class="border-b border-white/5 hover:bg-white/5 transition group"
            >
              <td class="px-4 py-3 opacity-40 text-xs">{{ i + 1 }}</td>

              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <div
                    class="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500/30 to-blue-600/30 border border-white/10 flex items-center justify-center shrink-0"
                  >
                    <svg
                      class="w-4 h-4 text-indigo-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"
                      />
                    </svg>
                  </div>
                  <span class="font-semibold">{{ pos.name }}</span>
                </div>
              </td>

              <!-- Department badge -->
              <td class="px-4 py-3">
                <span
                  v-if="pos.department"
                  class="px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-400 text-xs font-medium"
                >
                  {{ pos.department.name }}
                </span>
                <span v-else class="opacity-30 text-xs">—</span>
              </td>

              <td class="px-4 py-3 text-xs opacity-55 max-w-xs truncate">
                {{ pos.description || '—' }}
              </td>

              <td class="px-4 py-3">
                <span
                  class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold"
                  :class="
                    pos.employees_count > 0
                      ? 'bg-blue-500/15 text-blue-400'
                      : 'bg-white/8 text-white/35'
                  "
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
                      d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
                    />
                  </svg>
                  {{ pos.employees_count }}
                  {{ pos.employees_count === 1 ? 'employee' : 'employees' }}
                </span>
              </td>

              <td class="px-4 py-3 text-xs opacity-45 font-mono">
                {{ formatDate(pos.created_at) }}
              </td>

              <td class="px-4 py-3">
                <div
                  class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition"
                >
                  <button
                    @click="openEdit(pos)"
                    class="p-1.5 rounded-lg bg-white/8 hover:bg-amber-500/25 hover:text-amber-300 transition"
                    title="Edit"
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
                        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                      />
                    </svg>
                  </button>
                  <button
                    @click="handleDelete(pos)"
                    class="p-1.5 rounded-lg bg-white/8 hover:bg-red-500/25 hover:text-red-300 transition"
                    :title="pos.employees_count > 0 ? 'Cannot delete — has employees' : 'Delete'"
                    :disabled="pos.employees_count > 0"
                    :class="pos.employees_count > 0 ? 'opacity-30 cursor-not-allowed' : ''"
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
                        d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                      />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="px-4 py-3 border-t border-white/8 text-xs opacity-40">
        Showing {{ filtered.length }} of {{ positions.length }} positions
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { positionAPI, type Position } from '@/api/admin/positions.api'
import { departmentAPI, type Department } from '@/api/admin/departments.api'

interface PositionWithDept extends Position {
  department?: { id: number; name: string } | null
}

const positions = ref<PositionWithDept[]>([])
const departments = ref<Department[]>([])
const loading = ref(false)
const saving = ref(false)
const search = ref('')
const deptFilter = ref<number | ''>('')
const showForm = ref(false)
const editingId = ref<number | null>(null)
const formError = ref('')
const fieldErrors = reactive<Record<string, string>>({})

const form = reactive({
  name: '',
  description: '',
  department_id: '' as number | '',
})

const filtered = computed(() =>
  positions.value.filter((p) => {
    const matchSearch =
      !search.value ||
      p.name.toLowerCase().includes(search.value.toLowerCase()) ||
      p.description?.toLowerCase().includes(search.value.toLowerCase())
    const matchDept = !deptFilter.value || p.department?.id === Number(deptFilter.value)
    return matchSearch && matchDept
  }),
)

const totalEmployees = computed(() =>
  positions.value.reduce((sum, p) => sum + p.employees_count, 0),
)

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function openCreate() {
  editingId.value = null
  form.name = ''
  form.description = ''
  form.department_id = ''
  formError.value = ''
  Object.keys(fieldErrors).forEach((k) => delete fieldErrors[k])
  showForm.value = true
  setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50)
}

function openEdit(pos: PositionWithDept) {
  editingId.value = pos.id
  form.name = pos.name
  form.description = pos.description ?? ''
  form.department_id = pos.department?.id ?? ''
  formError.value = ''
  Object.keys(fieldErrors).forEach((k) => delete fieldErrors[k])
  showForm.value = true
  setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50)
}

function closeForm() {
  showForm.value = false
  editingId.value = null
}

async function savePosition() {
  formError.value = ''
  Object.keys(fieldErrors).forEach((k) => delete fieldErrors[k])
  if (!form.name.trim()) {
    fieldErrors.name = 'Position name is required.'
    return
  }

  saving.value = true
  try {
    const payload: Record<string, any> = {
      name: form.name,
      description: form.description || undefined,
      department_id: form.department_id || undefined,
    }
    if (editingId.value) {
      await positionAPI.update(editingId.value, payload)
    } else {
      await positionAPI.create(payload)
    }
    closeForm()
    await loadPositions()
  } catch (err: any) {
    const data = err?.response?.data
    if (data?.errors?.name) fieldErrors.name = data.errors.name[0]
    else formError.value = data?.message ?? 'Something went wrong.'
  } finally {
    saving.value = false
  }
}

async function handleDelete(pos: PositionWithDept) {
  if (pos.employees_count > 0) return
  if (!confirm(`Delete position "${pos.name}"? This cannot be undone.`)) return
  try {
    await positionAPI.delete(pos.id)
    await loadPositions()
  } catch (err: any) {
    alert(err?.response?.data?.message ?? 'Failed to delete position.')
  }
}

async function loadPositions() {
  loading.value = true
  try {
    const res = await positionAPI.getAll()
    positions.value = res.data?.data ?? res.data ?? []
  } catch {
    positions.value = []
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await loadPositions()
  try {
    const res = await departmentAPI.getAll()
    departments.value = res.data?.data ?? res.data ?? []
  } catch {
    /* silently fail */
  }
})
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.25s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
