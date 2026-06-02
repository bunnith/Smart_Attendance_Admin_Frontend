<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="translate-x-full"
      enter-to-class="translate-x-0"
      leave-active-class="transition duration-300 ease-in"
      leave-from-class="translate-x-0"
      leave-to-class="translate-x-full"
    >
      <div
        v-if="modelValue"
        class="fixed inset-y-0 right-0 z-[200] w-full max-w-2xl bg-gradient-to-br from-slate-900/98 to-violet-950/98 backdrop-blur-xl shadow-2xl border-l border-white/10 overflow-y-auto"
      >
        <div class="p-6 md:p-8">
          <!-- ── Page Header ── -->
          <div class="max-w-xl mx-auto mb-8">
            <!-- Back + Title -->
            <div class="flex items-center gap-3 mb-6">
              <button
                @click="close"
                class="p-2 rounded-xl hover:bg-white/10 transition opacity-50 hover:opacity-100 shrink-0"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                  />
                </svg>
              </button>
              <div>
                  <h1 class="text-xl font-bold">
                    {{ isEditMode ? 'Edit Company' : 'Create New Company' }}
                  </h1>
                  <p class="text-xs opacity-40 mt-0.5">
                    {{
                      isEditMode
                        ? 'Update core company information and capacity limits'
                        : 'Set up a new client company on the platform'
                    }}
                  </p>
              </div>
            </div>

            <!-- Step indicators -->
            <div class="flex items-center">
              <template v-for="(step, i) in steps" :key="i">
                <!-- Step bubble + label -->
                <div class="flex items-center gap-2 shrink-0">
                  <div
                    class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 shrink-0"
                    :class="
                      currentStep > i
                        ? 'bg-violet-500 text-white'
                        : currentStep === i
                          ? 'bg-violet-500/25 text-violet-300 ring-1 ring-violet-500/50'
                          : 'bg-white/5 text-white/25 ring-1 ring-white/10'
                    "
                  >
                    <svg
                      v-if="currentStep > i"
                      class="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="3"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m4.5 12.75 6 6 9-13.5"
                      />
                    </svg>
                    <span v-else>{{ i + 1 }}</span>
                  </div>
                  <span
                    class="text-xs font-semibold hidden sm:block transition-all duration-300 whitespace-nowrap"
                    :class="currentStep === i ? 'text-white' : 'text-white/25'"
                  >
                    {{ step }}
                  </span>
                </div>
                <!-- Connector line -->
                <div
                  v-if="i < steps.length - 1"
                  class="flex-1 h-px mx-3 transition-all duration-500"
                  :class="currentStep > i ? 'bg-violet-500/60' : 'bg-white/10'"
                />
              </template>
            </div>
          </div>

          <!-- ── Form ── -->
          <form @submit.prevent="handleSubmit" class="max-w-xl mx-auto space-y-4">

           <!-- STEP 1 — Company Information -->
     
            <div v-show="currentStep === 0" class="space-y-4">
              <!-- Company Info card -->
              <div class="rounded-2xl border border-white/10 bg-white/[0.04] overflow-hidden">
                <!-- Card header -->
                <div class="px-5 py-4 border-b border-white/[0.06] flex items-center gap-3">
                  <div
                    class="w-8 h-8 rounded-lg bg-violet-500/20 border border-violet-500/20 flex items-center justify-center shrink-0"
                  >
                    <svg
                      class="w-4 h-4 text-violet-400"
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
                  </div>
                  <div>
                    <p class="text-sm font-semibold">Company Information</p>
                    <p class="text-[11px] opacity-40">Basic details about the client</p>
                  </div>
                </div>
                <!-- Fields -->
                <div class="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="sm:col-span-2">
                    <label class="field-label">Company Name *</label>
                    <input
                      v-model="form.name"
                      type="text"
                      required
                      placeholder="Acme Corp"
                      class="field"
                    />
                  </div>
                  <div class="sm:col-span-2">
                    <label class="field-label">Company Address</label>
                    <input
                      v-model="form.address"
                      type="text"
                      placeholder="123 Main St, City"
                      class="field"
                    />
                  </div>
                  <div>
                    <label class="field-label">Contact Email</label>
                    <input
                      v-model="form.contact_email"
                      type="email"
                      placeholder="admin@acme.com"
                      class="field"
                    />
                  </div>
                  <div>
                    <label class="field-label">Contact Phone</label>
                    <input
                      v-model="form.contact_phone"
                      type="text"
                      placeholder="+1 555 0000"
                      class="field"
                    />
                  </div>
                <div class="sm:col-span-2">
                    <label class="field-label">Timezone</label>
                    <select v-model="form.timezone" class="field">
                      <option v-for="tz in commonTimezones" :key="tz.value" :value="tz.value">
                        {{ tz.label }}
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              <!-- Plan & Limits card -->
              <div class="rounded-2xl border border-white/10 bg-white/[0.04] overflow-hidden">
                <div class="px-5 py-4 border-b border-white/[0.06] flex items-center gap-3">
                  <div
                    class="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/20 flex items-center justify-center shrink-0"
                  >
                    <svg
                      class="w-4 h-4 text-amber-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="2"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p class="text-sm font-semibold">Plan & Limits</p>
                    <p class="text-[11px] opacity-40">Subscription plan and employee capacity</p>
                  </div>
                </div>
                <div class="p-5 space-y-4">
                  <!-- Plan pills -->
                  <div v-if="!isEditMode">
                    <label class="field-label">Plan *</label>
                    <div class="grid grid-cols-3 gap-2.5">
                      <button
                        v-for="plan in plans"
                        :key="plan.value"
                        type="button"
                        @click="form.plan = plan.value"
                        class="py-3 rounded-xl border text-center transition-all duration-200"
                        :class="
                          form.plan === plan.value
                            ? 'border-violet-500/60 bg-violet-500/15 text-white'
                            : 'border-white/10 bg-white/[0.03] text-white/40 hover:text-white/70 hover:border-white/20'
                        "
                      >
                        <p class="text-sm font-semibold">{{ plan.label }}</p>
                        <p class="text-[10px] mt-0.5 opacity-60">{{ plan.desc }}</p>
                      </button>
                    </div>
                  </div>
                  <p
                    v-else
                    class="text-[11px] px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] opacity-60"
                  >
                    Plan changes are handled from <span class="font-semibold opacity-90">Manage Plan</span>.
                  </p>

                  <!-- Quota limits (read-only, from Plan Management) -->
                  <div v-if="!isEditMode" class="rounded-xl border border-white/[0.08] bg-white/[0.02] overflow-hidden">
                    <div class="px-4 py-2.5 border-b border-white/[0.06] flex items-center justify-between">
                      <div>
                        <p class="text-[11px] font-semibold opacity-50">Plan Quota Limits</p>
                        <p class="text-[10px] opacity-30 mt-0.5">Managed via Super Settings → Plan Management</p>
                      </div>
                      <span class="text-[9px] px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20 font-medium">
                        Read-only
                      </span>
                    </div>
                    <div class="px-4 py-3 grid grid-cols-3 gap-3">
                      <div class="text-center">
                        <p class="text-[10px] opacity-40 mb-1">Max Employees</p>
                        <p class="text-lg font-bold text-violet-300">{{ form.max_employees }}</p>
                      </div>
                      <div class="text-center">
                        <p class="text-[10px] opacity-40 mb-1">Max Locations</p>
                        <p class="text-lg font-bold text-violet-300">{{ form.max_locations }}</p>
                      </div>
                      <div class="text-center">
                        <p class="text-[10px] opacity-40 mb-1">Max Departments</p>
                        <p class="text-lg font-bold text-violet-300">{{ form.max_departments }}</p>
                      </div>
                    </div>
                  </div>

                  <!-- Edit mode: editable limits (SA can override per company) -->
                  <div v-else class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label class="field-label">Max Employees</label>
                      <input
                        v-model.number="form.max_employees"
                        type="number"
                        min="1"
                        placeholder="20"
                        class="field"
                      />
                    </div>
                    <div>
                      <label class="field-label">Max Locations</label>
                      <input
                        v-model.number="form.max_locations"
                        type="number"
                        min="1"
                        placeholder="3"
                        class="field"
                      />
                    </div>
                    <div>
                      <label class="field-label">Max Departments</label>
                      <input
                        v-model.number="form.max_departments"
                        type="number"
                        min="1"
                        placeholder="3"
                        class="field"
                      />
                    </div>
                  </div>

                  <div v-if="!isEditMode" class="grid grid-cols-1 gap-4">
                    <div>
                      <label class="field-label">Plan Expiry Date</label>
                      <input v-model="form.plan_expires_at" type="date" class="field" />
                    </div>
                  </div>

                  <div class="rounded-2xl border border-violet-500/20 bg-violet-500/[0.05] p-4 space-y-3">
                    <div class="flex items-center justify-between gap-3">
                      <div>
                        <p class="text-sm font-semibold text-violet-200">Initial Attendance Policy</p>
                        <p class="text-[11px] text-violet-200/70">
                          Configure this default location policy at company creation.
                        </p>
                      </div>
                      <span
                        class="text-[10px] px-2.5 py-1 rounded-full border"
                        :class="
                          form.location.is_active
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            : 'bg-white/5 text-white/60 border-white/15'
                        "
                      >
                        {{ form.location.is_active ? 'Active' : 'Inactive' }}
                      </span>
                    </div>

                    <div class="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        @click="form.location.is_active = !form.location.is_active"
                        class="text-xs px-2 py-1.5 rounded-lg border transition"
                        :class="
                          form.location.is_active
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            : 'bg-white/5 text-white/60 border-white/15'
                        "
                      >
                        Active
                      </button>
                      <button
                        type="button"
                        @click="form.location.auto_checkin_enabled = !form.location.auto_checkin_enabled"
                        class="text-xs px-2 py-1.5 rounded-lg border transition"
                        :class="
                          form.location.auto_checkin_enabled
                            ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                            : 'bg-white/5 text-white/60 border-white/15'
                        "
                      >
                        Auto In
                      </button>
                      <button
                        type="button"
                        @click="form.location.auto_checkout_enabled = !form.location.auto_checkout_enabled"
                        class="text-xs px-2 py-1.5 rounded-lg border transition"
                        :class="
                          form.location.auto_checkout_enabled
                            ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                            : 'bg-white/5 text-white/60 border-white/15'
                        "
                      >
                        Auto Out
                      </button>
                    </div>

                    <div class="grid grid-cols-2 gap-2">
                      <div>
                        <label class="field-label">Min Stay (minutes)</label>
                        <input
                          v-model.number="form.location.minimum_stay_minutes"
                          type="number"
                          min="0"
                          max="60"
                          class="field"
                        />
                      </div>
                      <div>
                        <label class="field-label">Auto Checkout After (hours)</label>
                        <input
                          v-model.number="form.location.auto_checkout_after_hours"
                          type="number"
                          min="1"
                          max="24"
                          class="field"
                        />
                      </div>
                    </div>

                    <div>
                      <p class="field-label">Attendance Methods</p>
                      <div class="flex flex-wrap gap-1.5">
                        <button
                          v-for="option in METHOD_OPTIONS"
                          :key="option.value"
                          type="button"
                          @click="isMethodAvailable(option.value) && toggleCreateMethod(option.value)"
                          class="text-[10px] px-2.5 py-1 rounded-full border transition flex items-center gap-1"
                          :class="[
                            !isMethodAvailable(option.value)
                              ? 'bg-white/[0.02] text-white/25 border-white/[0.06] cursor-not-allowed'
                              : form.location.methods.includes(option.value)
                                ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                                : 'bg-white/5 text-white/60 border-white/15 hover:bg-white/10',
                          ]"
                          :disabled="!isMethodAvailable(option.value)"
                          :title="!isMethodAvailable(option.value) ? `Not available on ${form.plan} plan. Upgrade to enable.` : ''"
                        >
                          {{ option.label }}
                          <!-- Crown icon for unavailable methods -->
                          <svg
                            v-if="!isMethodAvailable(option.value)"
                            class="w-3 h-3 text-amber-400/60"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 1l2.39 4.22L17 6.27l-3.12 3.37L14.56 15 10 12.77 5.44 15l.68-5.36L3 6.27l4.61-1.05L10 1z" />
                          </svg>
                        </button>
                      </div>
                      <p
                        v-if="METHOD_OPTIONS.some((o) => !isMethodAvailable(o.value))"
                        class="text-[9px] opacity-30 mt-1.5"
                      >
                        ★ features require a plan upgrade — manage in Super Settings → Plan Management
                      </p>
                    </div>

                    <div v-if="form.location.methods.includes('gps_wifi')" class="space-y-2">
                      <div class="flex items-center justify-between">
                        <p class="field-label !mb-0">WiFi Networks</p>
                        <button
                          type="button"
                          @click="addCreateWifiNetwork"
                          class="text-[10px] px-2 py-1 rounded-lg bg-white/5 border border-white/15 hover:bg-white/10 transition"
                        >
                          + Add WiFi
                        </button>
                      </div>

                      <p
                        v-if="!form.location.wifi_networks.length"
                        class="text-[10px] text-white/50 bg-white/[0.03] border border-white/10 rounded-lg px-2.5 py-2"
                      >
                        No WiFi networks added yet. Add at least one for GPS + WiFi flow.
                      </p>

                      <div
                        v-for="(wifi, index) in form.location.wifi_networks"
                        :key="`create-wifi-${index}`"
                        class="grid grid-cols-[1fr_1fr_auto] gap-2"
                      >
                        <input v-model="wifi.ssid" placeholder="SSID" class="field" />
                        <input v-model="wifi.bssid" placeholder="BSSID" class="field" />
                        <button
                          type="button"
                          @click="removeCreateWifiNetwork(index)"
                          class="text-xs px-2 py-1.5 rounded-lg bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30 transition"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- ════════════════════════════════════════
           STEP 2 — Admin Account
      ════════════════════════════════════════ -->
            <div v-if="!isEditMode" v-show="currentStep === 1">
              <div class="rounded-2xl border border-white/10 bg-white/[0.04] overflow-hidden">
                <div class="px-5 py-4 border-b border-white/[0.06] flex items-center gap-3">
                  <div
                    class="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-500/20 flex items-center justify-center shrink-0"
                  >
                    <svg
                      class="w-4 h-4 text-blue-400"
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
                  </div>
                  <div>
                    <p class="text-sm font-semibold">First Admin Account</p>
                    <p class="text-[11px] opacity-40">This person will manage the company</p>
                  </div>
                </div>
                <div class="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="sm:col-span-2">
                    <label class="field-label">Full Name *</label>
                    <input
                      v-model="form.admin_name"
                      type="text"
                      required
                      placeholder="John Doe"
                      class="field"
                    />
                  </div>
                  <div>
                    <label class="field-label">Email Address *</label>
                    <input
                      v-model="form.admin_email"
                      type="email"
                      required
                      placeholder="john@acme.com"
                      class="field"
                    />
                  </div>
                  <div>
                    <label class="field-label">Password *</label>
                    <div class="relative">
                      <input
                        v-model="form.admin_password"
                        :type="showPassword ? 'text' : 'password'"
                        required
                        placeholder="Min 8 characters"
                        class="field pr-10"
                      />
                      <button
                        type="button"
                        @click="showPassword = !showPassword"
                        class="absolute right-3 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-80 transition"
                      >
                        <svg
                          v-if="showPassword"
                          class="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="2"
                          stroke="currentColor"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
                          />
                        </svg>
                        <svg
                          v-else
                          class="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="2"
                          stroke="currentColor"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                          />
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

           <!-- STEP 3 — Office Location -->

            <div v-if="!isEditMode" v-show="currentStep === 2">
              <div class="rounded-2xl border border-white/10 bg-white/[0.04] overflow-hidden">
                <div
                  class="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between"
                >
                  <div class="flex items-center gap-3">
                    <div
                      class="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/20 flex items-center justify-center shrink-0"
                    >
                      <svg
                        class="w-4 h-4 text-emerald-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="2"
                        stroke="currentColor"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                        />
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p class="text-sm font-semibold">Main Office Location</p>
                      <p class="text-[11px] opacity-40">
                        GPS coordinates for the attendance geofence
                      </p>
                    </div>
                  </div>
                  <span
                    class="text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 font-medium shrink-0"
                  >
                    Geofence required
                  </span>
                </div>

                <div class="p-5 space-y-4">
                  <!-- Info banner -->
                  <div
                    class="flex items-start gap-3 px-4 py-3 rounded-xl bg-blue-500/8 border border-blue-500/15"
                  >
                    <svg
                      class="w-4 h-4 text-blue-400 mt-0.5 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="2"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
                      />
                    </svg>
                    <div class="text-[11px] text-blue-300/70 space-y-0.5 leading-relaxed">
                      <p>
                        Enter the GPS coordinates of the client's office. Attendance geofence will
                        be active immediately on first login.
                      </p>
                      <p>
                        <span class="text-blue-300 font-medium">Get coordinates:</span> Google Maps
                        → find office → right-click on building → copy first line (lat, lng)
                      </p>
                    </div>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div class="sm:col-span-2">
                      <label class="field-label">Office Name *</label>
                      <input
                        v-model="form.location.name"
                        type="text"
                        required
                        placeholder="e.g. Head Office, Main Branch"
                        class="field"
                      />
                    </div>
                    <div class="sm:col-span-2">
                      <label class="field-label">Office Address</label>
                      <input
                        v-model="form.location.address"
                        type="text"
                        placeholder="e.g. #123 Norodom Blvd, Phnom Penh"
                        class="field"
                      />
                    </div>
                    <div>
                      <label class="field-label">
                        Latitude *
                        <span class="opacity-40 font-normal ml-1">(-90 to 90)</span>
                      </label>
                      <input
                        v-model.number="form.location.latitude"
                        type="number"
                        step="any"
                        required
                        placeholder="e.g. 11.5564"
                        class="field"
                        :class="latError ? 'border-red-500/50' : ''"
                        @blur="validateLat"
                      />
                      <p v-if="latError" class="text-[10px] text-red-400 mt-1">{{ latError }}</p>
                    </div>
                    <div>
                      <label class="field-label">
                        Longitude *
                        <span class="opacity-40 font-normal ml-1">(-180 to 180)</span>
                      </label>
                      <input
                        v-model.number="form.location.longitude"
                        type="number"
                        step="any"
                        required
                        placeholder="e.g. 104.9282"
                        class="field"
                        :class="lngError ? 'border-red-500/50' : ''"
                        @blur="validateLng"
                      />
                      <p v-if="lngError" class="text-[10px] text-red-400 mt-1">{{ lngError }}</p>
                    </div>
                    <div>
                      <label class="field-label">
                        Geofence Radius *
                        <span class="opacity-40 font-normal ml-1">(meters)</span>
                      </label>
                      <input
                        v-model.number="form.location.radius"
                        type="number"
                        min="10"
                        max="1000"
                        required
                        placeholder="50"
                        class="field"
                      />
                      <p class="text-[10px] opacity-30 mt-1">50–100m building · 200m+ campus</p>
                    </div>
                    <!-- Maps tip -->
                    <div
                      class="flex items-start gap-2 px-3 py-3 rounded-xl bg-white/[0.03] border border-white/[0.07] self-end"
                    >
                      <svg
                        class="w-3.5 h-3.5 opacity-25 mt-0.5 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="2"
                        stroke="currentColor"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                        />
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                        />
                      </svg>
                      <p class="text-[10px] opacity-35 leading-relaxed">
                        Google Maps → right-click the building → first line = coordinates (lat, lng)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Error -->
            <p
              v-if="error"
              class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3"
            >
              {{ error }}
            </p>

            <!-- ── Navigation Buttons ── -->
            <div class="flex items-center justify-between py-2">
              <button
                type="button"
                @click="prevStep"
                class="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition"
                :class="currentStep === 0 ? 'invisible pointer-events-none' : ''"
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
                    d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                  />
                </svg>
                Back
              </button>

              <div class="flex items-center gap-3">
                <span class="text-xs opacity-25">{{ currentStep + 1 }} / {{ steps.length }}</span>

                <!-- Next -->
                <button
                  v-if="currentStep < steps.length - 1"
                  type="button"
                  @click="nextStep"
                  class="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-300 border border-violet-500/30 transition"
                >
                  Next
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
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </button>

                <!-- Submit -->
                <button
                  v-else
                  type="submit"
                  :disabled="isSubmitDisabled"
                  class="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold bg-violet-500 hover:bg-violet-400 text-white transition disabled:opacity-40 shadow-lg shadow-violet-500/20"
                >
                  <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle
                      class="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      stroke-width="4"
                    />
                    <path
                      class="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  <svg
                    v-else
                    class="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2.5"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 4.5v15m7.5-7.5h-15"
                    />
                  </svg>
                  {{ loading ? (isEditMode ? 'Updating…' : 'Creating…') : isEditMode ? 'Update Company' : 'Create Company' }}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Transition>

    <!-- Backdrop -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-300 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[199] bg-black/60 backdrop-blur-sm"
        @click="close"
      ></div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { companiesAPI } from '@/api/superadmin/companies.api'
