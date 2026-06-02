import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authAPI } from '@/api/auth.api'
import { disconnectEcho, updateEchoToken } from '@/services/echo'

export interface AuthUser {
  id: number
  name: string
  email: string
  role: 'user' | 'admin' | 'super_admin' | 'superadmin' | 'hr' | 'employee'
  company: string
  company_id?: number
  profilePhoto?: string | null
  emailVerified: boolean
  twoFactorEnabled: boolean
  createdAt: string | null
  totalUsers?: number
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(null)
  const token = ref<string | null>(localStorage.getItem('auth_token'))
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function login(email: string, password: string) {
    loading.value = true
    error.value = null
    try {
      const deviceUuid = localStorage.getItem('device_uuid') || crypto.randomUUID()
      localStorage.setItem('device_uuid', deviceUuid)
      const response = await authAPI.login({ email, password, device_uuid: deviceUuid, device_name: navigator.userAgent.slice(0, 50), os: 'web' })

      // If 2FA is required, return the response without setting auth state
      if (response.data.two_factor) {
        return response.data
      }

      const { user: userData, token: authToken } = response.data

      token.value = authToken
      localStorage.setItem('auth_token', authToken)
      updateEchoToken(authToken)

      user.value = {
        id: userData.id,
        name: userData.name,
        email: userData.email,
        role: userData.role as AuthUser['role'],
        company: (userData.company?.name as string) || '',
        company_id: userData.company_id,
        profilePhoto: userData.profile_photo,
        emailVerified: !!userData.email_verified_at,
        twoFactorEnabled: !!userData.two_factor_enabled,
        createdAt: userData.created_at || null,
        totalUsers: userData.total_users ?? 0,
      }

      return response.data
    } catch (err: unknown) {
      error.value = (err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Login failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchUser() {
    if (!token.value) return

    loading.value = true
    try {
      updateEchoToken(token.value)
      const response = await authAPI.me()
      const userData = response.data

      user.value = {
        id: userData.id,
        name: userData.name,
        email: userData.email,
        role: userData.role as AuthUser['role'],
        company: (userData.company?.name as string) || '',
        company_id: userData.company_id,
        profilePhoto: userData.profile_photo,
        emailVerified: !!userData.email_verified_at,
        twoFactorEnabled: !!userData.two_factor_enabled,
        createdAt: userData.created_at || null,
        totalUsers: userData.total_users ?? 0,
      }
    } catch (err: unknown) {
      error.value = (err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Failed to fetch user'
      logout()
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    try {
      await authAPI.logout()
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      disconnectEcho()
      token.value = null
      user.value = null
      localStorage.removeItem('auth_token')
    }
  }

  function setUser(data: Partial<AuthUser>) {
    if (user.value) {
      Object.assign(user.value, data)
    } else {
      user.value = {
        id: data.id ?? 0,
        name: data.name ?? '',
        email: data.email ?? '',
        role: data.role ?? 'employee',
        company: data.company ?? '',
        company_id: data.company_id,
        profilePhoto: data.profilePhoto ?? null,
        emailVerified: data.emailVerified ?? false,
        twoFactorEnabled: data.twoFactorEnabled ?? false,
        createdAt: data.createdAt ?? null,
      } as AuthUser
    }
  }

  function setToken(newToken: string) {
    token.value = newToken
    localStorage.setItem('auth_token', newToken)
    updateEchoToken(newToken)
  }

  return {
    user,
    token,
    isAuthenticated,
    loading,
    error,
    login,
    logout,
    setUser,
    setToken,
    fetchUser,
  }
})
