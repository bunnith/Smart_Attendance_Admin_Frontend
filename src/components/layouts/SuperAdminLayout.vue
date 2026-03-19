<template>
  <!-- SuperAdmin uses the same glass layout as Admin - sidebar handles role-based nav -->
  <AdminLayout>
    <slot />
  </AdminLayout>
</template>

<script setup lang="ts">
import AdminLayout from '@/components/layouts/AdminLayout.vue'
</script>