import { plansAPI } from '@/api/superadmin/settings.api'
import type { PlanFeatureMatrix } from '@/api/superadmin/settings.api'
import type {
  Company,
  CompanyPlan,
  CreateCompanyPayload,
  UpdateCompanyPayload,
} from '@/api/superadmin/companies.api'

// Props & Emits

const props = defineProps<{
  modelValue: boolean
  editData?: Company | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  saved: []
}>()

function close() {
  emit('update:modelValue', false)
}

const isEditMode = computed(() => Boolean(props.editData?.id))

// ─── Steps ───────────────────────────────────────────────────────────────────

const CREATE_STEPS = ['Company Info', 'Admin Account', 'Office Location'] as const
const EDIT_STEPS = ['Company Info'] as const
const steps = computed(() => (isEditMode.value ? EDIT_STEPS : CREATE_STEPS))
const currentStep = ref(0)

function nextStep() {
  if (currentStep.value < steps.value.length - 1) currentStep.value++
}
function prevStep() {
  if (currentStep.value > 0) currentStep.value--
}

// ─── Plans (live from API, with hardcoded fallback) ──────────────────────────

type PlanLimits = {
  max_employees: number
  max_locations: number
  max_departments: number
}

type PlanFeatures = PlanLimits & {
  gps_wifi: boolean
  qr_attendance: boolean
  auto_geofence: boolean
  payroll: boolean
  performance: boolean
  overtime_management: boolean
  leave_management: boolean
  reports_export: boolean
  custom_branding: boolean
  priority_support: boolean
  [key: string]: number | boolean
}

