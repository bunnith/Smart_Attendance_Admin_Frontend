import { ref, reactive } from 'vue'
import type { DayOverride } from '@/api/admin/scheduleOverride.api'

export const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const
export type DayKey = typeof ALL_DAYS[number]

export const DAY_LABELS: Record<string, string> = {
  Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday',
  Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday',
}

/** Default Mon–Fri 08:00–17:00, weekends off */
export function buildDefaultForm(): Record<string, DayOverride> {
  return Object.fromEntries(
    ALL_DAYS.map(day => [
      day,
      {
        is_work_day: !['Sat', 'Sun'].includes(day),
        start_time: '08:00',
        end_time: '17:00',
      },
    ])
  )
}

export function useDayScheduleForm() {
  const isFlexible = ref(true)
  const form = reactive<Record<string, DayOverride>>(buildDefaultForm())

  function toggleWorkDay(day: string) {
    form[day].is_work_day = !form[day].is_work_day
    if (form[day].is_work_day && (!form[day].start_time || !form[day].end_time)) {
      form[day].start_time = '08:00'
      form[day].end_time = '17:00'
    }
  }

  function setStandard(startTime = '08:00', endTime = '17:00') {
    isFlexible.value = false
    for (const day of ALL_DAYS) {
      if (form[day].is_work_day) {
        form[day].start_time = startTime
        form[day].end_time = endTime
      }
    }
  }

  function resetToDefault() {
    Object.assign(form, buildDefaultForm())
    isFlexible.value = true
  }

  function getPayload(): Record<string, DayOverride> {
    const payload: Record<string, DayOverride> = {}
    for (const day of ALL_DAYS) {
      payload[day] = {
        is_work_day: form[day].is_work_day,
        start_time: form[day].is_work_day ? (form[day].start_time ?? null) : null,
        end_time: form[day].is_work_day ? (form[day].end_time ?? null) : null,
      }
    }
    return payload
  }

  function formatTimeShort(time: string | null | undefined): string {
    if (!time) return ''
    const [h, m] = time.split(':').map(Number)
    const ampm = h >= 12 ? 'PM' : 'AM'
    const hour = h % 12 || 12
    return `${hour}:${String(m).padStart(2, '0')} ${ampm}`
  }

  function getPreviewClass(day: string): string {
    if (!form[day]?.is_work_day) {
      return ['Sat', 'Sun'].includes(day)
        ? 'bg-red-500/5 border-red-500/10 text-red-400/30'
        : 'bg-white/3 border-white/5'
    }
    return 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300'
  }

  return {
    isFlexible, form,
    toggleWorkDay, setStandard, resetToDefault,
    getPayload, formatTimeShort, getPreviewClass,
  }
}
