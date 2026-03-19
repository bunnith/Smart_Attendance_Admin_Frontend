import { createRouter, createWebHistory } from 'vue-router'
import { setupGuards } from './guards'

import LandingPage from '@/pages/guest/LandingPage.vue'

// Lazy load stubs
const stub = () => import('@/pages/Stub.vue')

// Lazy load — Auth pages
const LoginPage = () => import('@/pages/auth/LoginPage.vue')
const RegisterPage = () => import('@/pages/auth/RegisterPage.vue')
const ForgotPasswordPage = () => import('@/pages/auth/ForgotPasswordPage.vue')
const ResetPasswordPage = () => import('@/pages/auth/ResetPasswordPage.vue')
const VerifyEmailPage = () => import('@/pages/auth/VerifyEmailPage.vue')
const TwoFactorChallengePage = () => import('@/pages/auth/TwoFactorChallengePage.vue')
const ConfirmPasswordPage = () => import('@/pages/auth/ConfirmPasswordPage.vue')

// Lazy load — Main pages
const DashboardPage = () => import('@/pages/DashboardPage.vue')
const DocumentationPage = () => import('@/pages/DocumentationPage.vue')

// Lazy load — Guest pages
const TermsPage = () => import('@/pages/guest/TermsPage.vue')
const PrivacyPage = () => import('@/pages/guest/PrivacyPage.vue')

// Lazy load — Profile pages
const ShowProfile = () => import('@/pages/profile/ShowProfile.vue')

// Lazy load — Admin
const AdminSettings = () => import('@/pages/admin/AdminSettings.vue')

// Lazy load — Attendance Management
const AttendancePage = () => import('@/pages/attendance/AttendancePage.vue')
const EmployeePage = () => import('@/pages/employee/EmployeePage.vue')
const EmployeeCreatePage = () => import('@/pages/employee/EmployeeCreatePage.vue')
const EmployeeEditPage = () => import('@/pages/employee/EmployeeEditPage.vue')
const HolidayPage = () => import('@/pages/holiday/HolidayPage.vue')
const LeavePage = () => import('@/pages/leave/LeavePage.vue')
const OvertimePage = () => import('@/pages/overtime/OvertimePage.vue')
const StaffManagementPage = () => import('@/pages/staff/StaffManagementPage.vue')
const DepartmentsPage = () => import('@/pages/departments/DepartmentsPage.vue')
const SchedulesPage = () => import('@/pages/schedules/SchedulesPage.vue')
const LocationsPage = () => import('@/pages/locations/LocationsPage.vue')
const ReportsPage = () => import('@/pages/reports/ReportsPage.vue')
const AttendanceDashboardPage = () => import('@/pages/attendance/AttendanceDashboardPage.vue')
const LiveAttendancePage = () => import('@/pages/live/LiveAttendancePage.vue')
const PerformancePage = () => import('@/pages/performance/PerformancePage.vue')
const PositionPage = () => import('@/pages/position/PositionPage.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // ─── Guest / Public ───
    { path: '/', name: 'landing', component: LandingPage, meta: { layout: 'guest' } },
    { path: '/terms', name: 'terms', component: TermsPage, meta: { layout: 'guest' } },
    { path: '/privacy', name: 'privacy', component: PrivacyPage, meta: { layout: 'guest' } },

    // ─── Auth ───
    { path: '/login', name: 'login', component: LoginPage, meta: { layout: 'auth' } },
    { path: '/register', name: 'register', component: RegisterPage, meta: { layout: 'auth' } },
    { path: '/forgot-password', name: 'forgot-password', component: ForgotPasswordPage, meta: { layout: 'auth' } },
    { path: '/reset-password/:token', name: 'reset-password', component: ResetPasswordPage, meta: { layout: 'auth' } },
    { path: '/verify-email', name: 'verify-email', component: VerifyEmailPage, meta: { layout: 'auth' } },
    { path: '/two-factor-challenge', name: 'two-factor-challenge', component: TwoFactorChallengePage, meta: { layout: 'auth' } },
    { path: '/confirm-password', name: 'confirm-password', component: ConfirmPasswordPage, meta: { layout: 'auth' } },

    // ─── Authenticated (Admin Layout with glass sidebar) ───
    { path: '/dashboard', name: 'dashboard', component: DashboardPage, meta: { layout: 'admin' } },
    { path: '/documentation', name: 'documentation', component: DocumentationPage, meta: { layout: 'admin' } },
    { path: '/profile', name: 'profile', component: ShowProfile, meta: { layout: 'admin' } },

    // ─── Admin ───
    {
      path: '/admin', meta: { layout: 'admin' }, children: [
        { path: '', redirect: '/dashboard' },
        { path: 'broadcasts', name: 'admin.broadcasts', component: stub },
        { path: 'users', name: 'admin.users', component: stub },
        { path: 'settings', name: 'admin.settings', component: AdminSettings },
      ]
    },

    // ─── Attendance Management ───
    { path: '/attendance-dashboard', name: 'attendance-dashboard', component: AttendanceDashboardPage, meta: { layout: 'admin' } },
    { path: '/attendance', name: 'attendance', component: AttendancePage, meta: { layout: 'admin' } },
    { path: '/employee', name: 'employee', component: EmployeePage, meta: { layout: 'admin' } },
    {
      path: '/employee/create',
      name: 'employee-create',
      component: EmployeeCreatePage,
      meta: { layout: 'admin' },
    },
    {
      path: '/employee/:id/edit',
      name: 'employee-edit',
      component: EmployeeEditPage,
      meta: { layout: 'admin' },
    },
    { path: '/holiday', name: 'holiday', component: HolidayPage, meta: { layout: 'admin' } },
    { path: '/leave', name: 'leave', component: LeavePage, meta: { layout: 'admin' } },
    { path: '/overtime', name: 'overtime', component: OvertimePage, meta: { layout: 'admin' } },
    { path: '/staff', name: 'staff', component: StaffManagementPage, meta: { layout: 'admin' } },
    { path: '/departments', name: 'departments', component: DepartmentsPage, meta: { layout: 'admin' } },
    { path: '/schedules', name: 'schedules', component: SchedulesPage, meta: { layout: 'admin' } },
    { path: '/locations', name: 'locations', component: LocationsPage, meta: { layout: 'admin' } },
    { path: '/reports', name: 'reports', component: ReportsPage, meta: { layout: 'admin' } },
    { path: '/live-attendance', name: 'live-attendance', component: LiveAttendancePage, meta: { layout: 'admin' } },
    { path: '/performance', name: 'performance', component: PerformancePage, meta: { layout: 'admin' } },
    { path: '/positions', name: 'positions', component: PositionPage, meta: { layout: 'admin' } },

    { path: '/:pathMatch(.*)*', redirect: '/' },
  ]
})

setupGuards(router)

export default router
