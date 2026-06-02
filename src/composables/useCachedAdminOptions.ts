import { departmentAPI, type Department } from '@/api/admin/departments.api'
import { employeeAPI, type Employee } from '@/api/admin/employees.api'

const CACHE_TTL_MS = 5 * 60 * 1000

type CacheEntry<T> = {
  data: T[]
  expiresAt: number
  promise: Promise<T[]> | null
}

const departmentsCache: CacheEntry<Department> = {
  data: [],
  expiresAt: 0,
  promise: null,
}

const employeesCache: CacheEntry<Employee> = {
  data: [],
  expiresAt: 0,
  promise: null,
}

function normalizeList<T>(payload: unknown): T[] {
  const data = (payload as { data?: unknown })?.data ?? payload
  return Array.isArray(data) ? (data as T[]) : []
}

function isFresh<T>(cache: CacheEntry<T>) {
  return cache.data.length > 0 && cache.expiresAt > Date.now()
}

export async function getCachedDepartments(force = false): Promise<Department[]> {
  if (!force && isFresh(departmentsCache)) {
    return departmentsCache.data
  }

  if (!force && departmentsCache.promise) {
    return departmentsCache.promise
  }

  departmentsCache.promise = departmentAPI.getAll().then((res) => {
    departmentsCache.data = normalizeList<Department>(res.data)
    departmentsCache.expiresAt = Date.now() + CACHE_TTL_MS
    departmentsCache.promise = null
    return departmentsCache.data
  })

  try {
    return await departmentsCache.promise
  } catch (error) {
    departmentsCache.promise = null
    throw error
  }
}

export async function getCachedEmployees(force = false): Promise<Employee[]> {
  if (!force && isFresh(employeesCache)) {
    return employeesCache.data
  }

  if (!force && employeesCache.promise) {
    return employeesCache.promise
  }

  employeesCache.promise = employeeAPI.getAll({ per_page: 200 }).then((res) => {
    employeesCache.data = normalizeList<Employee>(res.data)
    employeesCache.expiresAt = Date.now() + CACHE_TTL_MS
    employeesCache.promise = null
    return employeesCache.data
  })

  try {
    return await employeesCache.promise
  } catch (error) {
    employeesCache.promise = null
    throw error
  }
}

export function clearCachedAdminOptions() {
  departmentsCache.data = []
  departmentsCache.expiresAt = 0
  departmentsCache.promise = null

  employeesCache.data = []
  employeesCache.expiresAt = 0
  employeesCache.promise = null
}
