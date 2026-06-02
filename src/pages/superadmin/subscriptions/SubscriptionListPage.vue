<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between flex-wrap gap-3">
      <div>
        <h1 class="text-2xl font-bold">Subscriptions & Billing</h1>
        <p class="text-sm opacity-40 mt-0.5">Manage company subscriptions and invoices</p>
      </div>
    </div>

    <!-- Tabs -->
    <div class="flex gap-1 bg-white/[0.03] p-1 rounded-xl w-fit border border-white/10">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        @click="activeTab = tab.key"
        class="px-4 py-2 rounded-lg text-sm font-medium transition"
        :class="activeTab === tab.key ? 'bg-violet-500/20 text-violet-300 shadow' : 'opacity-50 hover:opacity-80'"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Subscriptions Tab -->
    <template v-if="activeTab === 'subscriptions'">
      <div class="flex items-center gap-2">
        <select
          v-model="subFilter"
          @change="fetchSubscriptions"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50"
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="trialing">Trialing</option>
          <option value="expired">Expired</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <button
          @click="showCreateSub = true"
          class="px-4 py-2 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition"
        >
          + New Subscription
        </button>
      </div>

      <div v-if="subsLoading" class="flex items-center justify-center py-12">
        <div class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"></div>
      </div>

      <div v-else-if="subscriptions.length" class="glass-card rounded-2xl overflow-hidden">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10">
              <th class="text-left px-4 py-3 opacity-40 font-medium">Company</th>
              <th class="text-left px-4 py-3 opacity-40 font-medium">Plan</th>
              <th class="text-left px-4 py-3 opacity-40 font-medium">Price</th>
              <th class="text-left px-4 py-3 opacity-40 font-medium">Status</th>
              <th class="text-left px-4 py-3 opacity-40 font-medium">Period End</th>
              <th class="text-right px-4 py-3 opacity-40 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="sub in subscriptions" :key="sub.id" class="border-b border-white/[0.05] hover:bg-white/[0.02]">
              <td class="px-4 py-3 font-medium">{{ sub.company?.name ?? '—' }}</td>
              <td class="px-4 py-3">
                <span class="text-xs px-2 py-0.5 rounded-full border capitalize"
                  :class="{
                    'bg-emerald-500/15 text-emerald-300 border-emerald-500/30': sub.plan === 'free',
                    'bg-violet-500/15 text-violet-300 border-violet-500/30': sub.plan === 'pro',
                    'bg-amber-500/15 text-amber-300 border-amber-500/30': sub.plan === 'enterprise',
                  }"
                >{{ sub.plan }}</span>
              </td>
              <td class="px-4 py-3">${{ sub.price }}/{{ sub.billing_cycle === 'annual' ? 'yr' : 'mo' }}</td>
              <td class="px-4 py-3">
                <span class="text-xs px-2 py-0.5 rounded-full border"
                  :class="{
                    'bg-emerald-500/15 text-emerald-300 border-emerald-500/30': sub.status === 'active',
                    'bg-blue-500/15 text-blue-300 border-blue-500/30': sub.status === 'trialing',
                    'bg-red-500/15 text-red-300 border-red-500/30': sub.status === 'expired' || sub.status === 'cancelled',
                    'bg-amber-500/15 text-amber-300 border-amber-500/30': sub.status === 'past_due',
                  }"
                >{{ sub.status }}</span>
              </td>
              <td class="px-4 py-3 text-xs opacity-50">
                {{ sub.current_period_end ? new Date(sub.current_period_end).toLocaleDateString() : '—' }}
              </td>
              <td class="px-4 py-3 text-right">
                <div class="flex items-center justify-end gap-1">
                  <button
                    v-if="sub.status === 'active' || sub.status === 'trialing'"
                    @click="doRenew(sub)"
                    class="text-xs px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 transition"
                  >Renew</button>
                  <button
                    v-if="sub.status === 'active' || sub.status === 'trialing'"
                    @click="doCancel(sub)"
                    class="text-xs px-2.5 py-1 rounded-lg bg-red-500/15 text-red-300 hover:bg-red-500/25 transition"
                  >Cancel</button>
                  <button
                    v-if="sub.status === 'expired' || sub.status === 'cancelled'"
                    @click="doRenew(sub)"
                    class="text-xs px-2.5 py-1 rounded-lg bg-violet-500/15 text-violet-300 hover:bg-violet-500/25 transition"
                  >Reactivate</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="glass-card rounded-2xl p-12 text-center opacity-30">No subscriptions found</div>
    </template>

    <!-- Invoices Tab -->
    <template v-if="activeTab === 'invoices'">
      <div class="flex items-center gap-2">
        <select
          v-model="invFilter"
          @change="fetchInvoices"
          class="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50"
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
        </select>
        <button
          @click="showCreateInv = true"
          class="px-4 py-2 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition"
        >
          + New Invoice
        </button>
      </div>

      <div v-if="invLoading" class="flex items-center justify-center py-12">
        <div class="w-8 h-8 border-2 border-violet-400/40 border-t-violet-400 rounded-full animate-spin"></div>
      </div>

      <div v-else-if="invoices.length" class="glass-card rounded-2xl overflow-hidden">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10">
              <th class="text-left px-4 py-3 opacity-40 font-medium">Invoice #</th>
              <th class="text-left px-4 py-3 opacity-40 font-medium">Company</th>
              <th class="text-left px-4 py-3 opacity-40 font-medium">Amount</th>
              <th class="text-left px-4 py-3 opacity-40 font-medium">Status</th>
              <th class="text-left px-4 py-3 opacity-40 font-medium">Due</th>
              <th class="text-right px-4 py-3 opacity-40 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="inv in invoices" :key="inv.id" class="border-b border-white/[0.05] hover:bg-white/[0.02]">
              <td class="px-4 py-3 font-mono text-xs">{{ inv.invoice_number }}</td>
              <td class="px-4 py-3">{{ inv.company?.name ?? '—' }}</td>
              <td class="px-4 py-3 font-medium">${{ inv.amount }}</td>
              <td class="px-4 py-3">
                <span class="text-xs px-2 py-0.5 rounded-full border"
                  :class="{
                    'bg-emerald-500/15 text-emerald-300 border-emerald-500/30': inv.status === 'paid',
                    'bg-amber-500/15 text-amber-300 border-amber-500/30': inv.status === 'pending',
                    'bg-red-500/15 text-red-300 border-red-500/30': inv.status === 'overdue',
                  }"
                >{{ inv.status }}</span>
              </td>
              <td class="px-4 py-3 text-xs opacity-50">{{ inv.due_at ? new Date(inv.due_at).toLocaleDateString() : '—' }}</td>
              <td class="px-4 py-3 text-right">
                <button
                  v-if="inv.status === 'pending'"
                  @click="doMarkPaid(inv)"
                  class="text-xs px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 transition"
                >Mark Paid</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="glass-card rounded-2xl p-12 text-center opacity-30">No invoices found</div>
    </template>

    <!-- Success / Error Messages -->
    <p v-if="successMsg" class="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5">{{ successMsg }}</p>
    <p v-if="error" class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5">{{ error }}</p>

    <!-- Create Subscription Modal -->
    <teleport to="body">
      <div v-if="showCreateSub" class="fixed inset-0 z-50 flex items-center justify-center p-4" @click.self="showCreateSub = false">
        <div class="fixed inset-0 bg-black/60 backdrop-blur-sm"></div>
        <div class="relative glass-card rounded-2xl p-6 w-full max-w-md space-y-4 z-10">
          <h3 class="text-lg font-bold">New Subscription</h3>
          <div class="space-y-3">
            <div>
              <label class="block text-xs opacity-40 mb-1">Company ID</label>
              <input v-model.number="newSub.company_id" type="number" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs opacity-40 mb-1">Plan</label>
                <select v-model="newSub.plan" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50">
                  <option value="free">Free</option>
                  <option value="pro">Pro</option>
                  <option value="enterprise">Enterprise</option>
                </select>
              </div>
              <div>
                <label class="block text-xs opacity-40 mb-1">Price ($)</label>
                <input v-model.number="newSub.price" type="number" min="0" step="0.01" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50" />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs opacity-40 mb-1">Billing Cycle</label>
                <select v-model="newSub.billing_cycle" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50">
                  <option value="monthly">Monthly</option>
                  <option value="annual">Annual</option>
                </select>
              </div>
              <div>
                <label class="block text-xs opacity-40 mb-1">Period (months)</label>
                <input v-model.number="newSub.period_months" type="number" min="1" max="36" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50" />
              </div>
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button @click="showCreateSub = false" class="px-4 py-2 rounded-xl text-sm bg-white/5 hover:bg-white/10 border border-white/10 transition">Cancel</button>
            <button @click="createSubscription" :disabled="saving" class="px-4 py-2 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition disabled:opacity-40">
              {{ saving ? 'Creating…' : 'Create' }}
            </button>
          </div>
        </div>
      </div>
    </teleport>

    <!-- Create Invoice Modal -->
    <teleport to="body">
      <div v-if="showCreateInv" class="fixed inset-0 z-50 flex items-center justify-center p-4" @click.self="showCreateInv = false">
        <div class="fixed inset-0 bg-black/60 backdrop-blur-sm"></div>
        <div class="relative glass-card rounded-2xl p-6 w-full max-w-md space-y-4 z-10">
          <h3 class="text-lg font-bold">New Invoice</h3>
          <div class="space-y-3">
            <div>
              <label class="block text-xs opacity-40 mb-1">Company ID</label>
              <input v-model.number="newInv.company_id" type="number" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs opacity-40 mb-1">Amount ($)</label>
                <input v-model.number="newInv.amount" type="number" min="0" step="0.01" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50" />
              </div>
              <div>
                <label class="block text-xs opacity-40 mb-1">Due Date</label>
                <input v-model="newInv.due_at" type="date" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50" />
              </div>
            </div>
            <div>
              <label class="block text-xs opacity-40 mb-1">Description</label>
              <input v-model="newInv.description" type="text" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50" placeholder="e.g. Pro plan — May 2026" />
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button @click="showCreateInv = false" class="px-4 py-2 rounded-xl text-sm bg-white/5 hover:bg-white/10 border border-white/10 transition">Cancel</button>
            <button @click="createInvoice" :disabled="saving" class="px-4 py-2 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition disabled:opacity-40">
              {{ saving ? 'Creating…' : 'Create Invoice' }}
            </button>
          </div>
        </div>
      </div>
    </teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { subscriptionsAPI, type SubscriptionData, type InvoiceData } from '@/api/superadmin/subscriptions.api'

