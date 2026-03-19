export type ThemeRuntimeSettings = {
  defaultTheme: 'dark' | 'light'
  defaultGlassStyle: 'liquid' | 'card' | 'crystal' | 'frosted' | 'glass3d'
  glassTintColor: string
  glassBlur: number
  glassBrightness: number
  glassBgOpacity: number
  glassBorderOpacity: number
  glassShadowOpacity: number
  glassSaturation: number
  fontColorDark: string
  fontColorLight: string
}

const STORAGE_KEY = 'app.theme.runtime'

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function toRgb(hex: string): { r: number; g: number; b: number } {
  const normalized = (hex || '#ffffff').replace('#', '').trim()
  const safe = /^[0-9a-fA-F]{6}$/.test(normalized) ? normalized : 'ffffff'
  return {
    r: parseInt(safe.slice(0, 2), 16),
    g: parseInt(safe.slice(2, 4), 16),
    b: parseInt(safe.slice(4, 6), 16),
  }
}

export function applyThemeRuntime(settings: ThemeRuntimeSettings, persist = false): void {
  const root = document.documentElement
  const rgb = toRgb(settings.glassTintColor)

  root.classList.toggle('light', settings.defaultTheme === 'light')
  root.setAttribute('data-theme', settings.defaultTheme)
  root.setAttribute('data-glass-style', settings.defaultGlassStyle)

  root.style.setProperty('--glass-blur', `${clamp(settings.glassBlur, 0, 60)}px`)
  root.style.setProperty('--glass-brightness', String(clamp(settings.glassBrightness, 0.5, 1.4)))
  root.style.setProperty('--glass-bg-opacity', String(clamp(settings.glassBgOpacity, 0, 0.8)))
  root.style.setProperty('--glass-border-opacity', String(clamp(settings.glassBorderOpacity, 0, 0.8)))
  root.style.setProperty('--glass-shadow-opacity', String(clamp(settings.glassShadowOpacity, 0, 0.8)))
  root.style.setProperty('--glass-saturation', String(clamp(settings.glassSaturation, 0.5, 3.5)))

  root.style.setProperty('--glass-tint-color', settings.glassTintColor)
  root.style.setProperty('--glass-tint-r', String(rgb.r))
  root.style.setProperty('--glass-tint-g', String(rgb.g))
  root.style.setProperty('--glass-tint-b', String(rgb.b))

  root.style.setProperty('--font-color-dark', settings.fontColorDark)
  root.style.setProperty('--font-color-light', settings.fontColorLight)

  if (persist) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  }
}

export function loadThemeRuntimeFromStorage(): ThemeRuntimeSettings | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as ThemeRuntimeSettings
  } catch {
    return null
  }
}
