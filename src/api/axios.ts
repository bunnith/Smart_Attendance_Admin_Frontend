import axios from 'axios'
import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/stores/auth.store'
import { useMaintenanceStore } from '@/stores/maintenance.store'
import { useToast } from 'vue-toastification'

// Token refresh state
let isRefreshing = false
let failedQueue: Array<{
  resolve: (token: string) => void
  reject: (error: unknown) => void
}> = []

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token!)
    }
  })
  failedQueue = []
}

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

// Request interceptor - add auth token
api.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore()

    if (typeof FormData !== 'undefined' && config.data instanceof FormData && config.headers) {
      // Let browser/axios generate multipart boundary automatically.
      // Forcing Content-Type can break file uploads.
      const headers = config.headers as {
        delete?: (headerName: string) => void
      } & Record<string, unknown>

      if (typeof headers.delete === 'function') {
        headers.delete('Content-Type')
        headers.delete('content-type')
      } else {
        delete headers['Content-Type']
        delete headers['content-type']
      }
    }

    if (authStore.token) {
      config.headers.Authorization = `Bearer ${authStore.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Response interceptor - handle errors including maintenance mode
api.interceptors.response.use(
  (response) => {
    // Check for maintenance headers on successful responses (admin read-only mode)
    const maintenanceMode = response.headers['x-maintenance-mode']
    if (maintenanceMode === 'read-only') {
      const maintenanceStore = useMaintenanceStore()
      maintenanceStore.setMaintenance({
        isActive: true,
        isReadOnly: true,
        message: response.headers['x-maintenance-message'] || 'System is under maintenance.',
        endAt: response.headers['x-maintenance-end'] || null,
      })
    }
    return response
  },
  async (error) => {
    const url = error.config?.url || ''
    const method = error.config?.method?.toUpperCase() || ''
    const publicRoutes = [
      '/login',
      '/register',
      '/forgot-password',
      '/reset-password',
      '/two-factor-challenge',
      '/maintenance/status',
    ]
    const isPublicRoute = publicRoutes.some((route) => url.endsWith(route))

    // Handle 503 Maintenance Mode
    if (error.response?.status === 503) {
      const data = error.response?.data
      if (data?.status === 'maintenance') {
        const maintenanceStore = useMaintenanceStore()
        const authStore = useAuthStore()
        const toast = useToast()

        maintenanceStore.setMaintenance({
          isActive: true,
          isReadOnly: data.read_only ?? false,
          message: data.message || 'System is under maintenance.',
          endAt: data.maintenance_end || null,
        })

        // If this was a write operation that was blocked, show toast
        const writeOperations = ['POST', 'PUT', 'PATCH', 'DELETE']
        if (writeOperations.includes(method)) {
          toast.warning('Write operations are disabled during maintenance mode', {
            timeout: 4000,
          })
        }

        // If not read-only mode (employee or full block), redirect to maintenance page
        // But only if user is not super admin
        const role = authStore.user?.role
        const isSuperAdmin = role === 'super_admin' || role === 'superadmin'

        if (!data.read_only && !isSuperAdmin) {
          window.location.href = '/maintenance'
        }
      }
    }

    // Handle 401 Unauthorized - attempt token refresh
    if (error.response?.status === 401 && !isPublicRoute) {
      const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

      // Don't retry if this was already a retry or if it's the refresh endpoint itself
      if (originalRequest._retry || url.endsWith('/auth/refresh')) {
        const authStore = useAuthStore()
        authStore.logout()
        window.location.href = '/login'
        return Promise.reject(error)
      }

      // Queue requests while refreshing
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`
            return api(originalRequest)
          })
          .catch((err) => {
            return Promise.reject(err)
          })
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        // Attempt to refresh the token
        const authStore = useAuthStore()
        const response = await api.post<{ token: string }>('/auth/refresh')
        const newToken = response.data.token

        authStore.setToken(newToken)
        processQueue(null, newToken)

        originalRequest.headers.Authorization = `Bearer ${newToken}`
        return api(originalRequest)
      } catch (refreshError) {
        processQueue(refreshError, null)
        const authStore = useAuthStore()
        authStore.logout()
        window.location.href = '/login'
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  },
)

export default api