const tabs = [
  { key: 'subscriptions', label: 'Subscriptions' },
  { key: 'invoices', label: 'Invoices' },
]
const activeTab = ref('subscriptions')

// Subscriptions
const subscriptions = ref<SubscriptionData[]>([])
const subsLoading = ref(false)
const subFilter = ref('')

// Invoices
const invoices = ref<InvoiceData[]>([])
const invLoading = ref(false)
const invFilter = ref('')

// Shared
const saving = ref(false)
const error = ref('')
const successMsg = ref('')
const showCreateSub = ref(false)
const showCreateInv = ref(false)

const newSub = ref({ company_id: 0, plan: 'pro', price: 0, billing_cycle: 'monthly', period_months: 1 })
const newInv = ref({ company_id: 0, amount: 0, due_at: '', description: '' })

async function fetchSubscriptions() {
  subsLoading.value = true
  try {
    const res = await subscriptionsAPI.list({ status: subFilter.value || undefined })
    subscriptions.value = res.data?.data ?? []
  } catch { error.value = 'Failed to load subscriptions' }
  finally { subsLoading.value = false }
}

async function fetchInvoices() {
  invLoading.value = true
  try {
    const res = await subscriptionsAPI.listInvoices({ status: invFilter.value || undefined })
    invoices.value = res.data?.data ?? []
  } catch { error.value = 'Failed to load invoices' }
  finally { invLoading.value = false }
}

