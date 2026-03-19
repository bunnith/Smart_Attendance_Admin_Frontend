<template>
  <div class="py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
    <h1 class="text-3xl font-bold mb-8 gradient-text">Documentation</h1>

    <!-- TODO: Convert from documentation.blade.php -->
    <div class="glass-card rounded-2xl p-8 prose prose-invert max-w-none">
      <h2>Getting Started</h2>
      <p>Welcome to the documentation. This section will contain guides and API references.</p>

      <h3>API Endpoints</h3>
      <ul>
        <li><code>POST /api/login</code> — Authenticate user</li>
        <li><code>POST /api/register</code> — Register new user</li>
        <li><code>POST /api/logout</code> — Log out</li>
        <li><code>GET /api/user</code> — Get current user</li>
        <li><code>PUT /api/user/profile-information</code> — Update profile</li>
        <li><code>PUT /api/user/password</code> — Update password</li>
      </ul>

      <h3>Two-Factor Authentication</h3>
      <ul>
        <li><code>POST /api/user/two-factor-authentication</code> — Enable 2FA</li>
        <li><code>DELETE /api/user/two-factor-authentication</code> — Disable 2FA</li>
        <li><code>POST /api/two-factor-challenge</code> — Verify 2FA code</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
// TODO: Load documentation content from API or markdown files
</script>
