import api from '@/api/axios'

export const superAdminNotificationsApi = {
  // Get push notifications (system alerts, unlock requests, etc.)
  getNotifications: (params?: { page?: number; per_page?: number }) =>
    api.get('/superadmin/notifications', { params }),

  // Get broadcast notifications
  getBroadcasts: (params?: { page?: number; per_page?: number }) =>
    api.get('/superadmin/notifications/broadcasts', { params }),

  // Get unread count
  getUnreadCount: () => api.get('/superadmin/notifications/unread-count'),

  // Mark a push notification as read
  markRead: (id: number) => api.patch(`/superadmin/notifications/${id}/read`),

  // Mark a broadcast notification as read
  markBroadcastRead: (id: number) =>
    api.patch(`/superadmin/notifications/broadcasts/${id}/read`),

  // Mark all notifications as read
  markAllRead: () => api.post('/superadmin/notifications/read-all'),
}
