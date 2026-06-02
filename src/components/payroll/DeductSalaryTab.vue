<template>
  <div class="space-y-4">
    <!-- ── Filter Bar (matches image 6) ──────────────────────────── -->
    <div class="bg-white/3 border border-white/10 rounded-2xl p-4 space-y-3">
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label class="block text-xs opacity-50 mb-1">From Date</label>
          <input
            v-model="deduct.filters.from_date"
            @change="deduct.load"
            type="date"
            class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
          />
        </div>
        <div>
          <label class="block text-xs opacity-50 mb-1">To Date</label>
          <input
            v-model="deduct.filters.to_date"
            @change="deduct.load"
            type="date"
            class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
          />
        </div>
        <div>
          <label class="block text-xs opacity-50 mb-1">Branch</label>
          <select
            v-model="deduct.filters.location_id"
            @change="deduct.load"
            class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
          >
            <option value="">Select an option</option>
            <option v-for="b in props.branches" :key="b.id" :value="b.id">{{ b.name }}</option>
          </select>
        </div>
        <div>
          <label class="block text-xs opacity-50 mb-1">Department</label>
          <select
            v-model="deduct.filters.department_id"
            @change="deduct.load"
            class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
          >
            <option value="">Select an option</option>
            <option v-for="d in props.departments" :key="d.id" :value="d.id">{{ d.name }}</option>
          </select>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
        <div>
          <label class="block text-xs opacity-50 mb-1">Show Deduction History</label>
          <select
            class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
          >
            <option>Select an Option</option>
          </select>
        </div>
        <div>
          <label class="block text-xs opacity-50 mb-1">Search</label>
          <div class="relative">
            <input
              v-model="deduct.filters.search"
              @keyup.enter="deduct.load"
              type="text"
              placeholder="Search"
              class="w-full bg-white/5 border border-white/10 rounded-xl pl-3 pr-10 py-2 text-sm focus:outline-none focus:border-white/30"
            />
            <button
              @click="deduct.load"
              class="absolute right-3 top-2.5 opacity-40 hover:opacity-80"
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
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
            </button>
          </div>
        </div>
        <div>
          <label class="block text-xs opacity-50 mb-1"
            >Employee
            <label class="inline-flex items-center gap-1 ml-2 font-normal cursor-pointer">
              <input type="checkbox" class="accent-blue-500 w-3 h-3" /> Show Resign
            </label>
          </label>
          <select
            v-model="deduct.filters.user_id"
            @change="deduct.load"
            class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
          >
            <option value="">Select Employee</option>
            <option v-for="e in props.employees" :key="e.id" :value="e.id">{{ e.name }}</option>
          </select>
        </div>
      </div>
      <div class="flex flex-wrap gap-2">
        <button
          @click="deduct.load"
          class="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-medium transition"
        >
          Filter
        </button>
        <button
          @click="clearFilters"
          class="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500/80 hover:bg-orange-500 text-sm font-medium transition"
        >
          Clear
        </button>
        <button
          class="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-yellow-600/80 hover:bg-yellow-600 text-sm font-medium transition"
        >
          Import
        </button>
        <button
          class="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-green-600/80 hover:bg-green-600 text-sm font-medium transition"
        >
          Export
        </button>
        <div class="flex-1" />
        <button
          @click="openAdd"
          class="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-medium transition"
        >
          + Add New
        </button>
      </div>
    </div>

    <!-- ── Table ───────────────────────────────────────────────── -->
    <div class="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10 text-xs uppercase opacity-50 bg-white/3">
              <th class="px-4 py-3 text-center">#</th>
              <th class="px-4 py-3 text-left">Employee</th>
              <th class="px-4 py-3 text-center">Title</th>
              <th class="px-4 py-3 text-center">Amount</th>
              <th class="px-4 py-3 text-center">Amount Type</th>
              <th class="px-4 py-3 text-center">Percentage From</th>
              <th class="px-4 py-3 text-center">Date</th>
              <th class="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="deduct.loading.value" v-for="i in 3" :key="i" class="border-b border-white/5">
              <td colspan="8" class="px-4 py-3">
                <div class="h-10 bg-white/5 rounded animate-pulse" />
              </td>
            </tr>
            <tr
              v-for="(rec, i) in deduct.records.value"
              :key="rec.id"
              class="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td class="px-4 py-4 text-center opacity-50 text-xs">{{ i + 1 }}</td>
              <td class="px-4 py-4"><EmployeeCell :user="rec.user" /></td>
              <td class="px-4 py-4 text-center">{{ rec.title }}</td>
              <td class="px-4 py-4 text-center text-red-400 font-medium">
                {{ rec.amount_type === 'percentage' ? rec.amount + '%' : fmt(rec.amount) }}
              </td>
              <td class="px-4 py-4 text-center">
                <span class="px-2 py-0.5 rounded-full text-xs bg-white/10">
                  {{ rec.amount_type === 'percentage' ? 'Percentage' : 'Amount' }}
                </span>
              </td>
              <td class="px-4 py-4 text-center opacity-60 text-xs">
                {{
                  rec.percentage_from === 'base_salary'
                    ? 'Monthly Salary'
                    : rec.percentage_from || '—'
                }}
              </td>
              <td class="px-4 py-4 text-center opacity-60 text-xs">{{ rec.date }}</td>
              <td class="px-4 py-4">
                <div class="flex items-center justify-center gap-1">
                  <button
                    @click="openEdit(rec)"
                    class="p-1.5 rounded-lg bg-green-600/20 hover:bg-green-600/40 text-green-400 transition"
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
                  <button
                    @click="confirmDelete(rec.id)"
                    class="p-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-400 transition"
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
            <tr v-if="!deduct.loading.value && !deduct.records.value.length">
              <td colspan="8" class="py-12 text-center opacity-30 text-sm">No Record</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="px-4 py-3 border-t border-white/5 text-xs opacity-50">
        Total: {{ deduct.totalCount.value }} record(s)
      </div>
    </div>

    <!-- ── Form Modal (matches image 7) ───────────────────────── -->
    <Teleport to="body">
      <Transition name="mf">
        <div
          v-if="showForm"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          @click.self="showForm = false"
        >
          <div class="bg-[#13172a] border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl">
            <div class="flex items-center gap-3 px-6 py-4 border-b border-white/10">
              <button
                @click="showForm = false"
                class="text-sm opacity-60 hover:opacity-100 transition"
              >
                ← Back
              </button>
              <button
                @click="submit"
                :disabled="deduct.saving.value"
                class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-sm font-medium transition"
              >
                💾 {{ deduct.saving.value ? 'Saving…' : 'Save' }}
              </button>
            </div>
            <div class="p-6 space-y-4">
              <h3 class="font-semibold text-base">Deduct Salary</h3>
              <!-- Employees -->
              <div>
                <div class="flex items-center gap-3 mb-2">
                  <label class="text-sm font-medium">Employees *</label>
                  <label class="flex items-center gap-1 text-xs opacity-60 cursor-pointer"
                    ><input type="checkbox" class="accent-blue-500 w-3 h-3" /> Show Resign</label
                  >
                  <label class="flex items-center gap-1 text-xs opacity-60 cursor-pointer"
                    ><input
                      type="checkbox"
                      :checked="form.user_ids.length === props.employees.length"
                      @change="toggleAll"
                      class="accent-blue-500 w-3 h-3"
                    />
                    Select All</label
                  >
                  <button class="text-xs opacity-60 hover:opacity-100 ml-auto">
                    Add By Branch
                  </button>
                  <button class="text-xs opacity-60 hover:opacity-100">Add By Department</button>
                </div>
                <div
                  class="bg-white/5 border border-white/10 rounded-xl p-2 min-h-[44px] flex flex-wrap gap-1.5 cursor-pointer"
                  @click="showEmpDropdown = !showEmpDropdown"
                >
                  <span
                    v-for="uid in form.user_ids"
                    :key="uid"
                    class="flex items-center gap-1 bg-blue-600 text-white text-xs px-2.5 py-1 rounded-full font-medium"
                  >
                    {{ empName(uid) }}
                    <button @click.stop="removeEmp(uid)" class="hover:text-red-200 ml-0.5">
                      ×
                    </button>
                  </span>
                  <span v-if="!form.user_ids.length" class="text-xs opacity-40 self-center px-2"
                    >Click to select employees…</span
                  >
                </div>
                <div
                  v-if="showEmpDropdown"
                  class="mt-1 bg-[#1a1f2e] border border-white/10 rounded-xl max-h-36 overflow-y-auto shadow-xl"
                >
                  <button
                    v-for="e in props.employees"
                    :key="e.id"
                    @click="toggleEmp(e.id)"
                    :class="[
                      'w-full text-left px-3 py-2 text-sm hover:bg-white/5 flex items-center justify-between',
                      form.user_ids.includes(e.id) ? 'text-blue-400' : '',
                    ]"
                  >
                    {{ e.name }}
                    <svg
                      v-if="form.user_ids.includes(e.id)"
                      class="w-4 h-4 text-blue-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Title *</label>
                <input
                  v-model="form.title"
                  type="text"
                  class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-white/30"
                />
              </div>
              <!-- Amount with $ badge (matches image 7) -->
              <div>
                <label class="block text-sm font-medium mb-1">Amount *</label>
                <div class="flex gap-2">
                  <input
                    v-model.number="form.amount"
                    type="number"
                    min="0"
                    step="0.01"
                    class="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                  />
                  <select
                    v-model="form.amount_type"
                    class="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm focus:outline-none"
                  >
                    <option value="amount">$</option>
                    <option value="percentage">%</option>
                  </select>
                </div>
              </div>
              <div v-if="form.amount_type === 'percentage'">
                <label class="block text-sm font-medium mb-1">Percentage From</label>
                <select
                  v-model="form.percentage_from"
                  class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                >
                  <option value="base_salary">Monthly Salary</option>
                  <option value="gross_salary">Gross Salary</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Date *</label>
                <input
                  v-model="form.date"
                  type="date"
                  class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                />
              </div>
              <!-- Repeat toggle (matches image 7 — shows ⭐ premium badge) -->
              <label class="flex items-center gap-2 text-sm cursor-pointer">
                <input v-model="form.repeat" type="checkbox" class="accent-blue-500 w-4 h-4" />
                Repeat (recurring monthly)
                <span class="text-yellow-400 text-xs">⭐</span>
              </label>
              <p v-if="formError" class="text-red-400 text-xs">{{ formError }}</p>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, defineComponent, h } from 'vue'
