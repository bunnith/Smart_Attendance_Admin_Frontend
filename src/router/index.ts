import { createRouter, createWebHistory } from 'vue-router'
import { setupGuards } from './guards'

import LandingPage from '@/pages/guest/LandingPage.vue'

const stub = () => import('@/pages/Stub.vue')

// Auth pages
const LoginPage = () => import('@/pages/auth/LoginPage.vue')
const RegisterPage = () => import('@/pages/auth/RegisterPage.vue')
const ForgotPasswordPage = () => import('@/pages/auth/ForgotPasswordPage.vue')
const ResetPasswordPage = () => import('@/pages/auth/ResetPasswordPage.vue')
const VerifyEmailPage = () => import('@/pages/auth/VerifyEmailPage.vue')
const TwoFactorChallengePage = () => import('@/pages/auth/TwoFactorChallengePage.vue')
const ConfirmPasswordPage = () => import('@/pages/auth/ConfirmPasswordPage.vue')

// Shared pages (both roles can access)
const DashboardPage = () => import('@/pages/DashboardPage.vue')
const DocumentationPage = () => import('@/pages/DocumentationPage.vue')
const ShowProfile = () => import('@/pages/profile/ShowProfile.vue')
// const BrowserSessions = () => import('@/pages/profile/BrowserSessions.vue')
// const TwoFactorAuth = () => import('@/pages/profile/TwoFactorAuth.vue')
// const UpdatePassword = () => import('@/pages/profile/UpdatePassword.vue')
// const UpdateProfileInfo = () => import('@/pages/profile/UpdateProfileInfo.vue')
// const DeleteUser = () => import('@/pages/profile/DeleteUser.vue')

// Guest pages
const TermsPage = () => import('@/pages/guest/TermsPage.vue')
const PrivacyPage = () => import('@/pages/guest/PrivacyPage.vue')

// Maintenance page (full block)
const MaintenancePage = () => import('@/pages/MaintenancePage.vue')

// Admin pages
const AdminSettings = () => import('@/pages/admin/AdminSettings.vue')
const AttendancePage = () => import('@/pages/attendance/AttendancePage.vue')
const AttendanceDashboardPage = () => import('@/pages/attendance/AttendanceDashboardPage.vue')
const LiveAttendancePage = () => import('@/pages/live/LiveAttendancePage.vue')
const EmployeePage = () => import('@/pages/employee/EmployeePage.vue')
const EmployeeCreatePage = () => import('@/pages/employee/EmployeeCreatePage.vue')
const EmployeeEditPage = () => import('@/pages/employee/EmployeeEditPage.vue')
const EmployeeDetailPage = () => import('@/pages/employee/EmployeeDetailPage.vue')
const HolidayPage = () => import('@/pages/holiday/HolidayPage.vue')
const LeavePage = () => import('@/pages/leave/LeavePage.vue')
const OvertimePage = () => import('@/pages/overtime/OvertimePage.vue')
const StaffManagementPage = () => import('@/pages/staff/StaffManagementPage.vue')
const DepartmentsPage = () => import('@/pages/departments/DepartmentsPage.vue')
const SchedulesPage = () => import('@/pages/schedules/SchedulesPage.vue')
const PayrollPage = () => import('@/pages/payroll/PayrollPage.vue')
const LocationsPage = () => import('@/pages/locations/LocationsPage.vue')
const QrAttendancePage = () => import('@/pages/qr-attendance/QrAttendancePage.vue')
const ReportsPage = () => import('@/pages/reports/ReportsPage.vue')
const PerformancePage = () => import('@/pages/performance/PerformancePage.vue')
const PositionPage = () => import('@/pages/position/PositionPage.vue')

// Super Admin pages
const SuperAdminDashboardPage = () =>
  import('@/pages/superadmin/dashboard/SuperAdminDashboardPage.vue')
const CompanyListPage = () => import('@/pages/superadmin/company/CompanyListPage.vue')
const CompanyDetailPage = () => import('@/pages/superadmin/company/CompanyDetailPage.vue')
const AdminListPage = () => import('@/pages/superadmin/admin/AdminListPage.vue')
const AdminDetailPage = () => import('@/pages/superadmin/admin/AdminDetailPage.vue')
const ReportsOverviewPage = () => import('@/pages/superadmin/reports/ReportsOverviewPage.vue')
const CompaniesReportPage = () => import('@/pages/superadmin/reports/CompaniesReportPage.vue')
const AttendanceReportPage = () => import('@/pages/superadmin/reports/AttendanceReportPage.vue')
const SystemUsagePage = () => import('@/pages/superadmin/reports/SystemUsagePage.vue')
const LoginLogsPage = () => import('@/pages/superadmin/security/LoginLogsPage.vue')
const SuspiciousActivityPage = () =>
  import('@/pages/superadmin/security/SuspiciousActivityPage.vue')
