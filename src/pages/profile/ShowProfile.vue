<template>
  <div class="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold mb-8 gradient-text">Profile Settings</h1>

    <!-- TODO: Convert from profile/show.blade.php — this is the main profile hub -->
    <div class="space-y-8">
      <UpdateProfileInfo />
      <UpdatePassword />
      <TwoFactorAuth />
      <BrowserSessions />
      <DeleteUser />
    </div>
  </div>
</template>

<script setup lang="ts">
import UpdateProfileInfo from './UpdateProfileInfo.vue'
import UpdatePassword from './UpdatePassword.vue'
import TwoFactorAuth from './TwoFactorAuth.vue'
import BrowserSessions from './BrowserSessions.vue'
import DeleteUser from './DeleteUser.vue'
</script>
