<template>
  <div
    class="fixed inset-0 -z-20 transition-all duration-700"
    :style="
      isLight
        ? 'background: linear-gradient(135deg, #ede9fe 0%, #f0f9ff 50%, #fce7f3 100%)'
        : 'background: linear-gradient(135deg, #1a0533, #2d1b69, #1e1b4b)'
    "
  ></div>

  <div class="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="blob blob-3"></div>
    <div class="blob blob-4"></div>
  </div>

  <div
    class="min-h-screen relative z-10"
    :style="{
      color: isLight ? 'var(--font-color-light, #334155)' : 'var(--font-color-dark, #bfdbfe)',
    }"
  >
    <div class="relative z-50">
      <!-- Mobile Overlay -->
      <div
        v-show="mobileOpen"
        @click="mobileOpen = false"
        class="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
      ></div>

      <!-- Sidebar -->
      <aside
        class="fixed top-0 left-0 h-full z-50 flex flex-col p-3 transition-[width,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        :class="[mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0']"
        :style="getSidebarWidth()"
      >
        <div
          class="flex flex-col h-full glass-card rounded-2xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <!-- Logo Header -->
          <div
            class="flex items-center border-b border-white/10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            :class="sidebarOpen ? 'gap-3 px-4 py-5' : 'flex-col gap-2 px-2 py-4'"
          >
            <router-link
              to="/superadmin/home"
              class="flex items-center gap-3 shrink-0"
              :class="!sidebarOpen && 'justify-center'"
            >
              <div
                class="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/25 shrink-0"
              >
                <svg
                  class="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                  />
                </svg>
              </div>
              <span
                v-show="sidebarOpen"
                class="font-bold text-base whitespace-nowrap overflow-hidden"
                >G2FA</span
              >
            </router-link>
            <button
              @click="toggleSidebar()"
              class="hidden lg:flex p-1.5 rounded-lg hover:bg-white/10 transition shrink-0 opacity-50 hover:opacity-100"
              :class="sidebarOpen ? 'ml-auto' : 'mx-auto'"
            >
              <svg
                v-show="sidebarOpen"
                class="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15.75 19.5 8.25 12l7.5-7.5"
                />
              </svg>
              <svg
                v-show="!sidebarOpen"
                class="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </div>

          <!-- Navigation -->
          <nav
            class="flex-1 overflow-y-auto space-y-1 sidebar-scroll transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            :class="sidebarOpen ? 'p-2' : 'p-1.5'"
          >
            <!-- Main nav: Dashboard, Profile, Docs -->
            <router-link
              v-for="item in mainNavItems"
              :key="item.to"
              :to="item.to"
              class="flex items-center rounded-xl transition-all duration-200 group"
              :class="[
                isActive(item.to)
                  ? 'bg-white/15 border border-white/20'
                  : 'hover:bg-white/[0.08] border border-transparent',
                sidebarOpen ? 'gap-3 px-3 py-2.5' : 'justify-center px-1 py-2.5',
              ]"
              :title="!sidebarOpen ? item.label : ''"
            >
              <div
                class="rounded-lg flex items-center justify-center shrink-0"
                :class="
                  isActive(item.to)
                    ? item.activeBg + ' ' + item.activeColor
                    : 'text-white/50 group-hover:text-white/80'
                "
                style="width: 28px; height: 28px"
              >
                <svg
                  style="width: 20px; height: 20px"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                  v-html="item.path"
                ></svg>
              </div>
              <span
                v-show="sidebarOpen"
                class="font-medium whitespace-nowrap"
                :class="isActive(item.to) ? '' : 'opacity-70 group-hover:opacity-100'"
                style="font-size: 15px"
                >{{ item.label }}</span
              >
            </router-link>

            <!-- ── Super Admin Section ── -->
            <div class="pt-2 pb-1 px-3" v-show="sidebarOpen">
              <p class="text-[10px] font-bold uppercase tracking-widest opacity-30">Super Admin</p>
            </div>

            <!-- Broadcasts -->
            <router-link
              to="/superadmin/broadcasts"
              class="flex items-center rounded-xl transition-all duration-200 group"
              :class="[
                isActive('/superadmin/broadcasts')
                  ? 'bg-white/15 border border-white/20'
                  : 'hover:bg-white/[0.08] border border-transparent',
                sidebarOpen ? 'gap-3 px-3 py-2.5' : 'justify-center px-1 py-2.5',
              ]"
              :title="!sidebarOpen ? 'Broadcasts' : ''"
            >
              <div
                class="rounded-lg flex items-center justify-center shrink-0"
                :class="
                  isActive('/superadmin/broadcasts')
                    ? 'bg-rose-500/20 text-rose-400'
                    : 'text-white/50 group-hover:text-white/80'
                "
                style="width: 28px; height: 28px"
              >
                <svg
                  style="width: 20px; height: 20px"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 0 1-1.44-4.282m3.102.069a18.03 18.03 0 0 1-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 0 1 8.835 2.535M10.34 6.66a23.847 23.847 0 0 0 8.835-2.535m0 0A23.74 23.74 0 0 0 18.795 3m.38 1.125a23.91 23.91 0 0 1 1.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 0 0 1.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 0 1 0 3.46"
                  />
                </svg>
              </div>
              <span
                v-show="sidebarOpen"
                class="font-medium whitespace-nowrap"
                :class="
                  isActive('/superadmin/broadcasts') ? '' : 'opacity-70 group-hover:opacity-100'
                "
                style="font-size: 15px"
                >Broadcasts</span
              >
            </router-link>

            <!-- Users -->
            <router-link
              to="/superadmin/users"
              class="flex items-center rounded-xl transition-all duration-200 group"
              :class="[
                isActive('/superadmin/users')
                  ? 'bg-white/15 border border-white/20'
                  : 'hover:bg-white/[0.08] border border-transparent',
                sidebarOpen ? 'gap-3 px-3 py-2.5' : 'justify-center px-1 py-2.5',
              ]"
              :title="!sidebarOpen ? 'Users' : ''"
            >
              <div
                class="rounded-lg flex items-center justify-center shrink-0"
                :class="
                  isActive('/superadmin/users')
                    ? 'bg-cyan-500/20 text-cyan-400'
                    : 'text-white/50 group-hover:text-white/80'
                "
                style="width: 28px; height: 28px"
              >
                <svg
                  style="width: 20px; height: 20px"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
                  />
                </svg>
              </div>
              <span
                v-show="sidebarOpen"
                class="font-medium whitespace-nowrap"
                :class="isActive('/superadmin/users') ? '' : 'opacity-70 group-hover:opacity-100'"
                style="font-size: 15px"
                >Users</span
              >
            </router-link>

            <!-- Settings Dropdown -->
            <div>
              <button
                @click="toggleSettings()"
                class="w-full flex items-center rounded-xl transition-all duration-200 group"
                :class="[
                  route.path === '/superadmin/default-settings'
                    ? 'bg-white/15 border border-white/20'
                    : 'hover:bg-white/[0.08] border border-transparent',
                  sidebarOpen ? 'gap-3 px-3 py-2.5' : 'justify-center px-1 py-2.5',
                ]"
                :title="!sidebarOpen ? 'Settings' : ''"
              >
                <div
                  class="rounded-lg flex items-center justify-center shrink-0"
                  :class="
                    route.path === '/superadmin/default-settings'
                      ? 'bg-amber-500/20 text-amber-400'
                      : 'text-white/50 group-hover:text-white/80'
                  "
                  style="width: 28px; height: 28px"
                >
                  <svg
                    style="width: 20px; height: 20px"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                  </svg>
                </div>
                <span
                  v-show="sidebarOpen"
                  class="flex-1 font-medium whitespace-nowrap text-left"
                  :class="
                    route.path === '/superadmin/default-settings'
                      ? ''
                      : 'opacity-70 group-hover:opacity-100'
                  "
                  style="font-size: 15px"
                  >Settings</span
                >
                <svg
                  v-show="sidebarOpen"
                  class="w-4 h-4 shrink-0 opacity-40 transition-transform duration-200"
                  :class="settingsOpen ? 'rotate-180' : ''"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>

              <!-- Settings Sub-items — now pointing to real routes -->
              <div
                v-show="settingsOpen && sidebarOpen"
                class="ml-5 mt-0.5 pl-3 border-l border-white/10 space-y-0.5"
              >
                <router-link
                  v-for="item in defaultSettingsSubItems"
                  :key="item.section"
                  :to="'/superadmin/default-settings?section=' + item.section"
                  class="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-150"
                  :class="
                    isSettingsSection(item.section)
                      ? 'bg-white/10 opacity-100 font-medium'
                      : 'opacity-50 hover:opacity-80 hover:bg-white/5'
                  "
                  style="font-size: 13px"
                >
                  <span>{{ item.label }}</span>
                  <svg
                    v-if="isSettingsSection(item.section)"
                    class="w-3 h-3 ml-auto opacity-60"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2.5"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="m8.25 4.5 7.5 7.5-7.5 7.5"
                    />
                  </svg>
                </router-link>
              </div>
            </div>

            <!-- ── Platform Section ── -->
            <div class="pt-3 pb-1 px-3" v-show="sidebarOpen">
              <p class="text-[10px] font-bold uppercase tracking-widest opacity-30">Platform</p>
            </div>

            <router-link
              v-for="item in platformNavItems"
              :key="item.to"
              :to="item.to"
              class="flex items-center rounded-xl transition-all duration-200 group"
              :class="[
                isActive(item.to) || route.path.startsWith(item.to)
                  ? 'bg-white/15 border border-white/20'
                  : 'hover:bg-white/[0.08] border border-transparent',
                sidebarOpen ? 'gap-3 px-3 py-2.5' : 'justify-center px-1 py-2.5',
              ]"
              :title="!sidebarOpen ? item.label : ''"
            >
              <div
                class="rounded-lg flex items-center justify-center shrink-0"
                :class="
                  isActive(item.to) || route.path.startsWith(item.to)
                    ? item.activeBg + ' ' + item.activeColor
                    : 'text-white/50 group-hover:text-white/80'
                "
                style="width: 28px; height: 28px"
              >
                <svg
                  style="width: 20px; height: 20px"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                  v-html="item.path"
                ></svg>
              </div>
              <span
                v-show="sidebarOpen"
                class="font-medium whitespace-nowrap"
                :class="
                  isActive(item.to) || route.path.startsWith(item.to)
                    ? ''
                    : 'opacity-70 group-hover:opacity-100'
                "
                style="font-size: 15px"
                >{{ item.label }}</span
              >
            </router-link>
            <!-- ── Super Settings (last tab) ── -->
            <div>
              <button
                @click="toggleSuperSettings()"
                class="w-full flex items-center rounded-xl transition-all duration-200 group"
                :class="[
                  route.path.startsWith('/superadmin/settings')
                    ? 'bg-white/15 border border-white/20'
                    : 'hover:bg-white/[0.08] border border-transparent',
                  sidebarOpen ? 'gap-3 px-3 py-2.5' : 'justify-center px-1 py-2.5',
                ]"
                :title="!sidebarOpen ? 'Super Settings' : ''"
              >
                <div
                  class="rounded-lg flex items-center justify-center shrink-0"
                  :class="
                    route.path.startsWith('/superadmin/settings')
                      ? 'bg-violet-500/20 text-violet-400'
                      : 'text-white/50 group-hover:text-white/80'
                  "
                  style="width: 28px; height: 28px"
                >
                  <svg
                    style="width: 20px; height: 20px"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                    />
                  </svg>
                </div>
                <span
                  v-show="sidebarOpen"
                  class="flex-1 font-medium whitespace-nowrap text-left"
                  :class="
                    route.path.startsWith('/superadmin/settings')
                      ? ''
                      : 'opacity-70 group-hover:opacity-100'
                  "
                  style="font-size: 15px"
                  >Super Settings</span
                >
                <svg
                  v-show="sidebarOpen"
                  class="w-4 h-4 shrink-0 opacity-40 transition-transform duration-200"
                  :class="superSettingsOpen ? 'rotate-180' : ''"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>

              <!-- Super Settings Sub-items -->
              <div
                v-show="superSettingsOpen && sidebarOpen"
                class="ml-5 mt-0.5 pl-3 border-l border-white/10 space-y-0.5"
              >
                <router-link
                  v-for="item in settingsSubItems"
                  :key="item.to"
                  :to="item.to"
                  class="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-150"
                  :class="
                    route.path === item.to
                      ? 'bg-white/10 opacity-100 font-medium'
                      : 'opacity-50 hover:opacity-80 hover:bg-white/5'
                  "
                  style="font-size: 13px"
                >
                  <span>{{ item.label }}</span>
                  <svg
                    v-if="route.path === item.to"
                    class="w-3 h-3 ml-auto opacity-60"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2.5"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="m8.25 4.5 7.5 7.5-7.5 7.5"
                    />
                  </svg>
                </router-link>
              </div>
            </div>
          </nav>
          <!-- Bottom: User -->
          <div class="border-t border-white/10 p-2 space-y-1">
            <div
              class="flex items-center rounded-xl hover:bg-white/[0.08] transition group"
              :class="sidebarOpen ? 'gap-3 px-3 py-2.5' : 'justify-center px-1 py-2.5'"
            >
              <div
                class="rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shrink-0 text-white text-xs font-bold overflow-hidden"
                style="width: 28px; height: 28px"
                :title="!sidebarOpen ? authStore.user?.name : ''"
              >
                <img
                  v-if="authStore.user?.profilePhoto"
                  :src="authStore.user.profilePhoto"
                  :alt="authStore.user?.name"
                  class="w-full h-full object-cover"
                />
                <template v-else>{{ userInitial }}</template>
              </div>
              <div v-show="sidebarOpen" class="flex-1 min-w-0">
                <p class="font-medium truncate" style="font-size: 15px">
                  {{ authStore.user?.name }}
                </p>
                <p class="text-[11px] opacity-40 truncate">{{ authStore.user?.email }}</p>
              </div>
              <button
                v-show="sidebarOpen"
                @click="handleLogout"
                class="p-1.5 rounded-lg hover:bg-white/10 transition opacity-40 hover:opacity-100"
                title="Log Out"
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
                    d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </aside>

      <!-- Mobile Toggle Button -->
      <button
        @click="mobileOpen = !mobileOpen"
        class="fixed top-4 left-4 z-40 p-2.5 rounded-xl glass-card lg:hidden transition-opacity"
        :class="mobileOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </button>

      <!-- Mobile Close Button -->
      <button
        v-show="mobileOpen"
        @click="mobileOpen = false"
        class="fixed top-7 z-50 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition lg:hidden"
        :style="{ left: sidebarWidth - 40 + 'px' }"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>

      <!-- Floating Sidebar Toggle (desktop) -->
      <button
        @click="toggleSidebar()"
        class="fixed z-[60] hidden lg:flex items-center justify-center w-7 h-7 rounded-full border border-white/15 backdrop-blur-xl shadow-lg shadow-black/10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:bg-white/20 cursor-pointer group"
        :class="sidebarOpen ? 'bg-white/10' : 'bg-white/15'"
        :style="`top: 50%; transform: translateY(-50%); left: ${(sidebarOpen ? sidebarWidth : sidebarCollapsed) - 2}px`"
      >
        <svg
          class="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-all duration-300"
          :class="sidebarOpen ? '' : 'rotate-180'"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2.5"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>
    </div>

    <!-- Main Content Area -->
    <div
      class="min-h-screen flex flex-col transition-[margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      :style="
        !isDesktop
          ? ''
          : sidebarOpen
            ? `margin-left: ${sidebarWidth}px`
            : `margin-left: ${sidebarCollapsed}px`
      "
    >
      <!-- Maintenance Banner -->
      <MaintenanceBanner />

      <!-- Header -->
      <header class="glass-card rounded-2xl mx-4 mt-4 mb-4 z-30" style="overflow: visible">
        <div class="px-5 py-3 flex items-center justify-between gap-4">
          <div class="flex items-center gap-4 flex-1">
            <div class="relative">
              <svg
                class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search..."
                class="w-48 lg:w-64 bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-1.5 text-sm placeholder:opacity-30 focus:outline-none focus:border-white/25 transition"
              />
            </div>
          </div>
          <div class="hidden md:flex items-center gap-2 text-sm">
            <svg
              class="w-4 h-4 text-purple-400 shrink-0"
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
            <span class="opacity-60">{{ formattedDate }}</span>
            <span class="font-semibold">{{ formattedTime }}</span>
            <span class="text-[10px] opacity-40">{{ fullTimezone }}</span>
          </div>
          <div class="flex items-center gap-2">
            <button @click="toggleTheme" class="p-1.5 rounded-lg hover:bg-white/10 transition">
              <svg
                v-if="!isLight"
                class="w-5 h-5 opacity-60"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                />
              </svg>
              <svg
                v-else
                class="w-5 h-5 opacity-60"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                />
              </svg>
            </button>
            <div class="h-6 w-px bg-white/10"></div>

            <!-- Notification Bell with Dropdown -->
            <div class="relative" ref="notifDropdownRef">
              <button
                @click="toggleNotifDropdown"
                class="relative p-1.5 rounded-lg hover:bg-white/10 transition"
                id="sa-notification-bell"
              >
                <svg
                  class="w-5 h-5 opacity-60"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                  />
                </svg>
                <span
                  v-if="notifCount > 0"
                  class="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center animate-pulse"
                >{{ notifCount > 99 ? '99+' : notifCount }}</span>
              </button>

              <!-- Dropdown -->
              <Transition name="notif-dropdown">
                <div
                  v-if="showNotifDropdown"
                  class="absolute right-0 top-12 w-96 max-h-[480px] rounded-2xl shadow-2xl overflow-hidden z-50 border border-white/10"
                  :style="isLight
                    ? 'background: rgba(255,255,255,0.97)'
                    : 'background: rgba(15,20,35,0.97)'"
                >
                  <!-- Header -->
                  <div class="flex items-center justify-between px-5 py-4 border-b border-white/10">
                    <h3 class="font-semibold text-sm">Notifications</h3>
                    <button
                      v-if="notifCount > 0"
                      @click="handleMarkAllRead"
                      class="text-xs text-violet-400 hover:text-violet-300 transition"
                    >Mark all read</button>
                  </div>

                  <!-- Loading -->
                  <div v-if="notifLoading" class="flex items-center justify-center py-12">
                    <div class="w-6 h-6 border-2 border-violet-400 border-t-transparent rounded-full animate-spin"></div>
                  </div>

                  <!-- Empty -->
                  <div v-else-if="notifList.length === 0" class="flex flex-col items-center justify-center py-12 opacity-40">
                    <svg class="w-10 h-10 mb-3 opacity-30" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
                    </svg>
                    <p class="text-sm">No notifications yet</p>
                  </div>

                  <!-- List -->
                  <div v-else class="overflow-y-auto max-h-[360px] divide-y divide-white/5">
                    <div
                      v-for="n in notifList"
                      :key="n.id"
                      @click="handleNotifClick(n)"
                      class="px-5 py-3.5 hover:bg-white/5 transition cursor-pointer flex gap-3"
                      :class="{ 'opacity-50': n.is_read }"
                    >
                      <div class="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-sm"
                        :class="getNotifBg(n.type)">
                        {{ getNotifEmoji(n.type) }}
                      </div>
                      <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium truncate">{{ n.title }}</p>
                        <p class="text-xs opacity-60 truncate mt-0.5">{{ n.body }}</p>
                        <p class="text-[10px] opacity-40 mt-1">{{ timeAgo(n.created_at) }}</p>
                      </div>
                      <div v-if="!n.is_read" class="shrink-0 mt-1.5">
                        <div class="w-2 h-2 bg-violet-400 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </Transition>
            </div>

            <div class="h-6 w-px bg-white/10"></div>
            <span
              class="px-2 py-1 rounded-lg bg-violet-500/20 text-violet-400 text-[11px] font-semibold uppercase tracking-wider"
              >Super Admin</span
            >
            <router-link
              to="/superadmin/profile"
              class="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl hover:bg-white/[0.08] transition"
            >
              <div
                class="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold overflow-hidden"
              >
                <img
                  v-if="authStore.user?.profilePhoto"
                  :src="authStore.user.profilePhoto"
                  :alt="authStore.user?.name"
                  class="w-full h-full object-cover"
                />
                <template v-else>{{ userInitial }}</template>
              </div>
              <div class="hidden sm:block">
                <p class="text-sm font-medium leading-tight">{{ authStore.user?.name }}</p>
              </div>
            </router-link>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1">
        <slot />
      </main>

      <!-- Footer -->
      <footer class="glass-card rounded-2xl mx-4 mb-4">
        <div class="px-5 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p class="opacity-50">&copy; {{ currentYear }} G2FA. All rights reserved.</p>
          <div class="flex items-center gap-4">
            <router-link to="/terms" class="opacity-50 hover:opacity-100 transition"
              >Terms</router-link
            >
            <router-link to="/privacy" class="opacity-50 hover:opacity-100 transition"
              >Privacy</router-link
            >
            <router-link to="/superadmin/docs" class="opacity-50 hover:opacity-100 transition"
              >Docs</router-link
            >
          </div>
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { useUIStore } from '@/stores/ui.store'
import { useMaintenanceStore } from '@/stores/maintenance.store'
import { superAdminNotificationsApi } from '@/api/superadmin/notifications.api'
import MaintenanceBanner from '@/components/shared/MaintenanceBanner.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const uiStore = useUIStore()
const maintenanceStore = useMaintenanceStore()

