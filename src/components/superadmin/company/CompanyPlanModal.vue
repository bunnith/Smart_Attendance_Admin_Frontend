<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[200] flex items-center justify-center p-4"
        @click.self="close"
      >
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 scale-95"
          enter-to-class="opacity-100 scale-100"
        >
          <div v-if="modelValue" class="relative glass-card rounded-2xl w-full max-w-lg shadow-2xl">
            <!-- Header -->
            <div class="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <h2 class="font-bold text-lg">Manage Plan</h2>
                <p v-if="company" class="text-xs opacity-40 mt-0.5">
                  Updating <span class="font-semibold opacity-80">{{ company.name }}</span>
                </p>
              </div>
              <button
                @click="close"
                class="p-1.5 rounded-lg hover:bg-white/10 opacity-50 hover:opacity-100 transition"
              >
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form @submit.prevent="handleSubmit" class="p-6 space-y-5">
              <!-- Plan Selection -->
              <div>
                <label class="field-label">Subscription Plan</label>
                <div class="grid grid-cols-3 gap-2">
                  <button
                    v-for="p in planOptions"
                    :key="p.value"
                    type="button"
                    @click="onPlanSelect(p.value)"
                    class="py-3 rounded-xl border text-center transition-all duration-200"
                    :class="
                      form.plan === p.value
                        ? 'border-violet-500/60 bg-violet-500/15 text-white'
                        : 'border-white/10 bg-white/[0.03] text-white/40 hover:text-white/70 hover:border-white/20'
                    "
                  >
                    <p class="text-sm font-semibold">{{ p.label }}</p>
                    <p class="text-[10px] mt-0.5 opacity-60">{{ p.desc }}</p>
                  </button>
                </div>
              </div>

              <!-- Quota Limits (read-only, from Plan Management) -->
              <div class="rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden">
                <div class="px-4 py-3 border-b border-white/[0.06] bg-white/[0.02] flex items-center justify-between">
                  <div>
                    <p class="text-xs font-semibold">Plan Quota Limits</p>
                    <p class="text-[10px] opacity-30 mt-0.5">Managed via Super Settings → Plan Management</p>
                  </div>
                  <span class="text-[9px] px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20 font-medium">
                    Read-only
                  </span>
                </div>
                <div class="p-4 grid grid-cols-3 gap-3">
                  <div class="text-center">
                    <p class="text-[10px] opacity-40 mb-1">Max Employees</p>
                    <p class="text-lg font-bold text-violet-300">{{ form.max_employees }}</p>
                  </div>
                  <div class="text-center">
                    <p class="text-[10px] opacity-40 mb-1">Max Locations</p>
                    <p class="text-lg font-bold text-violet-300">{{ form.max_locations }}</p>
                  </div>
                  <div class="text-center">
                    <p class="text-[10px] opacity-40 mb-1">Max Departments</p>
                    <p class="text-lg font-bold text-violet-300">{{ form.max_departments }}</p>
                  </div>
                </div>
              </div>

              <!-- Expiry -->
              <div>
                <label class="field-label">Plan Expiry Date</label>
                <input v-model="form.plan_expires_at" type="date" class="field" />
                <p class="text-[10px] opacity-30 mt-1">Leave empty for no expiration</p>
              </div>

              <!-- Current Usage Info -->
              <div v-if="company" class="rounded-xl bg-white/[0.03] border border-white/[0.06] px-4 py-3">
                <p class="text-[10px] font-semibold opacity-40 uppercase tracking-widest mb-2">Current Usage</p>
                <div class="flex items-center gap-4 text-xs">
                  <div class="flex items-center gap-1.5">
                    <span class="opacity-40">Employees:</span>
                    <span class="font-bold">{{ company.employees_count ?? 0 }}</span>
                    <span class="opacity-30">/ {{ form.max_employees }}</span>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <span class="opacity-40">Locations:</span>
                    <span class="font-bold">{{ company.locations?.length ?? 0 }}</span>
                    <span class="opacity-30">/ {{ form.max_locations }}</span>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <span class="opacity-40">Depts:</span>
                    <span class="font-bold">{{ company.departments?.length ?? 0 }}</span>
                    <span class="opacity-30">/ {{ form.max_departments }}</span>
                  </div>
                </div>
              </div>

              <!-- Error -->
              <p
                v-if="error"
                class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5"
              >
                {{ error }}
              </p>

              <!-- Actions -->
              <div class="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  @click="close"
                  class="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  :disabled="loading"
                  class="px-5 py-2 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition disabled:opacity-40"
                >
                  {{ loading ? 'Saving…' : 'Update Plan' }}
                </button>
              </div>
            </form>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { companiesAPI } from '@/api/superadmin/companies.api'
import { plansAPI } from '@/api/superadmin/settings.api'
import type { Company, CompanyPlan } from '@/api/superadmin/companies.api'

const props = defineProps<{
  modelValue: boolean
  company?: Company | null
}>()
const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'saved'): void
}>()

type PlanLimits = { max_employees: number; max_locations: number; max_departments: number }

