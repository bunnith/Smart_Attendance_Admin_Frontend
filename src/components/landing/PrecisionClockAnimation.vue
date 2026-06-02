<template>
  <div class="clock-animation animate-fade-in-up anim-delay" aria-hidden="true">
    <div class="anim-box anim-box-center">
      <div class="pulse-sq pulse-sq-lg animate-ping-3s"></div>
      <div class="pulse-sq pulse-sq-md animate-ping-3s-delay"></div>

      <div class="clock-outer-sq"></div>

      <svg class="ticks-svg" viewBox="0 0 100 100">
        <line stroke="rgba(0,39,194,0.3)" stroke-linecap="round" stroke-width="2" x1="50" y1="5" x2="50" y2="10" />
        <line stroke="rgba(0,39,194,0.3)" stroke-linecap="round" stroke-width="2" x1="95" y1="50" x2="90" y2="50" />
        <line stroke="rgba(0,39,194,0.3)" stroke-linecap="round" stroke-width="2" x1="50" y1="95" x2="50" y2="90" />
        <line stroke="rgba(0,39,194,0.3)" stroke-linecap="round" stroke-width="2" x1="5" y1="50" x2="10" y2="50" />
      </svg>

      <div class="clock-face">
        <div class="hand hand-hour"></div>
        <div class="hand hand-minute animate-spin-60s"></div>
        <div class="hand hand-second animate-spin-5s"></div>
        <div class="pivot"></div>
      </div>

      <div class="badge badge-clock-tr">
        <span class="badge-text badge-text-primary">0.001ms</span>
      </div>
      <div class="badge badge-clock-bl">
        <span class="badge-text badge-text-secondary">Sync</span>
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

@keyframes ping {
  75%,
  100% {
    transform: scale(2);
    opacity: 0;
  }
}

.clock-animation {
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

.anim-delay {
  animation-delay: 0.1s;
}

.animate-spin-60s {
  animation: spin 60s linear infinite;
}

.animate-spin-5s {
  animation: spin 5s linear infinite;
}

.animate-ping-3s {
  animation: ping 3s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.animate-ping-3s-delay {
  animation: ping 3s cubic-bezier(0, 0, 0.2, 1) infinite 0.5s;
}

.anim-box {
  position: relative;
  width: 256px;
  height: 256px;
}

.anim-box-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.pulse-sq {
  position: absolute;
  border-style: solid;
  border-radius: 32px;
}

.pulse-sq-lg {
  width: 100%;
  height: 100%;
  border-width: 1px;
  border-color: rgba(0, 39, 194, 0.1);
}

.pulse-sq-md {
  width: 192px;
  height: 192px;
  border-width: 1px;
  border-color: rgba(0, 39, 194, 0.2);
  border-radius: 26px;
}

.clock-outer-sq {
  position: absolute;
  width: 224px;
  height: 224px;
  border-radius: 28px;
  border: 2px solid rgba(0, 39, 194, 0.1);
}

.ticks-svg {
  position: absolute;
  width: 224px;
  height: 224px;
}

.clock-face {
  position: absolute;
  width: 128px;
  height: 128px;
  background-color: #faf8ff;
  border-radius: 20px;
  box-shadow: 0 0 30px rgba(0, 39, 194, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(197, 197, 215, 0.3);
  z-index: 10;
}

.hand {
  position: absolute;
  bottom: 50%;
  border-radius: 9999px;
  transform-origin: 50% 100%;
}

.hand-hour {
  width: 4px;
  height: 48px;
  background-color: rgba(0, 39, 194, 0.4);
  transform: rotate(45deg);
}

.hand-minute {
  width: 6px;
  height: 40px;
  background-color: #0027c2;
}

.hand-second {
  width: 2px;
  height: 56px;
  background-color: #4648d4;
}

.pivot {
  width: 16px;
  height: 16px;
  background-color: #2d46d8;
  border-radius: 9999px;
  z-index: 20;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
  border: 2px solid #faf8ff;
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

.badge-clock-tr {
  top: 16px;
  right: 0;
}

.badge-clock-bl {
  bottom: 32px;
  left: 16px;
}

@media (min-width: 1280px) {
  .clock-animation {
    width: 340px;
  }
}
</style>