const sidebarWidth = 360
const sidebarCollapsed = 72
const sidebarOpen = ref(true)
const mobileOpen = ref(false)
const settingsOpen = ref(false)
const superSettingsOpen = ref(false)
const isDesktop = ref(window.innerWidth >= 1024)

// Notification state
const notifCount = ref(0)
const showNotifDropdown = ref(false)
const notifLoading = ref(false)
const notifList = ref<any[]>([])
const notifDropdownRef = ref<HTMLElement | null>(null)
let notifPollTimer: ReturnType<typeof setInterval> | null = null

const isLight = computed(() => uiStore.theme === 'light')
const userInitial = computed(() => authStore.user?.name?.charAt(0).toUpperCase() ?? 'S')
const currentYear = new Date().getFullYear()

const now = ref(new Date())
let clockInterval: ReturnType<typeof setInterval> | null = null
const appTimezone = 'Asia/Phnom_Penh'

const fullTimezone = computed(() => appTimezone.replace('_', ' ').split('/').pop() || '')
const formattedDate = computed(() =>
  now.value.toLocaleDateString('en-US', {
    timeZone: appTimezone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }),
)
const formattedTime = computed(() =>
  now.value.toLocaleTimeString('en-US', {
    timeZone: appTimezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }),
)

function isActive(path: string): boolean {
  return route.path === path
}