async function createSubscription() {
  saving.value = true; error.value = ''
  try {
    await subscriptionsAPI.create(newSub.value)
    showCreateSub.value = false
    successMsg.value = 'Subscription created'
    fetchSubscriptions()
    setTimeout(() => { successMsg.value = '' }, 3000)
  } catch (e: unknown) {
    error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
  } finally { saving.value = false }
}

async function createInvoice() {
  saving.value = true; error.value = ''
  try {
    await subscriptionsAPI.createInvoice(newInv.value)
    showCreateInv.value = false
    successMsg.value = 'Invoice created'
    fetchInvoices()
    setTimeout(() => { successMsg.value = '' }, 3000)
  } catch (e: unknown) {
    error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
  } finally { saving.value = false }
}

async function doRenew(sub: SubscriptionData) {
  saving.value = true; error.value = ''
  try {
    await subscriptionsAPI.renew(sub.id)
    successMsg.value = 'Subscription renewed'
    fetchSubscriptions()
    setTimeout(() => { successMsg.value = '' }, 3000)
  } catch (e: unknown) {
    error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
  } finally { saving.value = false }
}

async function doCancel(sub: SubscriptionData) {
  if (!confirm(`Cancel subscription for ${sub.company?.name ?? 'this company'}?`)) return
  saving.value = true; error.value = ''
  try {
    await subscriptionsAPI.cancel(sub.id, 'Cancelled by Super Admin')
    successMsg.value = 'Subscription cancelled'
    fetchSubscriptions()
    setTimeout(() => { successMsg.value = '' }, 3000)
  } catch (e: unknown) {
    error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
  } finally { saving.value = false }
}

async function doMarkPaid(inv: InvoiceData) {
  saving.value = true; error.value = ''
  try {
    await subscriptionsAPI.markInvoicePaid(inv.id, { payment_method: 'manual' })
    successMsg.value = `Invoice ${inv.invoice_number} marked as paid`
    fetchInvoices()
    setTimeout(() => { successMsg.value = '' }, 3000)
  } catch (e: unknown) {
    error.value = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed'
  } finally { saving.value = false }
}

onMounted(() => {
  fetchSubscriptions()
  fetchInvoices()
})
</script>
