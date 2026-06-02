<template>
  <div class="space-y-4">
    <!-- ── Toolbar ─────────────────────────────────────────────── -->
    <div class="flex items-center justify-between flex-wrap gap-3">
      <div class="flex flex-wrap gap-2 items-center flex-1">
        <!-- Branch filter (placeholder — wire to your branch API) -->
        <select
          v-model="branchId"
          @change="onBranchChange"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none min-w-[140px]"
        >
          <option value="">Select Branch</option>
          <option v-for="b in props.branches" :key="b.id" :value="b.id">{{ b.name }}</option>
        </select>
        <!-- Department filter -->
        <select
          v-model="setup.deptId.value"
          @change="setup.load()"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none min-w-[160px]"
        >
          <option value="">Select Department</option>
          <option v-for="d in departments" :key="d.id" :value="d.id">{{ d.name }}</option>
        </select>
        <!-- Search -->
        <div class="relative flex-1 min-w-[180px]">
          <input
            v-model="search"
            @keyup.enter="doSearch"
            type="text"
            placeholder="Search…"
            class="w-full bg-white/5 border border-white/10 rounded-xl pl-4 pr-10 py-2 text-sm focus:outline-none focus:border-white/30"
          />
          <button @click="doSearch" class="absolute right-3 top-2.5 opacity-40 hover:opacity-80">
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
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Action buttons -->
      <div class="flex gap-2">
        <button
          v-if="!editMode"
          @click="startEdit"
          class="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-600 hover:bg-green-500 text-sm font-medium transition"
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
              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z"
            />
          </svg>
          Edit All Employee
        </button>
        <template v-else>
          <button
            @click="cancelEdit"
            class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-medium transition"
          >
            ← Back
          </button>
          <button
            @click="saveAll"
            :disabled="setup.saving.value"
            class="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-sm font-medium transition"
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
                d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
              />
            </svg>
            {{ setup.saving.value ? 'Saving…' : 'Save Changes' }}
          </button>
        </template>
      </div>
    </div>

    <!-- ── Total Salary ─────────────────────────────────────────── -->
    <p class="text-center font-semibold text-blue-400 text-sm">
      Total Salary: <span class="text-blue-300 font-bold">{{ fmt(totalSalary) }}</span>
    </p>

    <!-- ── Table ───────────────────────────────────────────────── -->
    <div class="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase opacity-50 bg-white/3">
              <th class="px-4 py-3 text-center">#</th>
              <th class="px-4 py-3 text-left">Employee</th>
              <th class="px-4 py-3 text-center">Monthly Salary</th>
              <th class="px-4 py-3 text-center">Number of Dependent</th>
              <th class="px-4 py-3 text-center">Has Spouse</th>
              <th class="px-4 py-3 text-center">Resident</th>
              <th v-if="!editMode" class="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="setup.loading.value" v-for="i in 4" :key="i" class="border-b border-white/5">
              <td colspan="7" class="px-4 py-3">
                <div class="h-10 bg-white/5 rounded animate-pulse" />
              </td>
            </tr>

            <tr
              v-for="(row, i) in localRows"
              :key="row.user.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="px-4 py-4 text-center opacity-50 text-xs">{{ i + 1 }}</td>
              <td class="px-4 py-4">
                <div class="flex items-center gap-3">
                  <div class="relative">
                    <img
                      v-if="avatarSrc(row.user.profile_photo_path)"
                      :src="avatarSrc(row.user.profile_photo_path)"
                      class="w-9 h-9 rounded-full object-cover"
                    />
                    <div
                      v-else
                      class="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold"
                    >
                      {{ initials(row.user.name) }}
                    </div>
                  </div>
                  <div>
                    <div class="text-sm font-medium text-blue-300">{{ row.user.name }}</div>
                    <div class="text-xs opacity-40">
                      {{ row.user.gender ?? '' }}
                      <span v-if="row.user.staff_id"> | {{ row.user.staff_id }}</span>
                      <span v-if="row.user.department?.name">
                        | {{ row.user.department.name }}</span
                      >
                    </div>
                  </div>
                </div>
              </td>

              <!-- Monthly Salary -->
              <td class="px-4 py-4 text-center">
                <div class="flex items-center justify-center gap-1">
                  <input
                    v-if="editMode || row._editing"
                    v-model.number="row.base_salary"
                    type="number"
                    min="0"
                    step="0.01"
                    class="w-28 bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 text-center text-sm focus:outline-none focus:border-blue-400"
                  />
                  <template v-else>
                    <span class="text-green-400 font-medium">{{ fmt(row.base_salary) }}</span>
                    <button
                      @click="row._editing = true"
                      class="p-1 rounded opacity-40 hover:opacity-80 hover:bg-white/10 transition"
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
                          d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z"
                        />
                      </svg>
                    </button>
                  </template>
                </div>
              </td>

              <!-- Dependents -->
              <td class="px-4 py-4 text-center">
                <input
                  v-if="editMode || row._editing"
                  v-model.number="row.number_of_dependents"
                  type="number"
                  min="0"
                  class="w-16 bg-white/10 border border-white/20 rounded-lg px-2 py-1.5 text-center text-sm focus:outline-none"
                />
                <span v-else>{{ row.number_of_dependents }}</span>
              </td>

              <!-- Has Spouse -->
              <td class="px-4 py-4 text-center">
                <input
                  v-if="editMode || row._editing"
                  v-model="row.has_spouse"
                  type="checkbox"
                  class="accent-blue-500 w-4 h-4 cursor-pointer"
                />
                <svg
                  v-else-if="row.has_spouse"
                  class="w-5 h-5 text-green-400 mx-auto"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                    clip-rule="evenodd"
                  />
                </svg>
                <svg
                  v-else
                  class="w-5 h-5 text-red-400 mx-auto"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM8.28 7.22a.75.75 0 0 0-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 1 0 1.06 1.06L10 11.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L11.06 10l1.72-1.72a.75.75 0 0 0-1.06-1.06L10 8.94 8.28 7.22Z"
                    clip-rule="evenodd"
                  />
                </svg>
              </td>

              <!-- Resident -->
              <td class="px-4 py-4 text-center">
                <input
                  v-if="editMode || row._editing"
                  v-model="row.is_resident"
                  type="checkbox"
                  class="accent-blue-500 w-4 h-4 cursor-pointer"
                />
                <svg
                  v-else-if="row.is_resident"
                  class="w-5 h-5 text-green-400 mx-auto"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                    clip-rule="evenodd"
                  />
                </svg>
                <svg
                  v-else
                  class="w-5 h-5 text-red-400 mx-auto"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM8.28 7.22a.75.75 0 0 0-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 1 0 1.06 1.06L10 11.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L11.06 10l1.72-1.72a.75.75 0 0 0-1.06-1.06L10 8.94 8.28 7.22Z"
                    clip-rule="evenodd"
                  />
                </svg>
              </td>

              <!-- Action column (view mode only) -->
              <td v-if="!editMode" class="px-4 py-4">
                <div class="flex items-center justify-center gap-1">
                  <!-- Edit individual row -->
                  <button
                    v-if="!row._editing"
                    @click="row._editing = true"
                    class="p-1.5 rounded-lg bg-green-600/20 hover:bg-green-600/40 text-green-400 transition"
                    title="Edit Salary"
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
                        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z"
                      />
                    </svg>
                  </button>
                  <!-- Save individual row -->
                  <button
                    v-else
                    @click="saveSingle(row)"
                    class="p-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 transition"
                    title="Save"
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
                  <!-- KHQR / Bank upload -->
                  <button
                    class="p-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 transition"
                    title="KHQR Upload"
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
                        d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"
                      />
                    </svg>
                  </button>
                  <!-- More options -->
                  <button
                    class="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
                    title="More"
                  >
                    <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
                      />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>

            <tr v-if="!setup.loading.value && !localRows.length">
              <td colspan="7" class="py-12 text-center opacity-30 text-sm">No employees found.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Footer -->
      <div class="px-4 py-3 border-t border-white/5 text-xs opacity-50">
        Total: {{ localRows.length }} records
      </div>
    </div>

    <p v-if="setup.error.value" class="text-red-400 text-xs">{{ setup.error.value }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useSetupSalary } from '@/composables/useSetupSalary'