function getSidebarWidth(): string {
  if (!isDesktop.value) return `width: ${sidebarWidth}px`
  return sidebarOpen.value ? `width: ${sidebarWidth}px` : `width: ${sidebarCollapsed}px`
}

function toggleSidebar() {
  sidebarOpen.value = !sidebarOpen.value
}

function toggleSettings() {
  settingsOpen.value = !settingsOpen.value
  if (!sidebarOpen.value) {
    sidebarOpen.value = true
    settingsOpen.value = true
  }
}

function toggleSuperSettings() {
  superSettingsOpen.value = !superSettingsOpen.value
  if (!sidebarOpen.value) {
    sidebarOpen.value = true
    superSettingsOpen.value = true
  }
}

function toggleTheme() {
  uiStore.toggleTheme()
}

async function handleLogout() {
  await authStore.logout()
  router.push('/login')
}

// ── Notification Functions ──
async function fetchNotifCount() {
  try {
    const { data } = await superAdminNotificationsApi.getUnreadCount()
    notifCount.value = data.unread_count ?? 0
  } catch {}
}

async function fetchNotifList() {
  notifLoading.value = true
  try {
    const { data } = await superAdminNotificationsApi.getNotifications({ per_page: 15 })
    notifList.value = data.data ?? []
  } catch {
    notifList.value = []
  } finally {
    notifLoading.value = false
  }
}

