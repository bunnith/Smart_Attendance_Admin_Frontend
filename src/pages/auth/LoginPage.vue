<template>
  <div
    class="min-h-screen flex items-center justify-center px-6 py-12"
    style="z-index: 2; position: relative"
  >
    <div class="w-full max-w-md">
      <div class="glass-card rounded-2xl p-8 auth-card shadow-2xl">
        <!-- Logo -->
        <div class="flex justify-center mb-8">
          <router-link to="/">
            <div
              class="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/40 hover:shadow-blue-500/60 transition-all"
            >
              <svg
                class="w-8 h-8 text-white"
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
            </div>
          </router-link>
        </div>

        <h2 class="text-3xl font-bold text-center mb-2 text-white">Sign In</h2>
        <p class="text-sm text-white/50 text-center mb-8">
          Welcome back! Please sign in to continue.
        </p>

        <!-- Login Form -->
        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="block text-sm font-semibold mb-2 text-white/90">Email Address</label>
            <input
              v-model="form.email"
              type="email"
              required
              class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all backdrop-blur-sm"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold mb-2 text-white/90">Password</label>
            <input
              v-model="form.password"
              type="password"
              required
              class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all backdrop-blur-sm"
              placeholder="••••••••"
            />
          </div>

          <div class="flex items-center justify-between pt-2">
            <label
              class="flex items-center gap-2 text-sm text-white/70 hover:text-white/90 cursor-pointer transition-colors"
            >
              <input
                v-model="form.remember"
                type="checkbox"
                class="rounded w-4 h-4 bg-white/10 border border-white/20"
              />
              <span>Remember me</span>
            </label>
            <router-link
              to="/forgot-password"
              class="text-sm text-blue-300 hover:text-blue-200 transition-colors"
            >
              Forgot password?
            </router-link>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-blue-600/40 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ loading ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>

        <!-- Divider -->
        <div class="relative mt-6 mb-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-white/10"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-gradient-to-b from-slate-900 to-slate-900/50 text-white/50"
              >or</span
            >
          </div>
        </div>

        <!-- Sign Up Link -->
        <p class="text-sm text-center text-white/70">
          Don't have an account?
          <router-link
            to="/register"
            class="text-blue-300 font-semibold hover:text-blue-200 transition-colors"
          >
            Create one
          </router-link>
        </p>
      </div>

      <!-- Footer Link -->
      <p class="text-center mt-6 text-xs text-white/40">
        By signing in, you agree to our
        <router-link to="/terms" class="text-blue-300/60 hover:text-blue-300 transition-colors">
          Terms
        </router-link>
        and
        <router-link to="/privacy" class="text-blue-300/60 hover:text-blue-300 transition-colors">
          Privacy Policy
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const router = useRouter()
const authStore = useAuthStore()
const loading = ref(false)
const form = reactive({ email: 'bunnithafk@gmail.com', password: '', remember: false })

async function handleLogin() {
  loading.value = true
  try {
    const response = await authStore.login(form.email, form.password)

    // Check if 2FA is required
    if (response?.two_factor) {
      // Store credentials temporarily for the 2FA challenge page
      sessionStorage.setItem('2fa_email', form.email)
      sessionStorage.setItem('2fa_password', form.password)
      router.push({ name: 'two-factor-challenge' })
      return
    }

    router.push('/dashboard')
  } catch (error) {
    console.error('Login failed:', error)
    alert('Invalid credentials. Please try again.')
  } finally {
    loading.value = false
  }
}
</script>
