type TodaySummary = {
  total: number
  present: number
  late: number
  absent: number
}

type TodayCache = {
  records: any[]
  summary: TodaySummary
}

let todayCache: TodayCache | null = null

export function getAttendanceTodayCache() {
  return todayCache
}

export function setAttendanceTodayCache(cache: TodayCache) {
  todayCache = cache
}