const FALLBACK_DEFAULTS: Record<CompanyPlan, PlanFeatures> = {
  free: {
    max_employees: 20, max_locations: 1, max_departments: 3,
    gps_wifi: false, qr_attendance: true, auto_geofence: true,
    payroll: false, performance: false, overtime_management: false,
    leave_management: true, reports_export: false, custom_branding: false, priority_support: false,
  },
  pro: {
    max_employees: 100, max_locations: 5, max_departments: 20,
    gps_wifi: true, qr_attendance: true, auto_geofence: true,
    payroll: true, performance: true, overtime_management: true,
    leave_management: true, reports_export: true, custom_branding: false, priority_support: false,
  },
  enterprise: {
    max_employees: 10000, max_locations: 100, max_departments: 100,
    gps_wifi: true, qr_attendance: true, auto_geofence: true,
    payroll: true, performance: true, overtime_management: true,
    leave_management: true, reports_export: true, custom_branding: true, priority_support: true,
  },
}

// This gets replaced with live data from the API when the modal opens
const planFeatures = ref<Record<CompanyPlan, PlanFeatures>>({ ...FALLBACK_DEFAULTS })
const planFeaturesLoading = ref(false)

// Map attendance method values to plan feature keys
const METHOD_FEATURE_MAP: Record<string, string | null> = {
  auto_geofence: 'auto_geofence',
  gps: null,           // GPS is always available
  gps_wifi: 'gps_wifi',
  qr: 'qr_attendance',
  manual: null,        // Manual is always available
}

