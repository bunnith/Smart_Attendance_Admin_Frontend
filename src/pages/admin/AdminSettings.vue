<template>
  <div class="py-8 px-4 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold mb-8 gradient-text">Admin Settings</h1>

    <!-- TODO: Convert from admin/settings.blade.php — this is the settings hub with tab navigation -->
    <div class="flex flex-wrap gap-2 mb-8">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        @click="activeTab = tab.key"
        :class="[
          'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
          activeTab === tab.key
            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/25'
            : 'glass-card hover:bg-white/10',
        ]"
      >
        {{ tab.label }}
      </button>
    </div>

    <div>
      <component :is="activeComponent" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, defineAsyncComponent } from 'vue'

const tabs = [
  { key: 'branding', label: 'Branding' },
  { key: 'auth-style', label: 'Auth Style' },
  { key: 'theme', label: 'Theme' },
  { key: 'theme-designer', label: 'Theme Designer' },
  { key: 'custom-theme', label: 'Custom Theme' },
  { key: 'fonts', label: 'Fonts' },
  { key: 'sidebar', label: 'Sidebar' },
  { key: 'footer', label: 'Footer' },
  { key: 'landing-page', label: 'Landing Page' },
  { key: 'smtp', label: 'SMTP' },
  { key: 'captcha', label: 'Captcha' },
  { key: 'api', label: 'API' },
  { key: 'timezone', label: 'Timezone' },
  { key: 'broadcasts', label: 'Broadcasts' },
  { key: 'users', label: 'Users' },
]

const activeTab = ref('branding')

const components: Record<string, ReturnType<typeof defineAsyncComponent>> = {
  branding: defineAsyncComponent(() => import('./settings/BrandingSettings.vue')),
  'auth-style': defineAsyncComponent(() => import('./settings/AuthStyleSettings.vue')),
  theme: defineAsyncComponent(() => import('./settings/ThemeSettings.vue')),
  'theme-designer': defineAsyncComponent(() => import('./settings/ThemeDesigner.vue')),
  'custom-theme': defineAsyncComponent(() => import('./settings/CustomThemeSettings.vue')),
  fonts: defineAsyncComponent(() => import('./settings/FontSettings.vue')),
  sidebar: defineAsyncComponent(() => import('./settings/SidebarSettings.vue')),
  footer: defineAsyncComponent(() => import('./settings/FooterSettings.vue')),
  'landing-page': defineAsyncComponent(() => import('./settings/LandingPageEditor.vue')),
  smtp: defineAsyncComponent(() => import('./settings/SmtpSettings.vue')),
  captcha: defineAsyncComponent(() => import('./settings/CaptchaSettings.vue')),
  api: defineAsyncComponent(() => import('./settings/ApiSettings.vue')),
  timezone: defineAsyncComponent(() => import('./settings/TimezoneSettings.vue')),
  broadcasts: defineAsyncComponent(() => import('./settings/BroadcastNotifications.vue')),
  users: defineAsyncComponent(() => import('./settings/UserManagement.vue')),
}

const activeComponent = computed(() => components[activeTab.value])
</script>
