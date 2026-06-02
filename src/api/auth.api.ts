import api from '@/api/axios'

export interface LoginPayload {
  email: string
  password: string
  device_uuid: string
  device_name?: string
  os?: string
}

export interface AuthResponse {
  user: UserData
  token: string
  two_factor?: boolean
  message?: string
}

export interface UserData {
  id: number
  name: string
  email: string
  role: string
  company_id: number
  company: Record<string, unknown>
  profile_photo?: string | null
  email_verified_at?: string | null
  two_factor_enabled: boolean
  created_at?: string | null
  total_users?: number
}

export interface TwoFactorChallengePayload {
  email: string
  password: string
  code?: string
  recovery_code?: string
}

export interface TwoFactorStatusResponse {
  enabled: boolean
  confirmed: boolean
}

export interface TwoFactorQrCodeResponse {
  svg: string
  url: string
}

export interface TwoFactorSecretKeyResponse {
  secretKey: string
}

export interface TwoFactorRecoveryCodesResponse {
  codes: string[]
  message?: string
}

export interface RefreshTokenResponse {
  token: string
  expires_at: string
}

export const authAPI = {
  login: (payload: LoginPayload) => api.post<AuthResponse>('/login', payload),
  logout: () => api.post('/logout'),
  me: () => api.get<UserData>('/me'),
  refreshToken: () => api.post<RefreshTokenResponse>('/auth/refresh'),

  // Two-Factor Authentication — Challenge (login flow)
  twoFactorChallenge: (payload: TwoFactorChallengePayload) =>
    api.post<AuthResponse>('/two-factor-challenge', payload),

  // Two-Factor Authentication — Profile management
  twoFactorStatus: () =>
    api.get<TwoFactorStatusResponse>('/user/two-factor-status'),

  enableTwoFactor: () =>
    api.post('/user/two-factor-authentication'),

  confirmTwoFactor: (code: string) =>
    api.post('/user/confirmed-two-factor-authentication', { code }),

  disableTwoFactor: () =>
    api.delete('/user/two-factor-authentication'),

  getTwoFactorQrCode: () =>
    api.get<TwoFactorQrCodeResponse>('/user/two-factor-qr-code'),

  getTwoFactorSecretKey: () =>
    api.get<TwoFactorSecretKeyResponse>('/user/two-factor-secret-key'),

  getTwoFactorRecoveryCodes: () =>
    api.get<TwoFactorRecoveryCodesResponse>('/user/two-factor-recovery-codes'),

  regenerateTwoFactorRecoveryCodes: () =>
    api.post<TwoFactorRecoveryCodesResponse>('/user/two-factor-recovery-codes'),
}
