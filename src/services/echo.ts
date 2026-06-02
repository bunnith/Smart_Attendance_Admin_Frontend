import Echo from 'laravel-echo'
import Pusher from 'pusher-js'

;(window as unknown as { Pusher: typeof Pusher }).Pusher = Pusher

let echoInstance: Echo<'pusher'> | null = null

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, '')
}

function resolveApiRoot(): string {
  const raw = (import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || '').trim()
  if (!raw) {
    return ''
  }

  const normalized = trimTrailingSlash(raw)
  return normalized.replace(/\/api(?:\/v\d+)?$/i, '')
}

export function getEcho(): Echo<'pusher'> {
  if (echoInstance) {
    return echoInstance
  }

  const token = localStorage.getItem('auth_token')
  const key = import.meta.env.VITE_PUSHER_APP_KEY || import.meta.env.VITE_REVERB_APP_KEY || ''
  const wsHost = import.meta.env.VITE_PUSHER_HOST || import.meta.env.VITE_REVERB_HOST || undefined
  const wsPortRaw = import.meta.env.VITE_PUSHER_PORT || import.meta.env.VITE_REVERB_PORT
  const wsPort = wsPortRaw ? Number(wsPortRaw) : undefined
  const wsScheme = (
    import.meta.env.VITE_PUSHER_SCHEME ||
    import.meta.env.VITE_REVERB_SCHEME ||
    'https'
  ).toLowerCase()
  const useTls = wsScheme === 'https'

  const apiRoot = resolveApiRoot()
  const authEndpoint = `${apiRoot}/broadcasting/auth`

  echoInstance = new Echo({
    broadcaster: 'pusher',
    key: key || 'attendance-local',
    cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER || 'mt1',
    forceTLS: useTls,
    wsHost,
    wsPort,
    wssPort: wsPort,
    disableStats: true,
    enabledTransports: useTls ? ['wss', 'ws'] : ['ws', 'wss'],
    authEndpoint,
    auth: {
      headers: {
        Authorization: token ? `Bearer ${token}` : '',
        Accept: 'application/json',
      },
    },
  })

  return echoInstance
}

export function disconnectEcho(): void {
  if (echoInstance) {
    echoInstance.disconnect()
    echoInstance = null
  }
}

export function updateEchoToken(token: string): void {
  if (!echoInstance) {
    return
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
  }

  ;(echoInstance.options as any).auth = { headers }

  const connector = echoInstance.connector as any
  if (connector?.pusher?.config) {
    connector.pusher.config.auth = { headers }
  }

  if (connector?.options) {
    connector.options.auth = { headers }
  }
}