/** Check if a method is available for the currently selected plan */
function isMethodAvailable(methodValue: string): boolean {
  const featureKey = METHOD_FEATURE_MAP[methodValue]
  if (!featureKey) return true // gps and manual are always available
  const features = planFeatures.value[form.value.plan]
  if (!features) return true
  return Boolean(features[featureKey])
}

async function fetchLivePlanFeatures() {
  planFeaturesLoading.value = true
  try {
    const res = await plansAPI.list()
    const livePlans = res.data.plans ?? res.data
    if (Array.isArray(livePlans)) {
      const updated: Record<string, PlanFeatures> = {}
      for (const p of livePlans) {
        const fb = FALLBACK_DEFAULTS[p.plan as CompanyPlan]
        updated[p.plan] = {
          max_employees: p.features.max_employees ?? fb?.max_employees ?? 20,
          max_locations: p.features.max_locations ?? fb?.max_locations ?? 3,
          max_departments: p.features.max_departments ?? fb?.max_departments ?? 3,
          gps_wifi: p.features.gps_wifi ?? fb?.gps_wifi ?? false,
          qr_attendance: p.features.qr_attendance ?? fb?.qr_attendance ?? true,
          auto_geofence: p.features.auto_geofence ?? fb?.auto_geofence ?? true,
          payroll: p.features.payroll ?? fb?.payroll ?? false,
          performance: p.features.performance ?? fb?.performance ?? false,
          overtime_management: p.features.overtime_management ?? fb?.overtime_management ?? false,
          leave_management: p.features.leave_management ?? fb?.leave_management ?? true,
          reports_export: p.features.reports_export ?? fb?.reports_export ?? false,
          custom_branding: p.features.custom_branding ?? fb?.custom_branding ?? false,
          priority_support: p.features.priority_support ?? fb?.priority_support ?? false,
        }
      }
      planFeatures.value = updated as Record<CompanyPlan, PlanFeatures>

      // Re-apply live limits to form for the currently selected plan
      if (!isEditMode.value) {
        const currentLimits = planFeatures.value[form.value.plan]
        if (currentLimits) {
          form.value.max_employees = currentLimits.max_employees
          form.value.max_locations = currentLimits.max_locations
          form.value.max_departments = currentLimits.max_departments
        }

        // Remove any selected methods that are now disabled for this plan
        form.value.location.methods = form.value.location.methods.filter(
          (m) => isMethodAvailable(m)
        )
        if (form.value.location.methods.length === 0) {
          // Ensure at least one method is selected
          const fallbackMethod = METHOD_OPTIONS.find((o) => isMethodAvailable(o.value))
          if (fallbackMethod) form.value.location.methods = [fallbackMethod.value]
        }
      }
    }
  } catch {
    // Silently fall back to hardcoded defaults
  } finally {
    planFeaturesLoading.value = false
  }
}