function toggleNotifDropdown() {
  showNotifDropdown.value = !showNotifDropdown.value
  if (showNotifDropdown.value) fetchNotifList()
}

async function handleMarkAllRead() {
  try {
    await superAdminNotificationsApi.markAllRead()
    notifCount.value = 0
    notifList.value = notifList.value.map((n: any) => ({ ...n, is_read: true }))
  } catch {}
}

async function handleNotifClick(n: any) {
  if (!n.is_read) {
    try {
      await superAdminNotificationsApi.markRead(n.id)
      n.is_read = true
      notifCount.value = Math.max(0, notifCount.value - 1)
    } catch {}
  }
}

function getNotifEmoji(type: string): string {
  const m: Record<string, string> = {
    unlock_request: '🔓', new_leave_request: '📋', leave_approved: '✅', leave_rejected: '❌',
    overtime_request: '⏰', checkin_confirmed: '📍', late_arrival: '⚠️', geofence_violation: '🚨',
    absent_alert: '🔴', daily_summary: '📊', broadcast: '📢', announcement: '📢', new_device_login: '📱',
  }
  return m[type] || '🔔'
}

function getNotifBg(type: string): string {
  const m: Record<string, string> = {
    unlock_request: 'bg-amber-500/20', leave_approved: 'bg-green-500/20', leave_rejected: 'bg-red-500/20',
    geofence_violation: 'bg-red-500/20', absent_alert: 'bg-red-500/20', broadcast: 'bg-violet-500/20',
  }
  return m[type] || 'bg-white/10'
}

