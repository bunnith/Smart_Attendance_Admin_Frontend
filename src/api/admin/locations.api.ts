import api from '@/api/axios'

export interface LocationMethod {
  method: string
  is_enabled?: boolean
}

export interface LocationWifiNetwork {
  id?: number
  ssid: string
  bssid?: string | null
}

export interface OfficeLocation {
  id: number
  name: string
  latitude: number
  longitude: number
  radius: number
  address: string | null
  is_active: boolean
  is_default?: boolean
  created_by_super_admin?: boolean
  auto_checkin_enabled?: boolean
  auto_checkout_enabled?: boolean
  minimum_stay_minutes?: number
  auto_checkout_after_hours?: number
  enabled_methods?: LocationMethod[]
  wifi_networks?: LocationWifiNetwork[]
  active_qr_code?: {
    id: number
    location_id: number
    qr_token: string
    is_active: boolean
    expires_at: string | null
    created_at: string
  } | null
  created_at: string
}

export interface LocationPayload {
  name: string
  address?: string
  latitude: number
  longitude: number
  radius: number
  is_active?: boolean
  auto_checkin_enabled?: boolean
  auto_checkout_enabled?: boolean
  minimum_stay_minutes?: number
  auto_checkout_after_hours?: number
  methods?: string[]
  wifi_networks?: LocationWifiNetwork[]
}

export const locationAPI = {
  getAll: () =>
    api.get('/admin/locations'),
  create: (payload: LocationPayload) =>
    api.post('/admin/locations', payload),
  getById: (id: number) =>
    api.get(`/admin/locations/${id}`),
  update: (id: number, payload: Partial<LocationPayload>) =>
    api.put(`/admin/locations/${id}`, payload),
  delete: (id: number) =>
    api.delete(`/admin/locations/${id}`),
  updateMethods: (id: number, methods: string[]) =>
    api.put(`/admin/locations/${id}/methods`, { methods }),
  updateWifi: (id: number, wifiNetworks: LocationWifiNetwork[]) =>
    api.put(`/admin/locations/${id}/wifi`, { wifi_networks: wifiNetworks }),
}