const plans = computed(() => [
  {
    value: 'free' as CompanyPlan,
    label: 'Free',
    desc: `Up to ${planFeatures.value.free?.max_employees ?? 20} employees`,
  },
  {
    value: 'pro' as CompanyPlan,
    label: 'Pro',
    desc: `Up to ${planFeatures.value.pro?.max_employees ?? 100} employees`,
  },
  {
    value: 'enterprise' as CompanyPlan,
    label: 'Enterprise',
    desc: 'Unlimited',
  },
])

const METHOD_OPTIONS = [
  { value: 'auto_geofence', label: 'Auto Geofence' },
  { value: 'gps', label: 'GPS' },
  { value: 'gps_wifi', label: 'GPS + WiFi' },
  { value: 'qr', label: 'QR' },
  { value: 'manual', label: 'Manual' },
] as const

// ─── State ───────────────────────────────────────────────────────────────────

const showPassword = ref(false)
const loading = ref(false)
const error = ref('')
const latError = ref('')
const lngError = ref('')

const hasCoordErrors = computed(() => !!(latError.value || lngError.value))
const isSubmitDisabled = computed(() => loading.value || (!isEditMode.value && hasCoordErrors.value))

function validateLat() {
  const v = form.value.location.latitude
  if (v === null) {
    latError.value = ''
    return
  }
  latError.value = v < -90 || v > 90 ? 'Must be between -90 and 90' : ''
}