function timeAgo(dateStr: string): string {
  const now = new Date()
  const d = new Date(dateStr)
  const min = Math.floor((now.getTime() - d.getTime()) / 60000)
  if (min < 1) return 'Just now'
  if (min < 60) return `${min}m ago`
  const hr = Math.floor(min / 60)
  if (hr < 24) return `${hr}h ago`
  const day = Math.floor(hr / 24)
  if (day < 7) return `${day}d ago`
  return d.toLocaleDateString()
}

function handleClickOutside(event: MouseEvent) {
  if (notifDropdownRef.value && !notifDropdownRef.value.contains(event.target as Node)) {
    showNotifDropdown.value = false
  }
}

function handleViewport() {
  isDesktop.value = window.innerWidth >= 1024
  if (!isDesktop.value) mobileOpen.value = false
}

onMounted(() => {
  clockInterval = setInterval(() => {
    now.value = new Date()
  }, 1000)
  window.addEventListener('resize', handleViewport)
  document.addEventListener('click', handleClickOutside)
  // Auto-open settings dropdown if already on a settings sub-route
  if (route.path === '/superadmin/default-settings') settingsOpen.value = true
  if (route.path.startsWith('/superadmin/settings')) superSettingsOpen.value = true
  // Start maintenance polling
  maintenanceStore.startPolling()
  // Start visibility-aware notification polling (every 30s — cPanel friendly)
  fetchNotifCount()
  notifPollTimer = setInterval(fetchNotifCount, 30000)
  document.addEventListener('visibilitychange', handleNotifVisibility)
})

