<template>
  <div class="w-full max-w-lg mx-auto px-4 py-8">
    <div class="glass-card rounded-2xl p-8 space-y-6">
      <!-- Logo -->
      <div class="text-center">
        <div class="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/25 mb-4">
          <svg class="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
          </svg>
        </div>
        <h1 class="text-2xl font-bold">Register Your Company</h1>
        <p class="text-sm opacity-40 mt-1">Start your free trial — no credit card required</p>
      </div>

      <!-- Success State -->
      <div v-if="submitted" class="text-center space-y-4 py-6">
        <div class="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 flex items-center justify-center">
          <svg class="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        </div>
        <h2 class="text-xl font-bold text-emerald-400">Registration Submitted!</h2>
        <p class="text-sm opacity-50">Your company registration has been submitted for review. You will receive an email once your account is approved.</p>
        <router-link to="/login" class="inline-block px-6 py-2.5 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition mt-4">
          Back to Login
        </router-link>
      </div>

      <!-- Registration Form -->
      <form v-else @submit.prevent="handleSubmit" class="space-y-5">
        <!-- Step Indicator -->
        <div class="flex items-center gap-2 justify-center mb-2">
          <button
            v-for="s in 3"
            :key="s"
            type="button"
            @click="step >= s && (step = s)"
            class="w-8 h-8 rounded-full text-xs font-bold transition flex items-center justify-center"
            :class="step === s ? 'bg-violet-500/30 text-violet-300 border border-violet-500/40' : step > s ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-white/30'"
          >
            <svg v-if="step > s" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
            <span v-else>{{ s }}</span>
          </button>
        </div>

        <!-- Step 1: Company Info -->
        <template v-if="step === 1">
          <p class="text-xs font-semibold uppercase tracking-wider opacity-40 mb-3">Company Information</p>
          <div class="space-y-3">
            <div>
              <label class="block text-xs opacity-50 mb-1">Company Name *</label>
              <input v-model="form.company_name" type="text" required class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 transition" placeholder="Acme Corp" />
            </div>
            <div>
              <label class="block text-xs opacity-50 mb-1">Company Address</label>
              <input v-model="form.company_address" type="text" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 transition" placeholder="123 Main St, City" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs opacity-50 mb-1">Contact Email *</label>
                <input v-model="form.contact_email" type="email" required class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 transition" placeholder="info@company.com" />
              </div>
              <div>
                <label class="block text-xs opacity-50 mb-1">Contact Phone</label>
                <input v-model="form.contact_phone" type="text" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 transition" placeholder="+855 12 345 678" />
              </div>
            </div>
            <div>
              <label class="block text-xs opacity-50 mb-1">Business Description</label>
              <textarea v-model="form.business_description" rows="2" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 transition resize-none" placeholder="Brief description of your business..."></textarea>
            </div>
            <div>
              <label class="block text-xs opacity-50 mb-1">Estimated Employees</label>
              <input v-model.number="form.estimated_employees" type="number" min="1" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 transition" placeholder="10" />
            </div>
          </div>
          <button type="button" @click="step = 2" class="w-full py-2.5 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition">Next →</button>
        </template>

        <!-- Step 2: Admin Account -->
        <template v-if="step === 2">
          <p class="text-xs font-semibold uppercase tracking-wider opacity-40 mb-3">Admin Account</p>
          <div class="space-y-3">
            <div>
              <label class="block text-xs opacity-50 mb-1">Admin Name *</label>
              <input v-model="form.admin_name" type="text" required class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 transition" placeholder="John Doe" />
            </div>
            <div>
              <label class="block text-xs opacity-50 mb-1">Admin Email *</label>
              <input v-model="form.admin_email" type="email" required class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 transition" placeholder="admin@company.com" />
            </div>
            <div>
              <label class="block text-xs opacity-50 mb-1">Password *</label>
              <input v-model="form.admin_password" type="password" required minlength="8" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 transition" placeholder="Min 8 characters" />
            </div>
            <div>
              <label class="block text-xs opacity-50 mb-1">Confirm Password *</label>
              <input v-model="form.admin_password_confirmation" type="password" required class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 transition" placeholder="Repeat password" />
            </div>
          </div>
          <div class="flex gap-2">
            <button type="button" @click="step = 1" class="flex-1 py-2.5 rounded-xl text-sm bg-white/5 hover:bg-white/10 border border-white/10 transition">← Back</button>
            <button type="button" @click="step = 3" class="flex-1 py-2.5 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition">Next →</button>
          </div>
        </template>

        <!-- Step 3: Plan Selection -->
        <template v-if="step === 3">
          <p class="text-xs font-semibold uppercase tracking-wider opacity-40 mb-3">Choose a Plan</p>
          <div class="space-y-3">
            <div
              v-for="plan in plans"
              :key="plan.value"
              @click="form.plan = plan.value"
              class="p-4 rounded-xl border cursor-pointer transition"
              :class="form.plan === plan.value
                ? 'bg-violet-500/10 border-violet-500/40'
                : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05]'"
            >
              <div class="flex items-center justify-between">
                <div>
                  <p class="font-bold">{{ plan.label }}</p>
                  <p class="text-xs opacity-40 mt-0.5">{{ plan.description }}</p>
                </div>
                <div
                  class="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                  :class="form.plan === plan.value ? 'border-violet-400' : 'border-white/20'"
                >
                  <div v-if="form.plan === plan.value" class="w-2.5 h-2.5 rounded-full bg-violet-400"></div>
                </div>
              </div>
            </div>
          </div>

          <p v-if="error" class="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{{ error }}</p>

          <div class="flex gap-2">
            <button type="button" @click="step = 2" class="flex-1 py-2.5 rounded-xl text-sm bg-white/5 hover:bg-white/10 border border-white/10 transition">← Back</button>
            <button type="submit" :disabled="submitting" class="flex-1 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-500/30 to-purple-500/30 hover:from-violet-500/40 hover:to-purple-500/40 text-violet-300 border border-violet-500/30 transition disabled:opacity-40">
              {{ submitting ? 'Submitting…' : 'Submit Registration' }}
            </button>
          </div>
        </template>
      </form>

      <!-- Login Link -->
      <div v-if="!submitted" class="text-center pt-2">
        <p class="text-sm opacity-40">
          Already have an account?
          <router-link to="/login" class="text-violet-400 hover:text-violet-300 font-medium transition">Sign in</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import api from '@/api/axios'