function validateLng() {
  const v = form.value.location.longitude
  if (v === null) {
    lngError.value = ''
    return
  }
  lngError.value = v < -180 || v > 180 ? 'Must be between -180 and 180' : ''
}

// ─── Form ─────────────────────────────────────────────────────────────────────

type CompanyFormState = {
  name: string
  address: string
  contact_email: string
  contact_phone: string
  plan: 'free' | 'pro' | 'enterprise'
  max_employees: number
  max_locations: number
  max_departments: number
  plan_expires_at: string
  timezone: string
  admin_name: string
  admin_email: string
  admin_password: string
  location: {
    name: string
    address: string
    latitude: number | null
    longitude: number | null
    radius: number
    is_active: boolean
    auto_checkin_enabled: boolean
    auto_checkout_enabled: boolean
    minimum_stay_minutes: number
    auto_checkout_after_hours: number
    methods: string[]
    wifi_networks: Array<{ ssid: string; bssid: string }>
  }
}

const commonTimezones = [
  { value: 'Asia/Phnom_Penh', label: 'Asia/Phnom Penh (UTC+7)' },
  { value: 'Asia/Bangkok', label: 'Asia/Bangkok (UTC+7)' },
  { value: 'Asia/Ho_Chi_Minh', label: 'Asia/Ho Chi Minh (UTC+7)' },
  { value: 'Asia/Singapore', label: 'Asia/Singapore (UTC+8)' },
  { value: 'Asia/Kuala_Lumpur', label: 'Asia/Kuala Lumpur (UTC+8)' },
  { value: 'Asia/Jakarta', label: 'Asia/Jakarta (UTC+7)' },
  { value: 'Asia/Manila', label: 'Asia/Manila (UTC+8)' },
  { value: 'Asia/Tokyo', label: 'Asia/Tokyo (UTC+9)' },
  { value: 'Asia/Seoul', label: 'Asia/Seoul (UTC+9)' },
  { value: 'Asia/Shanghai', label: 'Asia/Shanghai (UTC+8)' },
  { value: 'Asia/Hong_Kong', label: 'Asia/Hong Kong (UTC+8)' },
  { value: 'Asia/Kolkata', label: 'Asia/Kolkata (UTC+5:30)' },
  { value: 'Asia/Dubai', label: 'Asia/Dubai (UTC+4)' },
  { value: 'Europe/London', label: 'Europe/London (UTC+0)' },
  { value: 'Europe/Paris', label: 'Europe/Paris (UTC+1)' },
  { value: 'America/New_York', label: 'America/New York (UTC-5)' },
  { value: 'America/Los_Angeles', label: 'America/Los Angeles (UTC-8)' },
  { value: 'Australia/Sydney', label: 'Australia/Sydney (UTC+11)' },
]