function handleNotifVisibility() {
  if (document.hidden) {
    if (notifPollTimer) {
      clearInterval(notifPollTimer)
      notifPollTimer = null
    }
  } else {
    fetchNotifCount()
    notifPollTimer = setInterval(fetchNotifCount, 30000)
  }
}

onUnmounted(() => {
  if (clockInterval) clearInterval(clockInterval)
  if (notifPollTimer) clearInterval(notifPollTimer)
  window.removeEventListener('resize', handleViewport)
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('visibilitychange', handleNotifVisibility)
  // Stop maintenance polling
  maintenanceStore.stopPolling()
})

// ── Nav data

const mainNavItems = [
  {
    to: '/superadmin/home',
    label: 'Dashboard',
    activeBg: 'bg-blue-500/20',
    activeColor: 'text-blue-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />',
  },
  {
    to: '/superadmin/profile',
    label: 'Profile',
    activeBg: 'bg-purple-500/20',
    activeColor: 'text-purple-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />',
  },
  {
    to: '/superadmin/docs',
    label: 'Docs',
    activeBg: 'bg-teal-500/20',
    activeColor: 'text-teal-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />',
  },
]

// Settings sub-routes now point to real pages (not ?section= query params)
const settingsSubItems = [
  { to: '/superadmin/settings', label: 'General' },
  { to: '/superadmin/settings/mail', label: 'Mail / SMTP' },
  { to: '/superadmin/settings/attendance', label: 'Attendance Defaults' },
  { to: '/superadmin/settings/maintenance', label: 'Maintenance Mode' },
  { to: '/superadmin/settings/plans', label: 'Plan Management' },
]

