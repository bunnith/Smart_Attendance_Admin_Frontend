import type { Router } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { useMaintenanceStore } from '@/stores/maintenance.store'

export function setupGuards(router: Router) {
  router.beforeEach(async (to, _from, next) => {
    const authStore = useAuthStore()
    const maintenanceStore = useMaintenanceStore()

    // Restore session on page load
    if (!authStore.user && authStore.token) {
      await authStore.fetchUser()
    }

    const isAuthenticated = authStore.isAuthenticated
    const role = authStore.user?.role
    const isSuperAdmin = role === 'super_admin' || role === 'superadmin'
    const isAdmin = role === 'admin'

    // Allow access to maintenance page without checks
    if (to.name === 'maintenance') {
      // If maintenance is not active, redirect away
      if (!maintenanceStore.isActive || maintenanceStore.isReadOnly) {
        if (isSuperAdmin) return next('/superadmin/dashboard')
        if (isAdmin) return next('/dashboard')
        return next('/login')
      }
      return next()
    }

    // Already logged in, trying to visit login/auth pages
    if (isAuthenticated && to.meta.layout === 'auth') {
      if (isSuperAdmin) return next('/superadmin/dashboard')
      return next('/dashboard')
    }

    // Route requires authentication
    if (to.meta.requiresAuth && !isAuthenticated) {
      return next('/login')
    }

    if (to.meta.requiresAuth && isAuthenticated) {
      const requiredRole = to.meta.role as string | undefined

      // Super admin trying to access admin-only routes
      if (requiredRole === 'admin' && isSuperAdmin) {
        return next('/superadmin/dashboard')
      }

      // Admin trying to access super admin routes
      if (requiredRole === 'super_admin' && isAdmin) {
        return next('/dashboard')
      }

      // Super admin landed on /dashboard — redirect to superadmin area
      if (isSuperAdmin && to.path === '/dashboard') {
        return next('/superadmin/dashboard')
      }

      // Super admin landed on /profile — redirect to superadmin profile
      if (isSuperAdmin && to.path === '/profile') {
        return next('/superadmin/profile')
      }

      // Super admin landed on /documentation — redirect to superadmin docs
      if (isSuperAdmin && to.path === '/documentation') {
        return next('/superadmin/docs')
      }

      // Check maintenance mode for company admins (not super admin)
      // Super admin is never blocked
      if (!isSuperAdmin && maintenanceStore.isActive && !maintenanceStore.isReadOnly) {
        // Full maintenance block - redirect to maintenance page
        return next('/maintenance')
      }
    }

    next()
  })
}
