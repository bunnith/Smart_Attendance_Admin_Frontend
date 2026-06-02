<template>
  <Teleport to="body">
    <div class="g2fa-toast-container" aria-live="polite">
      <TransitionGroup name="g2fa-toast">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="g2fa-toast-item"
          :class="`g2fa-toast-${toast.type}`"
          @click="dismiss(toast.id)"
        >
          <div class="g2fa-toast-icon">
            <!-- Info -->
            <svg v-if="toast.type === 'info'" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <!-- Success -->
            <svg v-else-if="toast.type === 'success'" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <!-- Warning -->
            <svg v-else-if="toast.type === 'warning'" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
            <!-- Error -->
            <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <span class="g2fa-toast-message">{{ toast.message }}</span>
          <button class="g2fa-toast-close" @click.stop="dismiss(toast.id)">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useToast } from '@/composables/useToast'

const { toasts, dismiss } = useToast()
</script>

<style>
/* NOT scoped — Teleport moves content outside component scope */
.g2fa-toast-container {
  position: fixed !important;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 99999 !important;
  display: flex;
  flex-direction: column-reverse;
  gap: 0.5rem;
  max-width: 380px;
  pointer-events: none;
}

.g2fa-toast-item {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.75rem 1rem;
  border-radius: 0.75rem;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  cursor: pointer;
  pointer-events: auto;
  font-size: 0.8125rem;
  line-height: 1.3;
  color: rgba(255, 255, 255, 0.9);
}

.g2fa-toast-info {
  background: rgba(59, 130, 246, 0.25);
  border-color: rgba(59, 130, 246, 0.35);
}
.g2fa-toast-info .g2fa-toast-icon { color: #60a5fa; }

.g2fa-toast-success {
  background: rgba(34, 197, 94, 0.25);
  border-color: rgba(34, 197, 94, 0.35);
}
.g2fa-toast-success .g2fa-toast-icon { color: #4ade80; }

.g2fa-toast-warning {
  background: rgba(245, 158, 11, 0.25);
  border-color: rgba(245, 158, 11, 0.35);
}
.g2fa-toast-warning .g2fa-toast-icon { color: #fbbf24; }

.g2fa-toast-error {
  background: rgba(239, 68, 68, 0.25);
  border-color: rgba(239, 68, 68, 0.35);
}
.g2fa-toast-error .g2fa-toast-icon { color: #f87171; }

.g2fa-toast-icon {
  flex-shrink: 0;
}

.g2fa-toast-message {
  flex: 1;
  min-width: 0;
}

.g2fa-toast-close {
  flex-shrink: 0;
  opacity: 0.4;
  transition: opacity 0.15s;
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  padding: 0.125rem;
}
.g2fa-toast-close:hover { opacity: 0.8; }

/* Transitions */
.g2fa-toast-enter-active {
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.g2fa-toast-leave-active {
  transition: all 0.2s ease-in;
}
.g2fa-toast-enter-from {
  opacity: 0;
  transform: translateX(100%) scale(0.9);
}
.g2fa-toast-leave-to {
  opacity: 0;
  transform: translateX(30%) scale(0.95);
}
</style>
