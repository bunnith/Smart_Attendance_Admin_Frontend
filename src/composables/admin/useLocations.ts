import { ref } from 'vue'
import api from '@/api/axios'

export interface AttendanceMethod {
  method: string
  is_enabled: boolean
}

export interface WifiNetwork {
  id?: number
  ssid: string
  bssid?: string | null
}

export interface Location {
  id: number
  name: string
  address?: string
  latitude: number
  longitude: number
  radius: number
  is_active: boolean
  is_default: boolean
  created_by_super_admin: boolean
  auto_checkin_enabled: boolean
  auto_checkout_enabled: boolean
  minimum_stay_minutes: number
  auto_checkout_after_hours: number
  enabled_methods?: AttendanceMethod[]
  wifi_networks?: WifiNetwork[]
  active_qr_code?: { qr_token: string; expires_at?: string } | null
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
  wifi_networks?: WifiNetwork[]
}

export function useLocations() {
  const locations = ref<Location[]>([])
  const loading = ref(false)
  const error = ref('')
  const successMsg = ref('')

  function clearMessages() {
    error.value = ''
    successMsg.value = ''
  }

  // ══════════════════════════════════════════════════════════════════════
  // FETCH
  // ══════════════════════════════════════════════════════════════════════

  async function fetchLocations() {
    loading.value = true
    clearMessages()
    try {
      const res = await api.get<Location[]>('/admin/locations')
      locations.value = res.data
    } catch (e: unknown) {
      error.value = e instanceof Error ? e.message : 'Failed to load locations.'
    } finally {
      loading.value = false
    }
  }

  // ══════════════════════════════════════════════════════════════════════
  // CREATE
  // ══════════════════════════════════════════════════════════════════════

  async function createLocation(payload: LocationPayload): Promise<Location | null> {
    loading.value = true
    clearMessages()
    try {
      const res = await api.post<{ message: string; location: Location }>(
        '/admin/locations',
        payload,
      )
      const { location } = res.data
      locations.value = [location, ...locations.value]
      successMsg.value = 'Location created successfully.'
      return location
    } catch (e: unknown) {
      error.value = e instanceof Error ? e.message : 'Failed to create location.'
      return null
    } finally {
      loading.value = false
    }
  }

  // ══════════════════════════════════════════════════════════════════════
  // UPDATE
  // ══════════════════════════════════════════════════════════════════════

  async function updateLocation(id: number, payload: Partial<LocationPayload>): Promise<Location | null> {
    loading.value = true
    clearMessages()
    try {
      const res = await api.put<{ message: string; location: Location }>(
        `/admin/locations/${id}`,
        payload,
      )
      const { location } = res.data
      const idx = locations.value.findIndex((l) => l.id === id)
      if (idx !== -1) locations.value[idx] = location
      successMsg.value = 'Location updated.'
      return location
    } catch (e: unknown) {
      error.value = e instanceof Error ? e.message : 'Failed to update location.'
      return null
    } finally {
      loading.value = false
    }
  }

  // ══════════════════════════════════════════════════════════════════════
  // DELETE (only allowed for non-default locations — enforced by backend policy)
  // ══════════════════════════════════════════════════════════════════════

  async function deleteLocation(id: number): Promise<boolean> {
    loading.value = true
    clearMessages()
    try {
      await api.delete(`/admin/locations/${id}`)
      locations.value = locations.value.filter((l) => l.id !== id)
      successMsg.value = 'Location deleted.'
      return true
    } catch (e: unknown) {
      // Backend returns 403 if trying to delete a default location
      error.value = e instanceof Error ? e.message : 'Failed to delete location.'
      return false
    } finally {
      loading.value = false
    }
  }

  // ══════════════════════════════════════════════════════════════════════
  // ATTENDANCE METHODS
  // ══════════════════════════════════════════════════════════════════════

  async function updateMethods(id: number, methods: string[]): Promise<boolean> {
    loading.value = true
    clearMessages()
    try {
      await api.put(`/admin/locations/${id}/methods`, { methods })
      await fetchLocations() // Refresh to get updated methods
      successMsg.value = 'Attendance methods updated.'
      return true
    } catch (e: unknown) {
      error.value = e instanceof Error ? e.message : 'Failed to update methods.'
      return false
    } finally {
      loading.value = false
    }
  }

  // ══════════════════════════════════════════════════════════════════════
  // WIFI NETWORKS
  // ══════════════════════════════════════════════════════════════════════

  async function updateWifi(id: number, networks: WifiNetwork[]): Promise<boolean> {
    loading.value = true
    clearMessages()
    try {
      await api.put(`/admin/locations/${id}/wifi`, { wifi_networks: networks })
      await fetchLocations()
      successMsg.value = 'WiFi networks updated.'
      return true
    } catch (e: unknown) {
      error.value = e instanceof Error ? e.message : 'Failed to update WiFi networks.'
      return false
    } finally {
      loading.value = false
    }
  }

  // ══════════════════════════════════════════════════════════════════════
  // QR CODE
  // ══════════════════════════════════════════════════════════════════════

  async function generateQr(id: number, expiresAt?: string) {
    loading.value = true
    clearMessages()
    try {
      const result = await api.post<{ message: string; qr_code: { qr_token: string } }>(
        `/admin/locations/${id}/qr/generate`,
        { expires_at: expiresAt ?? null },
      )
      successMsg.value = 'QR code generated.'
      return result.data.qr_code
    } catch (e: unknown) {
      error.value = e instanceof Error ? e.message : 'Failed to generate QR code.'
      return null
    } finally {
      loading.value = false
    }
  }

  async function revokeQr(id: number): Promise<boolean> {
    loading.value = true
    clearMessages()
    try {
      await api.delete(`/admin/locations/${id}/qr`)
      successMsg.value = 'QR code revoked.'
      await fetchLocations()
      return true
    } catch (e: unknown) {
      error.value = e instanceof Error ? e.message : 'Failed to revoke QR code.'
      return false
    } finally {
      loading.value = false
    }
  }

  // Derived helpers
  const defaultLocation = () => locations.value.find((l) => l.is_default) ?? null
  const activeLocations = () => locations.value.filter((l) => l.is_active)

  return {
    locations,
    loading,
    error,
    successMsg,
    fetchLocations,
    createLocation,
    updateLocation,
    deleteLocation,
    updateMethods,
    updateWifi,
    generateQr,
    revokeQr,
    defaultLocation,
    activeLocations,
  }
}
