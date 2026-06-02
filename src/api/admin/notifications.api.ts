import api from '@/api/axios'

export const adminNotificationsApi = {
  // Get push notifications (system alerts, leave requests, etc.)
  getNotifications: (params?: { page?: number; per_page?: number }) =>
    api.get('/admin/notifications', { params }),

  // Get broadcast notifications received from Super Admin
  getBroadcasts: (params?: { page?: number; per_page?: number }) =>
    api.get('/admin/notifications/broadcasts', { params }),

  // Get unread count (push + broadcast combined)
  getUnreadCount: () => api.get('/admin/notifications/unread-count'),

  // Mark a push notification as read
  markRead: (id: number) => api.patch(`/admin/notifications/${id}/read`),

  // Mark a broadcast notification as read
  markBroadcastRead: (id: number) =>
    api.patch(`/admin/notifications/broadcasts/${id}/read`),

  // Mark all notifications as read
  markAllRead: () => api.post('/admin/notifications/read-all'),
}