import { usePayrollFormatters } from '@/composables/usePayrollFormatters'

const props = defineProps<{
  departments?: { id: number; name: string }[]
  branches?: { id: number; name: string }[]
}>()

const cur = ref('USD')
const { fmt } = usePayrollFormatters(cur)
const setup = useSetupSalary()
const { records, loading, saving, error } = setup

const search = ref('')
const branchId = ref('')
const editMode = ref(false)
const localRows = ref<any[]>([])

watch(
  records,
  (rows) => {
    localRows.value = rows.map((r) => ({ ...r, user: { ...r.user }, _editing: false }))
  },
  { immediate: true },
)

const totalSalary = computed(() => localRows.value.reduce((s, r) => s + (r.base_salary ?? 0), 0))

function avatarSrc(path?: string | null) {
  if (!path) return ''
  return path.startsWith('http') ? path : `/storage/${path}`
}

function initials(name?: string) {
  return (name ?? '?')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

function doSearch() {
  setup.search.value = search.value
  setup.load()
}

function onBranchChange() {
  setup.locationId.value = branchId.value as number | ''
  setup.load()
}

function startEdit() {
  editMode.value = true
}

function cancelEdit() {
  editMode.value = false
  // Reset local rows to original
  localRows.value = records.value.map((r) => ({ ...r, user: { ...r.user }, _editing: false }))
}

async function saveSingle(row: any) {
  await setup.save(row.user.id, {
    base_salary: row.base_salary,
    number_of_dependents: row.number_of_dependents,
    has_spouse: row.has_spouse,
    is_resident: row.is_resident,
  })
  row._editing = false
}

async function saveAll() {
  await setup.bulkSave(
    localRows.value.map((r) => ({
      user_id: r.user.id,
      base_salary: r.base_salary,
      number_of_dependents: r.number_of_dependents,
      has_spouse: r.has_spouse,
      is_resident: r.is_resident,
    })),
  )
  editMode.value = false
}

onMounted(() => setup.load())
</script>
