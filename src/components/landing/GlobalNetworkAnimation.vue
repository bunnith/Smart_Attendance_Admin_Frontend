<template>
  <div class="network-animation animate-fade-in-up" aria-hidden="true">
    <div class="anim-box">
      <div class="sq-ring sq-outer animate-spin-20s"></div>
      <div class="sq-ring sq-middle animate-spin-15s-reverse"></div>
      <div class="sq-ring sq-inner"></div>

      <div
        class="node node-primary"
        style="top: 20%; left: 20%; width: 12px; height: 12px; box-shadow: 0 0 10px rgba(0, 39, 194, 0.5)"
      ></div>
      <div
        class="node node-secondary"
        style="top: 60%; left: 10%; width: 8px; height: 8px; box-shadow: 0 0 10px rgba(70, 72, 212, 0.5)"
      ></div>
      <div
        class="node node-primary-container"
        style="top: 80%; left: 60%; width: 16px; height: 16px; box-shadow: 0 0 15px rgba(45, 70, 216, 0.5)"
      ></div>
      <div
        class="node node-primary-fixed"
        style="top: 30%; left: 80%; width: 8px; height: 8px; box-shadow: 0 0 8px rgba(223, 224, 255, 0.8)"
      ></div>

      <svg class="svg-overlay" viewBox="0 0 100 100">
        <path
          d="M30,30 L20,65 L65,85 L85,35 Z"
          fill="none"
          stroke="rgba(0,39,194,0.2)"
          stroke-dasharray="2,2"
          stroke-width="0.5"
        />
        <path
          d="M30,30 L85,35 L20,65 Z"
          fill="none"
          stroke="rgba(0,39,194,0.2)"
          stroke-width="0.5"
        />
      </svg>

      <div class="orbit animate-spin-10s">
        <div class="orbit-dot"></div>
      </div>

      <div class="badge badge-tl">
        <span class="badge-text badge-text-primary">Global</span>
      </div>
      <div class="badge badge-br">
        <span class="badge-text badge-text-secondary">Network</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// CSS-only decorative animation.
</script>

<style scoped>
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.network-animation {
  width: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #131b2e;
  pointer-events: none;
}

.animate-fade-in-up {
  animation: fade-in-up 1s ease-out both;
}

.animate-spin-20s {
  animation: spin 20s linear infinite;
}

.animate-spin-15s-reverse {
  animation: spin 15s linear infinite reverse;
}

.animate-spin-10s {
  animation: spin 10s linear infinite;
}

.anim-box {
  position: relative;
  width: 256px;
  height: 256px;
}

.sq-ring {
  position: absolute;
  border-style: solid;
  border-radius: 32px;
}

.sq-outer {
  inset: 0;
  border-width: 1px;
  border-color: rgba(0, 39, 194, 0.2);
}

.sq-middle {
  inset: 16px;
  border-width: 1px;
  border-color: rgba(0, 39, 194, 0.3);
  border-style: dashed;
  border-radius: 26px;
}

.sq-inner {
  inset: 32px;
  border-width: 2px;
  border-color: rgba(0, 39, 194, 0.1);
  border-radius: 20px;
}

.node {
  position: absolute;
  border-radius: 9999px;
}

.node-primary {
  background-color: #0027c2;
}

.node-secondary {
  background-color: #4648d4;
}

.node-primary-container {
  background-color: #2d46d8;
}

.node-primary-fixed {
  background-color: #dfe0ff;
}

.svg-overlay {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.orbit {
  position: absolute;
  inset: 0;
}

.orbit-dot {
  position: absolute;
  top: -4px;
  left: 50%;
  width: 8px;
  height: 8px;
  background-color: #0027c2;
  border-radius: 9999px;
  box-shadow: 0 0 10px rgba(0, 39, 194, 0.8);
  transform: translateX(-50%);
}

.badge {
  position: absolute;
  background-color: rgba(250, 248, 255, 0.8);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(197, 197, 215, 0.6);
  border-radius: 0;
  padding: 6px 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.badge-text {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.badge-text-primary {
  color: #0027c2;
}

.badge-text-secondary {
  color: #4648d4;
}

.badge-tl {
  top: -32px;
  left: -16px;
}

.badge-br {
  bottom: -16px;
  right: 0;
}

@media (min-width: 1280px) {
  .network-animation {
    width: 340px;
  }
}
</style>