function createDefaultForm(): CompanyFormState {
  return {
    name: '',
    address: '',
    contact_email: '',
    contact_phone: '',
    plan: 'free',
    max_employees: planFeatures.value.free?.max_employees ?? 20,
    max_locations: planFeatures.value.free?.max_locations ?? 1,
    max_departments: planFeatures.value.free?.max_departments ?? 3,
    plan_expires_at: '',
    timezone: 'Asia/Phnom_Penh',
    admin_name: '',
    admin_email: '',
    admin_password: '',
    location: {
      name: 'Main Office',
      address: '',
      latitude: null,
      longitude: null,
      radius: 50,
      is_active: false,
      auto_checkin_enabled: true,
      auto_checkout_enabled: true,
      minimum_stay_minutes: 5,
      auto_checkout_after_hours: 12,
      methods: ['auto_geofence'],
      wifi_networks: [],
    },
  }
}

const form = ref<CompanyFormState>(createDefaultForm())

function hydrateFormFromCompany(company: Company): CompanyFormState {
  const defaults = createDefaultForm()
  const firstLocation = company.locations?.[0]

  return {
    ...defaults,
    name: company.name ?? '',
    address: company.address ?? '',
    contact_email: company.contact_email ?? '',
    contact_phone: company.contact_phone ?? '',
    plan: company.plan ?? defaults.plan,
    max_employees: company.max_employees ?? defaults.max_employees,
    max_locations: company.max_locations ?? defaults.max_locations,
    max_departments: company.max_departments ?? defaults.max_departments,
    plan_expires_at: company.plan_expires_at ? company.plan_expires_at.slice(0, 10) : '',
    timezone: company.timezone ?? defaults.timezone,
    location: {
      name: firstLocation?.name ?? defaults.location.name,
      address: firstLocation?.address ?? '',
      latitude: firstLocation?.latitude ?? null,
      longitude: firstLocation?.longitude ?? null,
      radius: firstLocation?.radius ?? defaults.location.radius,
      is_active: firstLocation?.is_active ?? defaults.location.is_active,
      auto_checkin_enabled:
        firstLocation?.auto_checkin_enabled ?? defaults.location.auto_checkin_enabled,
      auto_checkout_enabled:
        firstLocation?.auto_checkout_enabled ?? defaults.location.auto_checkout_enabled,
      minimum_stay_minutes:
        firstLocation?.minimum_stay_minutes ?? defaults.location.minimum_stay_minutes,
      auto_checkout_after_hours:
        firstLocation?.auto_checkout_after_hours ?? defaults.location.auto_checkout_after_hours,
      methods:
        firstLocation?.enabled_methods?.map((method) => method.method) ?? defaults.location.methods,
      wifi_networks:
        firstLocation?.wifi_networks?.map((network) => ({
          ssid: network.ssid,
          bssid: network.bssid ?? '',
        })) ?? defaults.location.wifi_networks,
    },
  }
}

function toggleCreateMethod(method: string) {
  const methods = form.value.location.methods
  if (methods.includes(method)) {
    if (methods.length === 1) {
      return
    }

    form.value.location.methods = methods.filter((m) => m !== method)
    return
  }

  form.value.location.methods = [...methods, method]
}

function addCreateWifiNetwork() {
  form.value.location.wifi_networks.push({ ssid: '', bssid: '' })
}

function removeCreateWifiNetwork(index: number) {
  form.value.location.wifi_networks.splice(index, 1)
}

function normalizePositiveInt(value: number): number | undefined {
  if (!Number.isFinite(value) || value < 1) {
    return undefined
  }

  return Math.floor(value)
}

function extractApiErrorMessage(errorValue: unknown, fallback: string): string {
  return (
    (errorValue as { response?: { data?: { message?: string } } })?.response?.data?.message ??
    (errorValue instanceof Error ? errorValue.message : fallback)
  )
}

