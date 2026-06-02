import api from '@/api/axios'
import type { DayOverride } from '@/api/admin/scheduleOverride.api'

export const groupScheduleOverrideAPI = {
  // Apply schedule to selected employees
  applyToEmployees: (userIds: number[], days: Record<string, DayOverride>) =>
    api.post('/admin/schedules/group-override', { user_ids: userIds, days }),

  // Apply schedule to all employees in a department
  applyToDepartment: (departmentId: number, days: Record<string, DayOverride>) =>
    api.post('/admin/schedules/department-override', { department_id: departmentId, days }),
}
