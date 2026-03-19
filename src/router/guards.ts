import type { Router } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const authRoutes = ['login', 'register', 'forgot-password', 'reset-password']
const guestRoutes = ['landing', 'terms', 'privacy', ...authRoutes]

export function setupGuards(router: Router) {
  router.beforeEach(async (to) => {
    const authStore = useAuthStore()

    // If we have a token but no user loaded yet, try to fetch
    if (authStore.token && !authStore.user) {
      try {
        await authStore.fetchUser()
      } catch {
        // Token invalid — clear and continue
      }
    }

    const isAuthenticated = authStore.isAuthenticated
    const isGuestRoute = guestRoutes.includes(to.name as string)
    const isAuthRoute = authRoutes.includes(to.name as string)

    // Authenticated user trying to visit login/register → redirect to dashboard
    if (isAuthenticated && isAuthRoute) {
      return { name: 'dashboard' }
    }

    // Unauthenticated user trying to visit protected route → redirect to login
    if (!isAuthenticated && !isGuestRoute && to.name !== 'two-factor-challenge') {
      return { name: 'login' }
    }
  })
}