watch(
  () => props.modelValue,
  async (open) => {
    if (!open) {
      return
    }

    currentStep.value = 0
    showPassword.value = false
    error.value = ''
    latError.value = ''
    lngError.value = ''

    if (props.editData) {
      form.value = hydrateFormFromCompany(props.editData)
    } else {
      // Fetch live plan features FIRST, then create form with live values
      await fetchLivePlanFeatures()
      form.value = createDefaultForm()
    }
  },
)

// Auto-fill plan limits and filter methods when plan changes (only on create)
watch(
  () => form.value.plan,
  (newPlan) => {
    if (isEditMode.value) return
    const limits = planFeatures.value[newPlan]
    if (limits) {
      form.value.max_employees = limits.max_employees
      form.value.max_locations = limits.max_locations
      form.value.max_departments = limits.max_departments
    }

    // Remove methods not available on the new plan
    form.value.location.methods = form.value.location.methods.filter(
      (m) => isMethodAvailable(m)
    )
    if (form.value.location.methods.length === 0) {
      const fallbackMethod = METHOD_OPTIONS.find((o) => isMethodAvailable(o.value))
      if (fallbackMethod) form.value.location.methods = [fallbackMethod.value]
    }
  },
)

watch(
  () => props.editData,
  (company) => {
    if (!props.modelValue || !company) {
      return
    }

    form.value = hydrateFormFromCompany(company)
    currentStep.value = 0
  },
)

// ─── Submit ───────────────────────────────────────────────────────────────────

async function handleSubmit() {
  loading.value = true
  error.value = ''

  try {
    if (isEditMode.value && props.editData) {
      const payload: UpdateCompanyPayload = {
        name: form.value.name.trim(),
        address: form.value.address.trim() || undefined,
        contact_email: form.value.contact_email.trim() || undefined,
        contact_phone: form.value.contact_phone.trim() || undefined,
        max_employees: normalizePositiveInt(form.value.max_employees),
        max_locations: normalizePositiveInt(form.value.max_locations),
        max_departments: normalizePositiveInt(form.value.max_departments),
        timezone: form.value.timezone || undefined,
      }

      await companiesAPI.update(props.editData.id, payload)
      emit('saved')
      close()
      return
    }

    validateLat()
    validateLng()
    if (hasCoordErrors.value) {
      return
    }

    const payload: CreateCompanyPayload = {
      name: form.value.name.trim(),
      address: form.value.address.trim() || undefined,
      contact_email: form.value.contact_email.trim() || undefined,
      contact_phone: form.value.contact_phone.trim() || undefined,
      plan: form.value.plan,
      max_employees: normalizePositiveInt(form.value.max_employees),
      max_locations: normalizePositiveInt(form.value.max_locations),
      max_departments: normalizePositiveInt(form.value.max_departments),
      timezone: form.value.timezone || undefined,
      plan_expires_at: form.value.plan_expires_at || undefined,
      admin_name: form.value.admin_name.trim(),
      admin_email: form.value.admin_email.trim(),
      admin_password: form.value.admin_password,
      location: {
        name: form.value.location.name.trim() || undefined,
        address: form.value.location.address.trim() || undefined,
        latitude: form.value.location.latitude ?? undefined,
        longitude: form.value.location.longitude ?? undefined,
        radius: normalizePositiveInt(form.value.location.radius),
        is_active: form.value.location.is_active,
        auto_checkin_enabled: form.value.location.auto_checkin_enabled,
        auto_checkout_enabled: form.value.location.auto_checkout_enabled,
        minimum_stay_minutes: normalizePositiveInt(form.value.location.minimum_stay_minutes) ?? 0,
        auto_checkout_after_hours:
          normalizePositiveInt(form.value.location.auto_checkout_after_hours) ?? 12,
        methods: form.value.location.methods.length
          ? Array.from(new Set(form.value.location.methods))
          : ['auto_geofence'],
        wifi_networks: form.value.location.wifi_networks
          .map((network) => ({
            ssid: network.ssid.trim(),
            bssid: network.bssid.trim() || null,
          }))
          .filter((network) => network.ssid.length > 0),
      },
    }

    await companiesAPI.create(payload)
    emit('saved')
    close()
  } catch (e: unknown) {
    error.value = extractApiErrorMessage(
      e,
      isEditMode.value ? 'Failed to update company.' : 'Failed to create company.',
    )
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.field-label {
  display: block;
  font-size: 0.7rem;
  font-weight: 600;
  opacity: 0.5;
  margin-bottom: 0.375rem;
  letter-spacing: 0.01em;
}

.field {
  width: 100%;
  background: rgb(255 255 255 / 0.06);
  border: 1px solid rgb(255 255 255 / 0.12);
  border-radius: 0.75rem;
  padding: 0.6rem 0.875rem;
  font-size: 0.875rem;
  color: inherit;
  transition: border-color 0.15s ease;
  outline: none;
}

.field:focus {
  border-color: rgb(139 92 246 / 0.5);
  background: rgb(255 255 255 / 0.08);
}

.field::placeholder {
  color: rgb(255 255 255 / 0.2);
}

.field[type='date']::-webkit-calendar-picker-indicator {
  filter: invert(0.5);
  cursor: pointer;
}
</style>
