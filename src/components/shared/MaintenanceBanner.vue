<template>
  <!-- Pre-warning Banner -->
  <div
    v-if="maintenanceStore.isPreWarning && !maintenanceStore.isActive"
    class="maintenance-banner pre-warning"
  >
    <div class="banner-content">
      <div class="banner-icon">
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
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
          />
        </svg>
      </div>
      <div class="banner-text">
        <span class="banner-title">Maintenance Starting Soon</span>
        <span class="banner-message">
          Maintenance will begin in {{ maintenanceStore.startsInMinutes }} minute{{ maintenanceStore.startsInMinutes !== 1 ? 's' : '' }}. Please save your work.
        </span>
      </div>
      <div v-if="maintenanceStore.formattedStartTime" class="banner-time">
        <svg
          class="w-4 h-4 mr-1"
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
        <span>Starts at: {{ maintenanceStore.formattedStartTime }}</span>
      </div>
    </div>
  </div>

  <!-- Graceful Period Banner -->
  <div
    v-else-if="maintenanceStore.isActive && maintenanceStore.isGraceful && maintenanceStore.isReadOnly"
    class="maintenance-banner graceful"
  >
    <div class="banner-content">
      <div class="banner-icon">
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
            d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          />
        </svg>
      </div>
      <div class="banner-text">
        <span class="banner-title">Maintenance Active - Graceful Period</span>
        <span class="banner-message">
          Complete your current work. New write operations are blocked. Read-only mode begins shortly.
        </span>
      </div>
      <div v-if="maintenanceStore.formattedEndTime" class="banner-time">
        <svg
          class="w-4 h-4 mr-1"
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
        <span>Expected back: {{ maintenanceStore.formattedEndTime }}</span>
      </div>
    </div>
  </div>

  <!-- Active Maintenance Banner (Read-Only) -->
  <div
    v-else-if="maintenanceStore.isActive && maintenanceStore.isReadOnly"
    class="maintenance-banner active"
  >
    <div class="banner-content">
      <div class="banner-icon">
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
            d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z"
          />
        </svg>
      </div>
      <div class="banner-text">
        <span class="banner-title">System Under Maintenance - Read Only Mode</span>
        <span class="banner-message">{{ maintenanceStore.message }}</span>
      </div>
      <div v-if="maintenanceStore.formattedEndTime" class="banner-time">
        <svg
          class="w-4 h-4 mr-1"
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
        <span>Expected back: {{ maintenanceStore.formattedEndTime }}</span>
      </div>
    </div>
  </div>

  <!-- Info Banner for Super Admin (never blocked) -->
  <div
    v-else-if="maintenanceStore.isActive && !maintenanceStore.isAffected"
    class="maintenance-banner info"
  >
    <div class="banner-content">
      <div class="banner-icon">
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
            d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
          />
        </svg>
      </div>
      <div class="banner-text">
        <span class="banner-title">Maintenance Mode Active (Super Admin Bypass)</span>
        <span class="banner-message">System is in maintenance. You have full access as Super Admin.</span>
      </div>
      <div v-if="maintenanceStore.formattedEndTime" class="banner-time">
        <svg
          class="w-4 h-4 mr-1"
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
        <span>Expected back: {{ maintenanceStore.formattedEndTime }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMaintenanceStore } from '@/stores/maintenance.store'

const maintenanceStore = useMaintenanceStore()
</script>

<style scoped>
.maintenance-banner {
  border-radius: 1rem;
  padding: 0.75rem 1rem;
  margin: 0 1rem 0.5rem 1rem;
  border: 1px solid;
}

/* Pre-warning variant (orange) */
.maintenance-banner.pre-warning {
  background: linear-gradient(135deg, rgba(251, 146, 60, 0.15), rgba(249, 115, 22, 0.1));
  border-color: rgba(251, 146, 60, 0.3);
}

.maintenance-banner.pre-warning .banner-icon {
  background: rgba(251, 146, 60, 0.2);
  color: rgb(251, 146, 60);
}

.maintenance-banner.pre-warning .banner-title {
  color: rgb(251, 146, 60);
}

.maintenance-banner.pre-warning .banner-time {
  color: rgb(251, 146, 60);
  background: rgba(251, 146, 60, 0.1);
}

/* Graceful period variant (amber) */
.maintenance-banner.graceful {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(234, 179, 8, 0.1));
  border-color: rgba(245, 158, 11, 0.3);
}

.maintenance-banner.graceful .banner-icon {
  background: rgba(245, 158, 11, 0.2);
  color: rgb(251, 191, 36);
}

.maintenance-banner.graceful .banner-title {
  color: rgb(251, 191, 36);
}

.maintenance-banner.graceful .banner-time {
  color: rgb(251, 191, 36);
  background: rgba(245, 158, 11, 0.1);
}

/* Active maintenance variant (yellow) */
.maintenance-banner.active {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(234, 88, 12, 0.1));
  border-color: rgba(245, 158, 11, 0.3);
}

.maintenance-banner.active .banner-icon {
  background: rgba(245, 158, 11, 0.2);
  color: rgb(251, 191, 36);
}

.maintenance-banner.active .banner-title {
  color: rgb(251, 191, 36);
}

.maintenance-banner.active .banner-time {
  color: rgb(251, 191, 36);
  background: rgba(245, 158, 11, 0.1);
}

/* Info variant for Super Admin (blue) */
.maintenance-banner.info {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(37, 99, 235, 0.1));
  border-color: rgba(59, 130, 246, 0.3);
}

.maintenance-banner.info .banner-icon {
  background: rgba(59, 130, 246, 0.2);
  color: rgb(96, 165, 250);
}

.maintenance-banner.info .banner-title {
  color: rgb(96, 165, 250);
}

.maintenance-banner.info .banner-time {
  color: rgb(96, 165, 250);
  background: rgba(59, 130, 246, 0.1);
}

.banner-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.banner-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 0.75rem;
  flex-shrink: 0;
}

.banner-text {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  flex: 1;
  min-width: 200px;
}

.banner-title {
  font-weight: 600;
  font-size: 0.875rem;
}

.banner-message {
  font-size: 0.75rem;
  opacity: 0.7;
}

.banner-time {
  display: flex;
  align-items: center;
  font-size: 0.75rem;
  padding: 0.375rem 0.75rem;
  border-radius: 0.5rem;
  white-space: nowrap;
}

@media (max-width: 640px) {
  .maintenance-banner {
    margin: 0 0.5rem 0.5rem 0.5rem;
  }

  .banner-content {
    flex-direction: column;
    align-items: flex-start;
  }

  .banner-time {
    margin-top: 0.25rem;
  }
}
</style>
