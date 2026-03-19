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
}