const FALLBACK_DEFAULTS: Record<CompanyPlan, PlanLimits> = {
  free: { max_employees: 20, max_locations: 1, max_departments: 3 },
  pro: { max_employees: 100, max_locations: 5, max_departments: 20 },
  enterprise: { max_employees: 10000, max_locations: 100, max_departments: 100 },
}

// Live plan features fetched from API
const planDefaults = ref<Record<CompanyPlan, PlanLimits>>({ ...FALLBACK_DEFAULTS })

async function fetchLivePlanFeatures() {
  try {
    const res = await plansAPI.list()
    const livePlans = res.data.plans ?? res.data
    if (Array.isArray(livePlans)) {
      const updated: Record<string, PlanLimits> = {}
      for (const p of livePlans) {
        updated[p.plan] = {
          max_employees: p.features.max_employees ?? FALLBACK_DEFAULTS[p.plan as CompanyPlan]?.max_employees ?? 20,
          max_locations: p.features.max_locations ?? FALLBACK_DEFAULTS[p.plan as CompanyPlan]?.max_locations ?? 3,
          max_departments: p.features.max_departments ?? FALLBACK_DEFAULTS[p.plan as CompanyPlan]?.max_departments ?? 3,
        }
      }
      planDefaults.value = updated as Record<CompanyPlan, PlanLimits>
    }
  } catch {
    // Silently fall back to hardcoded defaults
  }
}

const planOptions = computed(() => [
  { value: 'free' as CompanyPlan, label: 'Free', desc: `≤${planDefaults.value.free?.max_employees ?? 20} emp` },
  { value: 'pro' as CompanyPlan, label: 'Pro', desc: `≤${planDefaults.value.pro?.max_employees ?? 100} emp` },
  { value: 'enterprise' as CompanyPlan, label: 'Enterprise', desc: 'Unlimited' },
])

const loading = ref(false)
const error = ref<string | null>(null)
const form = ref({
  plan: 'free' as CompanyPlan,
  max_employees: 20,
  max_locations: 3,
  max_departments: 3,
  plan_expires_at: '',
})

function onPlanSelect(plan: CompanyPlan) {
  form.value.plan = plan
  // Auto-fill with live plan defaults
  const defaults = planDefaults.value[plan]
  if (defaults) {
    form.value.max_employees = defaults.max_employees
    form.value.max_locations = defaults.max_locations
    form.value.max_departments = defaults.max_departments
  }
}

watch(
  () => props.modelValue,
  async (open) => {
    if (!open) return
    // Fetch live plan features FIRST, then populate form
    await fetchLivePlanFeatures()
    const c = props.company
    if (!c) return
    form.value.plan = c.plan
    form.value.max_employees = c.max_employees ?? planDefaults.value[c.plan]?.max_employees ?? 20
    form.value.max_locations = c.max_locations ?? planDefaults.value[c.plan]?.max_locations ?? 3
    form.value.max_departments = c.max_departments ?? planDefaults.value[c.plan]?.max_departments ?? 3
    form.value.plan_expires_at = c.plan_expires_at ? c.plan_expires_at.slice(0, 10) : ''
    error.value = null
  },
)

watch(
  () => props.company,
  (c) => {
    if (c) {
      form.value.plan = c.plan
      form.value.max_employees = c.max_employees ?? planDefaults.value[c.plan]?.max_employees ?? 20
      form.value.max_locations = c.max_locations ?? planDefaults.value[c.plan]?.max_locations ?? 3
      form.value.max_departments = c.max_departments ?? planDefaults.value[c.plan]?.max_departments ?? 3
      form.value.plan_expires_at = c.plan_expires_at ? c.plan_expires_at.slice(0, 10) : ''
    }
  },
  { immediate: true },
)

async function handleSubmit() {
  if (!props.company) return
  loading.value = true
  error.value = null
  try {
    await companiesAPI.updatePlan(props.company.id, {
      plan: form.value.plan,
      max_employees: form.value.max_employees,
      max_locations: form.value.max_locations,
      max_departments: form.value.max_departments,
      plan_expires_at: form.value.plan_expires_at || undefined,
    })
    emit('saved')
    close()
  } catch (e: unknown) {
    error.value =
      (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
  } finally {
    loading.value = false
  }
}

function close() {
  emit('update:modelValue', false)
  error.value = null
}
</script>

<style scoped>
.field-label {
  display: block;
  font-size: 0.7rem;
  font-weight: 600;
  opacity: 0.5;
  margin-bottom: 0.375rem;
}
.field {
  width: 100%;
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 0.75rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  transition: all 0.2s ease;
  background-color: rgb(255 255 255 / 0.06);
  color: inherit;
}
.field:focus {
  outline: none;
  border-color: rgb(167 139 250 / 0.5);
  background-color: rgb(255 255 255 / 0.08);
}
.field::placeholder { opacity: 0.3; }
.field[type='date']::-webkit-calendar-picker-indicator {
  filter: invert(0.5);
  cursor: pointer;
}
</style>