const step = ref(1)
const submitting = ref(false)
const submitted = ref(false)
const error = ref('')

const form = ref({
  company_name: '',
  company_address: '',
  contact_email: '',
  contact_phone: '',
  admin_name: '',
  admin_email: '',
  admin_password: '',
  admin_password_confirmation: '',
  plan: 'free',
  business_description: '',
  estimated_employees: null as number | null,
})

const plans = [
  { value: 'free', label: 'Free', description: 'Up to 20 employees, basic features' },
  { value: 'pro', label: 'Pro', description: 'Up to 100 employees, payroll, performance, GPS+WiFi' },
  { value: 'enterprise', label: 'Enterprise', description: 'Unlimited, custom branding, priority support' },
]

async function handleSubmit() {
  error.value = ''
  if (form.value.admin_password !== form.value.admin_password_confirmation) {
    error.value = 'Passwords do not match'
    return
  }
  submitting.value = true
  try {
    await api.post('/register-company', form.value)
    submitted.value = true
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string; errors?: Record<string, string[]> } } }
    if (err.response?.data?.errors) {
      const firstKey = Object.keys(err.response.data.errors)[0]
      error.value = err.response.data.errors[firstKey]?.[0] ?? 'Validation error'
    } else {
      error.value = err.response?.data?.message ?? 'Registration failed. Please try again.'
    }
  } finally {
    submitting.value = false
  }
}
</script>
