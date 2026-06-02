<template>
  <div class="max-w-[90%] mx-auto space-y-6 pb-12">
    <!-- Header with Back Button -->
    <div class="flex items-center gap-3">
      <router-link
        to="/employee"
        class="p-2 rounded-xl bg-white/8 border border-white/15 hover:bg-white/15 transition"
      >
        <svg
          class="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2.5"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
          />
        </svg>
      </router-link>
      <div>
        <h1 class="text-2xl font-bold tracking-tight">Employee Details</h1>
        <p class="text-sm opacity-50 mt-0.5">View employee information</p>
      </div>
    </div>

    <!-- Loading State -->
    <div
      v-if="loading"
      class="glass-card rounded-2xl py-16 flex items-center justify-center gap-2 opacity-40"
    >
      <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
      <span>Loading employee data...</span>
    </div>

    <!-- Error State -->
    <div
      v-else-if="error"
      class="glass-card rounded-2xl py-16 flex flex-col items-center justify-center gap-3"
    >
      <svg
        class="w-12 h-12 text-red-400 opacity-50"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
        />
      </svg>
      <p class="text-red-400">{{ error }}</p>
      <router-link
        to="/employee"
        class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-sm transition"
      >
        Back to Employees
      </router-link>
    </div>

    <!-- Employee Details Content -->
    <template v-else-if="employee">
      <!-- Profile Header Card -->
      <div class="glass-card rounded-2xl p-6">
        <div class="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <!-- Profile Photo -->
          <div class="relative">
            <div
              v-if="employee.profile_photo_url || employee.profile_photo_path"
              class="w-28 h-28 rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl"
            >
              <img
                :src="getPhotoUrl(employee.profile_photo_path, employee.profile_photo_url)"
                :alt="employee.name"
                class="w-full h-full object-cover"
                @error="handlePhotoError"
              />
            </div>
            <div
              v-else
              class="w-28 h-28 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-3xl font-bold text-white border-2 border-white/20 shadow-xl"
            >
              {{ getInitials(employee.name) }}
            </div>
            <!-- Status Badge -->
            <span
              class="absolute -bottom-8 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
              :class="
                employee.is_active
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-red-500/20 text-red-400 border border-red-500/30'
              "
            >
              {{ employee.is_active ? 'Active' : 'Inactive' }}
            </span>
          </div>

          <!-- Name and Basic Info -->
          <div class="flex-1 text-center sm:text-left">
            <h2 class="text-2xl font-bold">{{ employee.name }}</h2>
            <p v-if="employee.name_in_khmer" class="text-lg opacity-60 mt-1">
              {{ employee.name_in_khmer }}
            </p>
            <div class="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3">
              <span
                v-if="employee.position?.name"
                class="px-3 py-1 rounded-full bg-blue-500/15 text-blue-400 text-sm"
              >
                {{ employee.position.name }}
              </span>
              <span
                v-if="employee.department?.name"
                class="px-3 py-1 rounded-full bg-purple-500/15 text-purple-400 text-sm"
              >
                {{ employee.department.name }}
              </span>
              <span
                v-if="employee.staff_id"
                class="px-3 py-1 rounded-full bg-white/10 text-white/60 text-sm"
              >
                ID: {{ employee.staff_id }}
              </span>
            </div>
            <p v-if="employee.email" class="text-sm opacity-50 mt-3">
              <span class="text-cyan-400 font-bold">Email:</span> {{ employee.email }}
            </p>
          </div>

          <!-- Action Buttons -->
          <div class="flex gap-2">
            <router-link
              :to="`/employee/${employee.id}/edit`"
              class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-medium shadow-lg shadow-amber-600/25 hover:shadow-amber-600/40 transition-all"
            >
              <svg
                class="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                />
              </svg>
              Edit
            </router-link>
          </div>
        </div>
      </div>

      <!-- Information Columns -->
      <div class="columns-1 md:columns-2 xl:columns-3 gap-6">
        <!-- Basic Information -->
        <div class="glass-card rounded-2xl p-5 break-inside-avoid mb-6">
          <h3
            class="text-sm font-semibold uppercase tracking-wider opacity-50 mb-4 flex items-center gap-2"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
            Basic Information
          </h3>
          <div class="space-y-3">
            <InfoRow label="Staff ID" :value="employee.staff_id" />
            <InfoRow label="Gender" :value="formatGender(employee.gender)" />
            <InfoRow label="Birthday" :value="formatDate(employee.birthday)" />
            <InfoRow label="Age" :value="employee.age ? `${employee.age} years` : null" />
          </div>
        </div>

        <!-- Work Schedule -->
        <div class="glass-card rounded-2xl p-5 break-inside-avoid mb-6">
          <h3
            class="text-sm font-semibold uppercase tracking-wider opacity-50 mb-4 flex items-center gap-2"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            Work Schedule
          </h3>
          <div class="space-y-3">
            <InfoRow label="Work Start" :value="formatTime(employee.work_start_time)" />
            <InfoRow label="Work End" :value="formatTime(employee.work_end_time)" />
            <InfoRow
              label="Late Grace"
              :value="employee.late_come_minutes ? `${employee.late_come_minutes} min` : null"
            />
            <InfoRow
              label="Early Leave Grace"
              :value="employee.early_go_minutes ? `${employee.early_go_minutes} min` : null"
            />
            <div class="flex items-start justify-between gap-3 py-2 border-b border-white/5">
              <span class="text-xs uppercase tracking-wider opacity-40 shrink-0">Working Days</span>
              <div v-if="employee.working_days?.length" class="flex flex-wrap gap-1 justify-end">
                <span
                  v-for="day in employee.working_days"
                  :key="day"
                  class="px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 text-xs"
                >
                  {{ day }}
                </span>
              </div>
              <span v-else class="opacity-30">--</span>
            </div>
            <div class="flex items-start justify-between gap-3 py-2">
              <span class="text-xs uppercase tracking-wider opacity-40 shrink-0"
                >Check-in Modes</span
              >
              <div v-if="employee.checkin_mode?.length" class="flex flex-wrap gap-1 justify-end">
                <span
                  v-for="mode in employee.checkin_mode"
                  :key="mode"
                  class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-xs"
                >
                  {{ formatCheckinMode(mode) }}
                </span>
              </div>
              <span v-else class="opacity-30">--</span>
            </div>
          </div>
        </div>

        <!-- Contact Information -->
        <div class="glass-card rounded-2xl p-5 break-inside-avoid mb-6">
          <h3
            class="text-sm font-semibold uppercase tracking-wider opacity-50 mb-4 flex items-center gap-2"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
              />
            </svg>
            Contact Information
          </h3>
          <div class="space-y-3">
            <InfoRow label="Email" :value="employee.email" />
            <InfoRow label="Phone" :value="employee.phone" />
            <InfoRow label="Other Phone" :value="employee.other_phone" />
            <InfoRow label="Telegram" :value="employee.telegram_username" />
            <InfoRow label="Address" :value="employee.address" />
          </div>
        </div>

        <!-- Company Information -->
        <div class="glass-card rounded-2xl p-5 break-inside-avoid mb-6">
          <h3
            class="text-sm font-semibold uppercase tracking-wider opacity-50 mb-4 flex items-center gap-2"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
              />
            </svg>
            Company Information
          </h3>
          <div class="space-y-3">
            <InfoRow label="Department" :value="employee.department?.name" />
            <InfoRow label="Position" :value="employee.position?.name" />
            <InfoRow label="Line Manager" :value="employee.line_manager?.name" />
            <InfoRow label="Role" :value="formatRole(employee.role)" />
            <InfoRow
              label="Employment Type"
              :value="formatEmploymentType(employee.employment_type)"
            />
          </div>
        </div>

        <!-- Employment Dates -->
        <div class="glass-card rounded-2xl p-5 break-inside-avoid mb-6">
          <h3
            class="text-sm font-semibold uppercase tracking-wider opacity-50 mb-4 flex items-center gap-2"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
              />
            </svg>
            Employment Dates
          </h3>
          <div class="space-y-3">
            <InfoRow label="Join Date" :value="formatDate(employee.join_date)" />
            <InfoRow label="Seniority" :value="employee.seniority" />
            <InfoRow label="Probation End" :value="formatDate(employee.end_probation_date)" />
            <InfoRow label="Contract End" :value="formatDate(employee.end_contract_date)" />
            <InfoRow label="Resign Date" :value="formatDate(employee.resign_date)" />
          </div>
        </div>

        <!-- Documents -->
        <div class="glass-card rounded-2xl p-5 break-inside-avoid mb-6">
          <h3
            class="text-sm font-semibold uppercase tracking-wider opacity-50 mb-4 flex items-center gap-2"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z"
              />
            </svg>
            Documents
          </h3>
          <div class="space-y-4">
            <InfoRow label="ID Card Number" :value="employee.identity_card_number" />
            <InfoRow label="NSSF Number" :value="employee.nssf_number" />
          </div>
        </div>
      </div>

      <!-- Full Width Sections -->
      <!-- Identity Card & Passport Photos -->
      <div class="glass-card rounded-2xl p-5 mt-6">
        <h3
          class="text-sm font-semibold uppercase tracking-wider opacity-50 mb-4 flex items-center gap-2"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
            />
          </svg>
          Identity Documents
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <!-- Identity Card -->
          <div class="space-y-2">
            <span class="text-xs uppercase tracking-wider opacity-40 block">Identity Card</span>
            <button
              v-if="employee.identity_card_photo_1_url || employee.identity_card_photo_1"
              @click="
                openImage(
                  getPhotoUrl(employee.identity_card_photo_1, employee.identity_card_photo_1_url),
                )
              "
              class="w-full aspect-video rounded-xl overflow-hidden border-2 border-white/15 hover:border-blue-500/50 transition group relative"
            >
              <img
                :src="
                  getPhotoUrl(employee.identity_card_photo_1, employee.identity_card_photo_1_url)
                "
                alt="Identity Card"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center"
              >
                <svg
                  class="w-8 h-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM10.5 7.5v6m3-3h-6"
                  />
                </svg>
              </div>
            </button>
            <div
              v-else
              class="w-full aspect-video rounded-xl bg-white/5 border-2 border-dashed border-white/15 flex flex-col items-center justify-center gap-2"
            >
              <svg
                class="w-10 h-10 opacity-20"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M2.25 15.75l5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
              <span class="text-xs opacity-30">No image uploaded</span>
            </div>
          </div>

          <!-- Passport -->
          <div class="space-y-2">
            <span class="text-xs uppercase tracking-wider opacity-40 block">Passport</span>
            <button
              v-if="employee.identity_card_photo_2_url || employee.identity_card_photo_2"
              @click="
                openImage(
                  getPhotoUrl(employee.identity_card_photo_2, employee.identity_card_photo_2_url),
                )
              "
              class="w-full aspect-video rounded-xl overflow-hidden border-2 border-white/15 hover:border-blue-500/50 transition group relative"
            >
              <img
                :src="
                  getPhotoUrl(employee.identity_card_photo_2, employee.identity_card_photo_2_url)
                "
                alt="Passport"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center"
              >
                <svg
                  class="w-8 h-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM10.5 7.5v6m3-3h-6"
                  />
                </svg>
              </div>
            </button>
            <div
              v-else
              class="w-full aspect-video rounded-xl bg-white/5 border-2 border-dashed border-white/15 flex flex-col items-center justify-center gap-2"
            >
              <svg
                class="w-10 h-10 opacity-20"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M2.25 15.75l5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
              <span class="text-xs opacity-30">No image uploaded</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Payslip Information -->
      <div class="glass-card rounded-2xl p-5 mt-6">
        <h3
          class="text-sm font-semibold uppercase tracking-wider opacity-50 mb-4 flex items-center gap-2"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z"
            />
          </svg>
          Payslip Information
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <div class="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <InfoRow label="Bank Name" :value="employee.bank_name" />
            <InfoRow label="Account Number" :value="employee.bank_account_number" />
            <InfoRow label="Account Name" :value="employee.bank_account_name" />
            <InfoRow
              label="Salary"
              :value="employee.salary ? `$${employee.salary.toLocaleString()}` : null"
            />
          </div>
          <!-- KHQR Image -->
          <div class="space-y-2">
            <span class="text-xs uppercase tracking-wider opacity-40 block">KHQR</span>
            <button
              v-if="employee.khqr_image_url || employee.khqr_image"
              @click="openImage(getPhotoUrl(employee.khqr_image, employee.khqr_image_url))"
              class="w-32 h-32 rounded-xl overflow-hidden border-2 border-white/15 hover:border-blue-500/50 transition group relative"
            >
              <img
                :src="getPhotoUrl(employee.khqr_image, employee.khqr_image_url)"
                alt="KHQR"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM10.5 7.5v6m3-3h-6"
                  />
                </svg>
              </div>
            </button>
            <div
              v-else
              class="w-32 h-32 rounded-xl bg-white/5 border-2 border-dashed border-white/15 flex flex-col items-center justify-center gap-2"
            >
              <svg
                class="w-8 h-8 opacity-20"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"
                />
              </svg>
              <span class="text-[10px] opacity-30">No KHQR</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Created At -->
      <div class="text-center text-xs opacity-30 pt-4">
        Employee created on {{ formatDateTime(employee.created_at) }}
      </div>
    </template>

    <!-- Image Lightbox Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="lightboxImage"
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          @click="lightboxImage = null"
        >
          <button
            class="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
            @click="lightboxImage = null"
          >
            <svg
              class="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            :src="lightboxImage"
            class="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
            @click.stop
          />
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { employeeAPI, type Employee } from '@/api/admin/employees.api'
import InfoRow from '@/components/employee/InfoRow.vue'