const SecurityStatsPage = () => import('@/pages/superadmin/security/SecurityStatsPage.vue')
const SearchUserPage = () => import('@/pages/superadmin/support/SearchUserPage.vue')
const FixAttendancePage = () => import('@/pages/superadmin/support/FixAttendancePage.vue')
const ImpersonationLogsPage = () => import('@/pages/superadmin/support/ImpersonationLogsPage.vue')
const UnlockRequestListPage = () => import('@/pages/superadmin/holidays/UnlockRequestListPage.vue')
const AuditLogListPage = () => import('@/pages/superadmin/auditlogs/AuditLogListPage.vue')
const SystemSettingsPage = () => import('@/pages/superadmin/settings/SystemSettingsPage.vue')
const MailSettingsPage = () => import('@/pages/superadmin/settings/MailSettingsPage.vue')
const AttendanceDefaultsPage = () =>
  import('@/pages/superadmin/settings/AttendanceDefaultsPage.vue')
const MaintenanceModePage = () => import('@/pages/superadmin/settings/MaintenanceModePage.vue')
const PlanManagementPage = () => import('@/pages/superadmin/settings/PlanManagementPage.vue')
const RegistrationListPage = () => import('@/pages/superadmin/registrations/RegistrationListPage.vue')
const SubscriptionListPage = () => import('@/pages/superadmin/subscriptions/SubscriptionListPage.vue')
const CompanyRegisterPage = () => import('@/pages/auth/CompanyRegisterPage.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Guest / Public
    { path: '/', name: 'landing', component: LandingPage, meta: { layout: 'guest' } },
    { path: '/terms', name: 'terms', component: TermsPage, meta: { layout: 'guest' } },
    { path: '/privacy', name: 'privacy', component: PrivacyPage, meta: { layout: 'guest' } },

    // Maintenance (full-screen block for company admins)
    {
      path: '/maintenance',
      name: 'maintenance',
      component: MaintenancePage,
      meta: { layout: 'none' },
    },

    // Company Self-Registration (public)
    {
      path: '/register-company',
      name: 'register-company',
      component: CompanyRegisterPage,
      meta: { layout: 'auth' },
    },

    // Auth
    { path: '/login', name: 'login', component: LoginPage, meta: { layout: 'auth' } },
    { path: '/register', name: 'register', component: RegisterPage, meta: { layout: 'auth' } },
    {
      path: '/forgot-password',
      name: 'forgot-password',
      component: ForgotPasswordPage,
      meta: { layout: 'auth' },
    },
    {
      path: '/reset-password/:token',
      name: 'reset-password',
      component: ResetPasswordPage,
      meta: { layout: 'auth' },
    },
    {
      path: '/verify-email',
      name: 'verify-email',
      component: VerifyEmailPage,
      meta: { layout: 'auth' },
    },
    {
      path: '/two-factor-challenge',
      name: 'two-factor-challenge',
      component: TwoFactorChallengePage,
      meta: { layout: 'auth' },
    },
    {
      path: '/confirm-password',
      name: 'confirm-password',
      component: ConfirmPasswordPage,
      meta: { layout: 'auth' },
    },

    // Shared (both Admin and SuperAdmin can see these)
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/documentation',
      name: 'documentation',
      component: DocumentationPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/profile',
      name: 'profile',
      component: ShowProfile,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },

    // Admin routes (role: admin)
    {
      path: '/admin',
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
      children: [
        { path: '', redirect: '/dashboard' },
        { path: 'broadcasts', name: 'admin.broadcasts', component: stub },
        { path: 'settings', name: 'admin.settings', component: AdminSettings },
      ],
    },
    {
      path: '/attendance-dashboard',
      name: 'attendance-dashboard',
      component: AttendanceDashboardPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/attendance',
      name: 'attendance',
      component: AttendancePage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/live-attendance',
      name: 'live-attendance',
      component: LiveAttendancePage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/employee',
      name: 'employee',
      component: EmployeePage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/employee/create',
      name: 'employee-create',
      component: EmployeeCreatePage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/employee/:id',
      name: 'employee-detail',
      component: EmployeeDetailPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/employee/:id/edit',
      name: 'employee-edit',
      component: EmployeeEditPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/holiday',
      name: 'holiday',
      component: HolidayPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/leave',
      name: 'leave',
      component: LeavePage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/overtime',
      name: 'overtime',
      component: OvertimePage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/staff',
      name: 'staff',
      component: StaffManagementPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/departments',
      name: 'departments',
      component: DepartmentsPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/schedules',
      name: 'schedules',
      component: SchedulesPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/payroll',
      name: 'payroll',
      component: PayrollPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/locations',
      name: 'locations',
      component: LocationsPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/qr-attendance',
      name: 'qr-attendance',
      component: QrAttendancePage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/reports',
      name: 'reports',
      component: ReportsPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/performance',
      name: 'performance',
      component: PerformancePage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },
    {
      path: '/positions',
      name: 'positions',
      component: PositionPage,
      meta: { layout: 'admin', requiresAuth: true, role: 'admin' },
    },

    // Super Admin routes (role: super_admin)
    {
      path: '/superadmin',
      meta: { layout: 'superadmin', requiresAuth: true, role: 'super_admin' },
      children: [
        { path: '', redirect: '/superadmin/home' },

        // Admin-style Dashboard (home)
        { path: 'home', name: 'superadmin.home', component: DashboardPage },

        // Super Dashboard (platform overview)
        { path: 'dashboard', name: 'superadmin.dashboard', component: SuperAdminDashboardPage },

        // Companies
        { path: 'companies', name: 'superadmin.companies', component: CompanyListPage },
        { path: 'companies/:id', name: 'superadmin.company.detail', component: CompanyDetailPage },

        // Admins
        { path: 'admins', name: 'superadmin.admins', component: AdminListPage },
        { path: 'admins/:id', name: 'superadmin.admin.detail', component: AdminDetailPage },

        // Reports
        { path: 'reports', name: 'superadmin.reports', component: ReportsOverviewPage },
        {
          path: 'reports/companies',
          name: 'superadmin.reports.companies',
          component: CompaniesReportPage,
        },
        {
          path: 'reports/attendance',
          name: 'superadmin.reports.attendance',
          component: AttendanceReportPage,
        },
        { path: 'reports/usage', name: 'superadmin.reports.usage', component: SystemUsagePage },

        // Security
        { path: 'security', name: 'superadmin.security', component: LoginLogsPage },
        {
          path: 'security/suspicious',
          name: 'superadmin.security.suspicious',
          component: SuspiciousActivityPage,
        },
        { path: 'security/stats', name: 'superadmin.security.stats', component: SecurityStatsPage },

        // Support
        { path: 'support', name: 'superadmin.support', component: SearchUserPage },
        {
          path: 'support/fix-attendance',
          name: 'superadmin.support.fix',
          component: FixAttendancePage,
        },
        {
          path: 'support/impersonation-logs',
          name: 'superadmin.support.imp-logs',
          component: ImpersonationLogsPage,
        },

        // Holidays
        { path: 'holidays', name: 'superadmin.holidays', component: UnlockRequestListPage },

        // Audit Logs
        { path: 'audit-logs', name: 'superadmin.audit-logs', component: AuditLogListPage },

        // Registrations (approval flow)
        { path: 'registrations', name: 'superadmin.registrations', component: RegistrationListPage },

        // Subscriptions & Billing
        { path: 'subscriptions', name: 'superadmin.subscriptions', component: SubscriptionListPage },

        // Settings
        { path: 'settings', name: 'superadmin.settings', component: SystemSettingsPage },
        { path: 'settings/mail', name: 'superadmin.settings.mail', component: MailSettingsPage },
        {
          path: 'settings/attendance',
          name: 'superadmin.settings.attendance',
          component: AttendanceDefaultsPage,
        },
        {
          path: 'settings/maintenance',
          name: 'superadmin.settings.maintenance',
          component: MaintenanceModePage,
        },
        {
          path: 'settings/plans',
          name: 'superadmin.settings.plans',
          component: PlanManagementPage,
        },

        { path: 'default-settings', name: 'superadmin.default-settings', component: AdminSettings },

        // Kept stubs
        { path: 'broadcasts', name: 'superadmin.broadcasts', component: stub },
        { path: 'users', name: 'superadmin.users', component: stub },
      ],
    },
    // Super admin also needs access to profile/docs with superadmin layout
    {
      path: '/superadmin/profile',
      name: 'superadmin.profile',
      component: ShowProfile,
      meta: { layout: 'superadmin', requiresAuth: true, role: 'super_admin' },
    },
    {
      path: '/superadmin/docs',
      name: 'superadmin.docs',
      component: DocumentationPage,
      meta: { layout: 'superadmin', requiresAuth: true, role: 'super_admin' },
    },

    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

setupGuards(router)

export default router
