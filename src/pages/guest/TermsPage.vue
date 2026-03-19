<template>
  <div class="min-h-screen flex items-center justify-center px-6" style="z-index: 2">
    <div class="max-w-3xl mx-auto">
      <div class="glass-card rounded-2xl p-8">
        <h1 class="text-3xl font-bold mb-6 gradient-text">Terms of Service</h1>

        <!-- TODO: Convert from terms.blade.php — loads from resources/markdown/terms.md -->
        <div class="prose prose-invert max-w-none text-sm opacity-70 space-y-4">
          <p>Terms of Service content will be loaded here.</p>
          <p>
            This page corresponds to the Blade <code>terms.blade.php</code> template, which loads
            from <code>resources/markdown/terms.md</code>.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// TODO: Load terms content from API or static markdown
</script>
