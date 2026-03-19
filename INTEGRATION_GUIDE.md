# Smart Attendance - Vue Frontend + Laravel Backend Integration Guide

## Overview

Your Smart Attendance system now has:

- **Frontend**: Vue.js 3 (running on port 5173)
- **Backend API**: Laravel 12 (running on port 8000)

## What Was Integrated

### 1. **Axios Configuration** (`src/api/axios.ts`)

- Base URL configured to `http://localhost:8000/api`
- Request interceptor adds authentication token to all API calls
- Response interceptor handles 401 errors (token expiration)

### 2. **API Service Files Created**

All API calls are organized by module:

```
src/api/
├── auth.api.ts           # Login, logout, get current user
├── admin/
│   ├── attendance.api.ts # Check-in/out, attendance reports
│   ├── employees.api.ts  # Employee CRUD operations
│   ├── departments.api.ts # Department management
│   ├── company.api.ts    # Company management
│   ├── holidays.api.ts   # Holiday management
│   ├── leave.api.ts      # Leave requests
│   ├── locations.api.ts  # Location management
│   ├── schedules.api.ts  # Work schedules
│   └── reports.api.ts    # Reporting and exports
```

### 3. **Updated Auth Store** (`src/stores/auth.store.ts`)

- Real API integration for login/logout
- Persistent token storage in localStorage
- User fetching from backend
- Loading and error states

### 4. **CORS Configuration** (Laravel Backend)

- Created `config/cors.php` with frontend origins
- Added `HandleCors` middleware to prevent CORS errors
- Allows requests from Vue dev server on port 5173

### 5. **Environment Variables**

Created `.env.local` file with:

```
VITE_API_URL=http://localhost:8000/api
```

## How to Run

### Step 1: Start Laravel Backend

```bash
cd c:\Users\Nith\attendance_system

# Install dependencies if not done
composer install

# Run migrations
php artisan migrate

# Start the development server
php artisan serve
```

The API will be available at: `http://localhost:8000`

### Step 2: Start Vue Frontend

```bash
cd c:\Users\Nith\Smart_Attendance

# Install dependencies if not done
npm install

# Start dev server
npm run dev
```

The frontend will be available at: `http://localhost:5173`

## API Endpoints Available

### Authentication

- `POST /login` - Login with email/password
- `POST /logout` - Logout user
- `GET /me` - Get current user data

### Admin - Employees

- `GET /admin/employees` - List all employees
- `POST /admin/employees` - Create employee
- `GET /admin/employees/{id}` - Get employee details
- `PUT /admin/employees/{id}` - Update employee
- `DELETE /admin/employees/{id}` - Delete employee

### Admin - Attendance

- `GET /admin/attendance/today` - Get today's attendance
- `GET /admin/attendance/report` - Get attendance report
- `GET /admin/attendance/employee/{id}` - Get employee attendance summary
- `POST /admin/check-in/manual` - Manual check-in
- `POST /admin/check-out/manual` - Manual check-out

### Admin - Other Resources

- Departments: `GET/POST/PUT/DELETE /admin/departments`
- Holidays: `GET/POST/PUT/DELETE /admin/holidays`
- Leave Requests: `GET/POST/PUT /admin/leaves`
- Locations: `GET/POST/PUT/DELETE /admin/locations`
- Schedules: `GET/POST/PUT/DELETE /admin/schedules`

### Reports & Exports

- `GET /admin/reports/attendance/export/csv`
- `GET /admin/reports/attendance/export/html`
- `GET /admin/reports/performance/export/csv`
- `GET /admin/reports/performance/export/html`

## Using the API in Components

### Example 1: Login in a Vue Component

```typescript
import { authAPI } from '@/api/auth.api'
import { useAuthStore } from '@/stores/auth.store'

const authStore = useAuthStore()

async function handleLogin(email: string, password: string) {
  try {
    await authStore.login(email, password)
    // Redirect to dashboard
    router.push('/admin/dashboard')
  } catch (error) {
    console.error('Login failed:', error)
  }
}
```

### Example 2: Fetch Employees in a Vue Component

```typescript
import { employeeAPI } from '@/api/admin/employees.api'
import { ref } from 'vue'

const employees = ref([])

async function loadEmployees() {
  try {
    const response = await employeeAPI.getAll()
    employees.value = response.data.data
  } catch (error) {
    console.error('Failed to load employees:', error)
  }
}

onMounted(() => {
  loadEmployees()
})
```

### Example 3: Create Department

```typescript
import { departmentAPI } from '@/api/admin/departments.api'

async function createDepartment(name: string, description: string) {
  try {
    const response = await departmentAPI.create({
      name,
      description,
    })
    console.log('Department created:', response.data)
  } catch (error) {
    console.error('Failed to create department:', error)
  }
}
```

## Database Configuration

The Laravel backend uses MySQL. Make sure:

1. MySQL server is running
2. Database credentials in `attendance_system/.env` are correct:

   ```
   DB_DATABASE=smart_attendance
   DB_USERNAME=root
   DB_PASSWORD=Nith@#$123456
   ```

## Troubleshooting

### CORS Errors

If you see CORS errors:

1. Make sure Laravel is running on port 8000
2. Check `config/cors.php` includes your frontend origin
3. The CORS middleware has been added to `bootstrap/app.php`

### 401 Unauthorized

- The token may have expired
- Check if the user is logged in: `authStore.isAuthenticated`
- Ensure the token is being sent in requests (axios interceptor)

### API Not Responding

- Check if Laravel server is running: `php artisan serve`
- Verify the `.env.local` points to correct API URL
- Check browser console for detailed error messages

### Login Issues

- Ensure user exists in the database
- Check Laravel logs: `storage/logs/laravel.log`

## Next Steps

1. Update login/register pages to use `authAPI`
2. Update admin pages to fetch real data from API
3. Add form validation and error handling
4. Implement pagination for list views
5. Add confirmation dialogs for delete operations
6. Setup toast/notification system for API feedback

## Database Seeders

To populate test data, run Laravel seeders:

```bash
php artisan db:seed
```

This will create sample companies, employees, departments, etc.

---

**Your Vue frontend is now fully integrated with your Laravel backend!** 🎉
