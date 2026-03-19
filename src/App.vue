<template>
  <GlassFilters />
  <component :is="layout">
    <router-view />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AdminLayout from '@/components/layouts/AdminLayout.vue'
import SuperAdminLayout from '@/components/layouts/SuperAdminLayout.vue'
import AuthLayout from '@/components/layouts/AuthLayout.vue'
import GuestLayout from '@/components/layouts/GuestLayout.vue'
import GlassFilters from '@/components/GlassFilters.vue'

const route = useRoute()
const layout = computed(() => {
  const l = route.meta.layout as string
  if (l === 'admin') return AdminLayout
  if (l === 'superadmin') return SuperAdminLayout
  if (l === 'guest') return GuestLayout
  return AuthLayout
})
</script>