import { useDeduct } from '@/composables/useDeduct'
import { usePayrollFormatters } from '@/composables/usePayrollFormatters'
import type { DeductRecord } from '@/types/payroll.types'

const props = defineProps<{
  employees: { id: number; name: string }[]
  departments?: { id: number; name: string }[]
  branches?: { id: number; name: string }[]
}>()

const EmployeeCell = defineComponent({
  props: ['user'],
  setup(p) {
    return () => {
      const u = p.user
      if (!u) return h('span', '—')
      const src = u.profile_photo_path
        ? u.profile_photo_path.startsWith('http')
          ? u.profile_photo_path
          : `/storage/${u.profile_photo_path}`
        : null
      const initials = u.name
        .split(' ')
        .map((n: string) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
      return h('div', { class: 'flex items-center gap-3' }, [
        src
          ? h('img', { src, class: 'w-8 h-8 rounded-full object-cover' })
          : h(
              'div',
              {
                class:
                  'w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold',
              },
              initials,
            ),
        h('div', [
          h('div', { class: 'text-sm font-medium text-blue-300' }, u.name),
          h(
            'div',
            { class: 'text-xs opacity-40' },
            [u.gender ?? '', u.department?.name ? ' · ' + u.department.name : '']
              .filter(Boolean)
              .join(''),
          ),
        ]),
      ])
    }
  },
})

const cur = ref('USD')
const { fmt } = usePayrollFormatters(cur)
const deduct = useDeduct()
const showForm = ref(false)
const showEmpDropdown = ref(false)
const editId = ref<number | null>(null)
const formError = ref('')
const form = reactive({
  user_ids: [] as number[],
  title: '',
  amount: 0,
  amount_type: 'amount' as 'amount' | 'percentage',
  percentage_from: 'base_salary',
  date: new Date().toISOString().slice(0, 10),
  repeat: false,
})

function empName(id: number) {
  return props.employees.find((e) => e.id === id)?.name ?? String(id)
}
function toggleEmp(id: number) {
  const i = form.user_ids.indexOf(id)
  if (i === -1) form.user_ids.push(id)
  else form.user_ids.splice(i, 1)
}
function removeEmp(id: number) {
  form.user_ids = form.user_ids.filter((i) => i !== id)
}
function toggleAll(e: Event) {
  form.user_ids = (e.target as HTMLInputElement).checked ? props.employees.map((e) => e.id) : []
}
function clearFilters() {
  deduct.filters.search = ''
  deduct.filters.from_date = ''
  deduct.filters.to_date = ''
  deduct.filters.department_id = ''
  deduct.filters.location_id = ''
  deduct.filters.user_id = ''
  deduct.load()
}

function openAdd() {
  editId.value = null
  Object.assign(form, {
    user_ids: [],
    title: '',
    amount: 0,
    amount_type: 'amount',
    percentage_from: 'base_salary',
    date: new Date().toISOString().slice(0, 10),
    repeat: false,
  })
  showEmpDropdown.value = false
  showForm.value = true
}
function openEdit(rec: DeductRecord) {
  editId.value = rec.id
  Object.assign(form, {
    user_ids: [rec.user_id],
    title: rec.title,
    amount: rec.amount,
    amount_type: rec.amount_type,
    percentage_from: rec.percentage_from,
    date: rec.date,
    repeat: rec.repeat,
  })
  showEmpDropdown.value = false
  showForm.value = true
}

async function submit() {
  if (!form.title || !form.amount || !form.user_ids.length || !form.date) {
    formError.value = 'All required fields missing'
    return
  }
  formError.value = ''
  try {
    if (editId.value) await deduct.update(editId.value, form)
    else await deduct.create(form)
    showForm.value = false
  } catch (e: any) {
    formError.value = e?.response?.data?.message ?? 'Error'
  }
}

async function confirmDelete(id: number) {
  if (confirm('Delete this deduction?')) await deduct.remove(id)
}
onMounted(() => deduct.load())
</script>
<style scoped>
.mf-enter-active,
.mf-leave-active {
  transition: opacity 0.2s;
}
.mf-enter-from,
.mf-leave-to {
  opacity: 0;
}
</style>