const defaultSettingsSubItems = [
  { section: 'branding', label: 'Branding' },
  { section: 'themes', label: 'Theme Designer' },
  { section: 'theme-mode', label: 'Default Theme' },
  { section: 'custom-theme', label: 'Custom Colors' },
  { section: 'fonts', label: 'Fonts' },
  { section: 'sidebar', label: 'Sidebar' },
  { section: 'auth-card', label: 'Auth Card' },
  { section: 'footer', label: 'Footer' },
  { section: 'landing', label: 'Landing Page' },
  { section: 'smtp', label: 'SMTP & Security' },
  { section: 'captcha', label: 'CAPTCHA' },
  { section: 'timezone', label: 'Timezone' },
  { section: 'api', label: 'API Keys' },
]

function isSettingsSection(section: string): boolean {
  return (
    route.path === '/superadmin/default-settings' &&
    (route.query.section === section || (!route.query.section && section === 'branding'))
  )
}

const platformNavItems = [
  {
    to: '/superadmin/dashboard',
    label: 'Super Dashboard',
    activeBg: 'bg-indigo-500/20',
    activeColor: 'text-indigo-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />',
  },
  {
    to: '/superadmin/companies',
    label: 'Companies',
    activeBg: 'bg-violet-500/20',
    activeColor: 'text-violet-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />',
  },
  {
    to: '/superadmin/registrations',
    label: 'Registrations',
    activeBg: 'bg-amber-500/20',
    activeColor: 'text-amber-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />',
  },
  {
    to: '/superadmin/subscriptions',
    label: 'Subscriptions',
    activeBg: 'bg-green-500/20',
    activeColor: 'text-green-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />',
  },
  {
    to: '/superadmin/admins',
    label: 'Admins',
    activeBg: 'bg-pink-500/20',
    activeColor: 'text-pink-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />',
  },
  {
    to: '/superadmin/reports',
    label: 'Platform Reports',
    activeBg: 'bg-teal-500/20',
    activeColor: 'text-teal-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />',
  },
  {
    to: '/superadmin/audit-logs',
    label: 'Audit Logs',
    activeBg: 'bg-orange-500/20',
    activeColor: 'text-orange-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />',
  },
  {
    to: '/superadmin/security',
    label: 'Security',
    activeBg: 'bg-red-500/20',
    activeColor: 'text-red-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />',
  },
  {
    to: '/superadmin/support',
    label: 'Support',
    activeBg: 'bg-cyan-500/20',
    activeColor: 'text-cyan-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="M16.712 4.33a9.027 9.027 0 0 1 1.652 1.306c.51.51.944 1.064 1.306 1.652M16.712 4.33l-3.448 4.138m3.448-4.138a9.014 9.014 0 0 0-9.424 0M19.67 7.288l-4.138 3.448m4.138-3.448a9.014 9.014 0 0 1 0 9.424m-4.138-5.976a3.736 3.736 0 0 0-.88-1.388 3.737 3.737 0 0 0-1.388-.88m2.268 2.268a3.765 3.765 0 0 1 0 2.528m-2.268-4.796a3.765 3.765 0 0 0-2.528 0m4.796 4.796c-.181.506-.475.982-.88 1.388a3.736 3.736 0 0 1-1.388.88m2.268-2.268 4.138 3.448m0 0a9.027 9.027 0 0 1-1.306 1.652c-.51.51-1.064.944-1.652 1.306m0 0-3.448-4.138m3.448 4.138a9.014 9.014 0 0 1-9.424 0m5.976-4.138a3.765 3.765 0 0 1-2.528 0m0 0a3.736 3.736 0 0 1-1.388-.88 3.737 3.737 0 0 1-.88-1.388m2.268 2.268L7.288 19.67m0 0a9.024 9.024 0 0 1-1.652-1.306 9.027 9.027 0 0 1-1.306-1.652m0 0 4.138-3.448M4.33 16.712a9.014 9.014 0 0 1 0-9.424m4.138 5.976a3.765 3.765 0 0 1 0-2.528m0 0c.181-.506.475-.982.88-1.388a3.736 3.736 0 0 1 1.388-.88m-2.268 2.268L4.33 7.288m6.406 1.18L7.288 4.33m0 0a9.024 9.024 0 0 0-1.652 1.306A9.025 9.025 0 0 0 4.33 7.288" />',
  },
  {
    to: '/superadmin/holidays',
    label: 'Holidays',
    activeBg: 'bg-emerald-500/20',
    activeColor: 'text-emerald-400',
    path: '<path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />',
  },
]
</script>

<style scoped>
.sidebar-scroll::-webkit-scrollbar {
  width: 3px;
}
.sidebar-scroll::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 10px;
}
.notif-dropdown-enter-active,
.notif-dropdown-leave-active {
  transition: all 0.2s ease;
}
.notif-dropdown-enter-from,
.notif-dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.95);
}
</style>
