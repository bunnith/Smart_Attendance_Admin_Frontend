import api from '@/api/axios'

export interface GeofenceReliability {
  date: string
  mobile_event_counts: {
    processed: number
    failed: number
    pending: number
  }
  heartbeat: {
    total_devices_seen_today: number
    active_last_15_minutes: number
    stale_devices: number
  }
  permission_levels: Record<string, number>
  power_modes: Record<string, number>
  service_statuses: Record<string, number>
}

export const geofenceAPI = {
  getReliability: () => api.get<GeofenceReliability>('/admin/geofence/reliability'),
}
