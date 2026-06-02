import api from '@/api/axios'

export const settingsApi = {
  // API key
  getApiKey: () => api.get('/settings/api-key'),
  saveApiKey: (payload: { google_fonts_api_key: string }) => api.put('/settings/api-key', payload),
  testApiKey: (payload: { google_fonts_api_key?: string }) =>
    api.post('/settings/api-key/test', payload),

  // Theme
  getTheme: () => api.get('/settings/theme'),
  saveTheme: (payload: Record<string, string | number>) => api.put('/settings/theme', payload),
  resetThemeStyle: (payload: { glass_style: string }) =>
    api.post('/settings/theme/reset-style', payload),

  // Auth style
  getAuthStyle: () => api.get('/settings/auth-style'),
  saveAuthStyle: (payload: Record<string, string | number | null>) =>
    api.put('/settings/auth-style', payload),
  resetAuthStyle: () => api.post('/settings/auth-style/reset'),

  // Branding
  getBranding: () => api.get('/settings/branding'),
  saveBranding: (payload: Record<string, string | boolean | null>) =>
    api.post('/settings/branding', payload),

  // CAPTCHA
  getCaptcha: () => api.get('/settings/captcha'),
  saveCaptcha: (payload: Record<string, string | boolean | null>) => api.put('/settings/captcha', payload),

  // Custom theme
  getCustomTheme: () => api.get('/settings/custom-theme'),
  saveCustomTheme: (payload: Record<string, string | boolean>) =>
    api.put('/settings/custom-theme', payload),
  resetCustomTheme: () => api.post('/settings/custom-theme/reset'),

  // Fonts
  getFonts: () => api.get('/settings/fonts'),
  searchFonts: (q: string, limit = 20) => api.get('/settings/fonts/search', { params: { q, limit } }),
  saveFont: (payload: { font: string }) => api.put('/settings/fonts', payload),
  refreshFontCache: () => api.post('/settings/fonts/refresh-cache'),

  // Footer
  getFooter: () => api.get('/settings/footer'),
  saveFooter: (payload: Record<string, string | boolean | unknown[]>) => api.put('/settings/footer', payload),
  getFooterPlatforms: () => api.get('/settings/footer/platforms'),

  // Sidebar
  getSidebar: () => api.get('/settings/sidebar'),
  saveSidebar: (payload: Record<string, number>) => api.put('/settings/sidebar', payload),
  resetSidebar: () => api.post('/settings/sidebar/reset'),

  // SMTP
  getSmtp: () => api.get('/settings/smtp'),
  saveSmtp: (payload: Record<string, string | number | boolean | null>) => api.put('/settings/smtp', payload),
  sendTestEmail: (payload: { test_email: string }) => api.post('/settings/smtp/test-email', payload),

  // Timezone
  getTimezone: () => api.get('/settings/timezone'),
  saveTimezone: (payload: { timezone: string }) => api.put('/settings/timezone', payload),
  listTimezones: (search?: string) => api.get('/settings/timezone/list', { params: { search } }),

  // Broadcast notifications
  getNotifications: (page = 1) => api.get('/settings/notifications', { params: { page } }),
  sendNotification: (payload: { title: string; message: string; target_role: string }) =>
    api.post('/settings/notifications', payload),
  deleteNotification: (id: number) => api.delete(`/settings/notifications/${id}`),
  getAllowedTargets: () => api.get('/settings/notifications/allowed-targets'),

  // User management
  getUsers: (params?: {
    page?: number
    search?: string
    is_active?: boolean
    verified?: 'verified' | 'unverified'
    sort_by?: 'name' | 'email' | 'created_at'
    sort_dir?: 'asc' | 'desc'
  }) => api.get('/settings/users', { params }),
  createUser: (payload: {
    name: string
    email: string
    password: string
    phone?: string
    department_id?: number
    company_id?: number
    is_active?: boolean
  }) => api.post('/settings/users', payload),
  getUser: (id: number) => api.get(`/settings/users/${id}`),
  updateUser: (
    id: number,
    payload: {
      name: string
      email: string
      password?: string
      phone?: string
      department_id?: number
      is_active?: boolean
    },
  ) => api.put(`/settings/users/${id}`, payload),
  deleteUser: (id: number) => api.delete(`/settings/users/${id}`),
  verifyUserEmail: (id: number) => api.patch(`/settings/users/${id}/verify-email`),
  unverifyUserEmail: (id: number) => api.patch(`/settings/users/${id}/unverify-email`),
  toggleUserActive: (id: number) => api.patch(`/settings/users/${id}/toggle-active`),
  resetUserDevice: (id: number) => api.patch(`/settings/users/${id}/reset-device`),

  // Landing sections
  getLandingSections: () => api.get('/settings/landing-sections'),
  createLandingSection: (payload: FormData) =>
    api.post('/settings/landing-sections', payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  updateLandingSection: (id: number, payload: FormData) =>
    api.post(`/settings/landing-sections/${id}`, payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteLandingSection: (id: number) => api.delete(`/settings/landing-sections/${id}`),
  toggleLandingSectionVisibility: (id: number) =>
    api.patch(`/settings/landing-sections/${id}/toggle-visibility`),
  moveLandingSectionUp: (id: number) => api.patch(`/settings/landing-sections/${id}/move-up`),
  moveLandingSectionDown: (id: number) => api.patch(`/settings/landing-sections/${id}/move-down`),
}