const route = useRoute()
const id = Number(route.params.id)

const employee = ref<Employee | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)
const lightboxImage = ref<string | null>(null)

const apiBaseUrl = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || ''

async function loadEmployee() {
  loading.value = true
  error.value = null
  try {
    const response = await employeeAPI.getById(id)
    employee.value = response.data
  } catch (err: unknown) {
    const axiosErr = err as { response?: { status?: number } }
    if (axiosErr?.response?.status === 404) {
      error.value = 'Employee not found'
    } else {
      error.value = 'Failed to load employee data'
    }
    console.error('Error loading employee:', err)
  } finally {
    loading.value = false
  }
}

function getPhotoUrl(path: string | null, urlField?: string | null): string {
  // Prefer the URL field if provided (it's already a full URL from the backend)
  if (urlField) {
    if (urlField.startsWith('http')) return urlField
    const baseUrl = apiBaseUrl.replace(/\/api$/, '')
    return `${baseUrl}/storage/${urlField}`
  }
  // Fallback to building URL from path
  if (!path) return ''
  if (path.startsWith('http')) return path
  // Remove /api from apiBaseUrl if present for storage URLs
  const baseUrl = apiBaseUrl.replace(/\/api$/, '')
  return `${baseUrl}/storage/${path}`
}

function handlePhotoError(event: Event) {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

function formatDate(date: string | null): string | null {
  if (!date) return null
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function formatDateTime(date: string | null): string {
  if (!date) return '--'
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function formatTime(time: string | null): string | null {
  if (!time) return null
  // Time comes as "HH:MM" or "HH:MM:SS"
  const [hours, minutes] = time.split(':')
  const h = parseInt(hours)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 || 12
  return `${h12}:${minutes} ${ampm}`
}

function formatGender(gender: string | null): string | null {
  if (!gender) return null
  return gender.charAt(0).toUpperCase() + gender.slice(1)
}

function formatRole(role: string | null): string | null {
  if (!role) return null
  return role
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

function formatEmploymentType(type: string | null): string | null {
  if (!type) return null
  return type
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

function formatCheckinMode(mode: string): string {
  const modeMap: Record<string, string> = {
    gps: 'GPS',
    auto_geofence: 'Auto Geofence',
    gps_wifi: 'GPS + WiFi',
    qr: 'QR Code',
    manual: 'Manual',
  }
  return modeMap[mode] || mode
}

function openImage(url: string) {
  lightboxImage.value = url
}

onMounted(() => {
  loadEmployee()
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
