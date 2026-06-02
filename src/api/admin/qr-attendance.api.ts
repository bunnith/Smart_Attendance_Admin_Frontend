import api from '@/api/axios'

export interface LocationQrCode {
  id: number
  location_id: number
  qr_token: string
  is_active: boolean
  expires_at: string | null
  created_at: string
}

export interface LocationWithQr {
  id: number
  name: string
  address: string | null
  latitude: number
  longitude: number
  radius: number
  is_active: boolean
  active_qr_code: LocationQrCode | null
  enabled_methods: { method: string }[]
}

export const qrAttendanceAPI = {
  // Get all locations with their QR status
  getLocations: () => api.get<LocationWithQr[]>('/admin/locations', { params: { _t: Date.now() } }),

  // Get active QR code for a location
  getQr: (locationId: number) =>
    api.get(`/admin/locations/${locationId}/qr`, { params: { _t: Date.now() } }),

  // Generate new QR code for a location
  generateQr: (locationId: number, expiresAt?: string) =>
    api.post(`/admin/locations/${locationId}/qr/generate`, {
      expires_at: expiresAt || null,
    }),

  // Revoke (deactivate) QR code for a location
  revokeQr: (locationId: number) => api.delete(`/admin/locations/${locationId}/qr`),
}
