<template>
  <div class="landing-page">
    <!-- Navigation -->
    <nav ref="navRef" class="landing-nav">
      <div class="nav-inner">
        <div class="nav-brand">
          <span class="brand-name">{{ appName }}</span>
        </div>
        <div class="nav-links">
          <router-link to="/solutions" class="nav-link">Solutions</router-link>
          <a href="#features" @click.prevent="scrollTo('#features')" class="nav-link"> Features </a>
          <router-link to="/pricing" class="nav-link">Pricing</router-link>
          <router-link to="/about" class="nav-link">About</router-link>
        </div>
        <div class="nav-actions">
          <router-link to="/login" class="nav-login">Login</router-link>
          <router-link to="/register" class="nav-cta-btn"> Get Started </router-link>
        </div>
        <!-- Mobile hamburger -->
        <button class="mobile-menu-btn" @click="toggleMobileMenu" aria-label="Toggle menu">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path v-if="!mobileMenuOpen" d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round" />
            <path v-else d="M6 18L18 6M6 6l12 12" stroke-linecap="round" />
          </svg>
        </button>
      </div>
      <!-- Mobile menu -->
      <div v-if="mobileMenuOpen" class="mobile-menu">
        <router-link to="/solutions" class="mobile-link" @click="mobileMenuOpen = false"
          >Solutions</router-link
        >
        <a href="#features" @click.prevent="scrollToFeatures" class="mobile-link">Features</a>
        <router-link to="/pricing" class="mobile-link" @click="mobileMenuOpen = false"
          >Pricing</router-link
        >
        <router-link to="/about" class="mobile-link" @click="mobileMenuOpen = false"
          >About</router-link
        >
        <router-link to="/login" class="mobile-link" @click="mobileMenuOpen = false"
          >Login</router-link
        >
        <router-link
          to="/register"
          class="mobile-link mobile-link--cta"
          @click="mobileMenuOpen = false"
          >Get Started</router-link
        >
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-side-animation hero-side-animation--left">
        <GlobalNetworkAnimation />
      </div>
      <div class="hero-side-animation hero-side-animation--right">
        <PrecisionClockAnimation />
      </div>

      <div class="hero-content">
        <h1 ref="heroTitleRef" class="hero-title">
          Master Your Workforce<br />
          <span class="hero-title-accent">Attendance.</span>
        </h1>
        <p ref="heroSubtitleRef" class="hero-subtitle">
          Automate time-tracking, eliminate buddy-punching, and<br class="hide-mobile" />
          gain real-time precision over your entire workforce.
        </p>
        <div ref="heroCtaRef" class="hero-buttons">
          <router-link :to="ctaPrimaryUrl" class="btn-primary">
            {{ ctaPrimaryText }}
          </router-link>
          <button @click="openDemoModal" class="btn-secondary">
            <svg
              class="play-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="12" cy="12" r="10" />
              <polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none" />
            </svg>
            {{ ctaSecondaryText }}
          </button>
        </div>
      </div>

      <!-- Dashboard Mockup -->
      <div ref="dashboardMockupRef" class="dashboard-wrapper">
        <div class="dashboard-mockup">
          <div class="dashboard-screen">
            <!-- Placeholder dashboard content -->
            <div class="dashboard-placeholder">
              <div class="placeholder-sidebar">
                <div class="placeholder-logo-area"></div>
                <div class="placeholder-menu-item" v-for="n in 6" :key="n"></div>
              </div>
              <div class="placeholder-main">
                <div class="placeholder-header"></div>
                <div class="placeholder-stats">
                  <div class="placeholder-stat-card" v-for="n in 4" :key="n"></div>
                </div>
                <div class="placeholder-charts">
                  <div class="placeholder-chart-large"></div>
                  <div class="placeholder-chart-small"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- Floating badge -->
        <div class="floating-badge">
          <div class="badge-icon">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <path
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="badge-text">
            <span class="badge-value">98% Checked In</span>
            <span class="badge-label">Real-time status</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="features-section">
      <div class="features-inner">
        <div class="features-header">
          <h2 ref="featureTitleRef" class="features-title">Engineered for Precision</h2>
          <p ref="featureSubtitleRef" class="features-subtitle">
            Everything you need to manage attendance at scale, built into one seamless platform.
          </p>
        </div>

        <div class="features-grid">
          <div v-for="feature in features" :key="feature.title" class="feature-card">
            <div class="feature-icon-wrapper" :style="{ background: feature.bgColor }">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                :style="{ color: feature.iconColor }"
              >
                <path stroke-linecap="round" stroke-linejoin="round" :d="feature.icon" />
              </svg>
            </div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-desc">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="cta-inner">
        <h2 ref="ctaTitleRef" class="cta-title">Ready to optimize your team?</h2>
        <p class="cta-subtitle">
          Join thousands of companies streamlining their workforce management.
        </p>
        <router-link to="/register" class="btn-primary btn-cta"> Sign Up Now </router-link>
      </div>
    </section>

    <!-- Footer -->
    <footer class="landing-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <span class="footer-brand-name">{{ appName }}</span>
        </div>
        <div class="footer-links">
          <router-link to="/privacy" class="footer-link">Privacy Policy</router-link>
          <router-link to="/terms" class="footer-link">Terms of Service</router-link>
          <router-link to="/security" class="footer-link">Security</router-link>
          <a
            href="https://status.smartattendance.com"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-link"
            >Status</a
          >
          <a href="mailto:support@smartattendance.com" class="footer-link">Contact Support</a>
        </div>
        <div class="footer-copy">&copy; {{ currentYear }} {{ appName }}. All rights reserved.</div>
      </div>
    </footer>

    <!-- Demo Video Modal -->
    <Teleport to="body">
      <div v-if="showDemoModal" class="modal-overlay" @click="closeDemoModal">
        <div class="modal-content" @click.stop>
          <button class="modal-close" @click="closeDemoModal">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
          <div class="modal-video">
            <iframe
              v-if="demoVideoUrl"
              :src="demoVideoUrl"
              class="video-iframe"
              frameborder="0"
              allow="
                accelerometer;
                autoplay;
                clipboard-write;
                encrypted-media;
                gyroscope;
                picture-in-picture;
              "
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GlobalNetworkAnimation from '@/components/landing/GlobalNetworkAnimation.vue'
import PrecisionClockAnimation from '@/components/landing/PrecisionClockAnimation.vue'

gsap.registerPlugin(ScrollTrigger)

// ── Data ──
const appName = ref('Smart Attendance')
const ctaPrimaryText = ref('Start Free Trial')
const ctaPrimaryUrl = ref('/register')
const ctaSecondaryText = ref('Watch Demo')
const currentYear = new Date().getFullYear()

// Demo modal
const showDemoModal = ref(false)
const demoVideoUrl = ref('https://www.youtube.com/embed/dQw4w9WgXcQ')
const demoVideoEnabled = ref(true)

// Mobile menu
const mobileMenuOpen = ref(false)

// Features (3 cards matching the reference design)
const features = [
  {
    icon: 'M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18',
    title: 'Smart Check-In',
    desc: 'Prevent time theft with dynamic QR codes and highly accurate GPS geofencing capabilities.',
    bgColor: 'rgba(79, 70, 229, 0.1)',
    iconColor: '#4f46e5',
  },
  {
    icon: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z',
    title: 'Real-Time Insights',
    desc: 'Monitor your entire workforce from a live dashboard. Generate automated compliance reports instantly.',
    bgColor: 'rgba(79, 70, 229, 0.1)',
    iconColor: '#4f46e5',
  },
  {
    icon: 'M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5',
    title: 'Seamless Integration',
    desc: 'Effortlessly sync attendance data with your existing payroll providers and HR management tools.',
    bgColor: 'rgba(79, 70, 229, 0.1)',
    iconColor: '#4f46e5',
  },
]

// ── Template refs ──
const navRef = ref<HTMLElement>()
const heroTitleRef = ref<HTMLElement>()
const heroSubtitleRef = ref<HTMLElement>()
const heroCtaRef = ref<HTMLElement>()
const dashboardMockupRef = ref<HTMLElement>()
const featureTitleRef = ref<HTMLElement>()
const featureSubtitleRef = ref<HTMLElement>()
const ctaTitleRef = ref<HTMLElement>()

// ── GSAP Animations ──
onMounted(() => {
  // Nav
  gsap.from(navRef.value!, { y: -30, opacity: 0, duration: 0.8, delay: 0.1, ease: 'power3.out' })

  // Hero title
  gsap.from(heroTitleRef.value!, {
    y: 40,
    opacity: 0,
    duration: 0.9,
    delay: 0.3,
    ease: 'power3.out',
  })

  // Hero subtitle
  gsap.from(heroSubtitleRef.value!, {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.5,
    ease: 'power3.out',
  })

  // Hero CTA buttons
  gsap.from(heroCtaRef.value!, { y: 25, opacity: 0, duration: 0.8, delay: 0.7, ease: 'power3.out' })

  // Dashboard mockup
  gsap.from(dashboardMockupRef.value!, {
    y: 60,
    opacity: 0,
    duration: 1.2,
    delay: 0.9,
    ease: 'power3.out',
  })

  // Scroll-triggered: feature title
  gsap.from(featureTitleRef.value!, {
    scrollTrigger: {
      trigger: featureTitleRef.value!,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
  })

  // Scroll-triggered: feature subtitle
  gsap.from(featureSubtitleRef.value!, {
    scrollTrigger: {
      trigger: featureSubtitleRef.value!,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    y: 20,
    opacity: 0,
    duration: 0.8,
    delay: 0.15,
    ease: 'power3.out',
  })

  // Scroll-triggered: CTA
  if (ctaTitleRef.value) {
    gsap.from(ctaTitleRef.value, {
      scrollTrigger: {
        trigger: ctaTitleRef.value,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    })
  }
})

// ── Smooth scroll ──
function scrollTo(selector: string) {
  try {
    const element = document.querySelector(selector)
    if (!element) return
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } catch (error) {
    console.error('Scroll error:', error)
    window.location.hash = selector
  }
}

function scrollToFeatures() {
  scrollTo('#features')
  mobileMenuOpen.value = false
}

// ── Demo modal ──
function openDemoModal() {
  if (!demoVideoEnabled.value || !demoVideoUrl.value) return
  showDemoModal.value = true
  document.body.style.overflow = 'hidden'
}

function closeDemoModal() {
  showDemoModal.value = false
  document.body.style.overflow = ''
}

// ── Mobile menu ──
function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

// ── Keyboard ESC ──
function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && showDemoModal.value) {
    closeDemoModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
/* ============================================
   LANDING PAGE — CLEAN MODERN DESIGN
   Matches the reference design exactly
   ============================================ */

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

.landing-page {
  font-family:
    'Inter',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    sans-serif;
  background: #ffffff;
  color: #1a1a2e;
  min-height: 100vh;
  overflow-x: hidden;
}

/* ─── NAVIGATION ─── */
.landing-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.nav-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-name {
  font-size: 18px;
  font-weight: 700;
  color: #2536d4;
  letter-spacing: -0.3px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-link {
  font-size: 14px;
  font-weight: 500;
  color: #4a4a6a;
  text-decoration: none;
  transition: color 0.2s ease;
}

.nav-link:hover {
  color: #2536d4;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-login {
  font-size: 14px;
  font-weight: 500;
  color: #4a4a6a;
  text-decoration: none;
  transition: color 0.2s ease;
}

.nav-login:hover {
  color: #2536d4;
}

.nav-cta-btn {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
  background: #2536d4;
  padding: 8px 20px;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.2s ease;
}

.nav-cta-btn:hover {
  background: #1e2cb8;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(37, 54, 212, 0.3);
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: #4a4a6a;
  padding: 4px;
}

.mobile-menu {
  display: none;
  flex-direction: column;
  padding: 16px 24px 24px;
  gap: 4px;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}

.mobile-link {
  font-size: 15px;
  font-weight: 500;
  color: #4a4a6a;
  text-decoration: none;
  padding: 10px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
  transition: color 0.2s ease;
}

.mobile-link:hover {
  color: #2536d4;
}

.mobile-link--cta {
  color: #2536d4;
  font-weight: 600;
  border-bottom: none;
  margin-top: 8px;
}

/* ─── HERO SECTION ─── */
.hero-section {
  position: relative;
  padding-top: 140px;
  padding-bottom: 80px;
  text-align: center;
  background: #ffffff;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 620px;
  margin: 0 auto;
  padding: 0 24px;
}

.hero-side-animation {
  position: absolute;
  top: 230px;
  z-index: 1;
  opacity: 0.9;
}

.hero-side-animation--left {
  left: clamp(48px, 8vw, 180px);
}

.hero-side-animation--right {
  right: clamp(48px, 8vw, 180px);
}

.hero-title {
  font-size: 52px;
  font-weight: 800;
  line-height: 1.15;
  color: #111127;
  margin-bottom: 20px;
  letter-spacing: -1.5px;
}

.hero-title-accent {
  background: linear-gradient(135deg, #2536d4 0%, #4f46e5 50%, #6d5bf7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 17px;
  line-height: 1.7;
  color: #6b6b8a;
  margin-bottom: 36px;
  font-weight: 400;
}

.hide-mobile {
  display: inline;
}

.hero-buttons {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 32px;
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  background: #2536d4;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.25s ease;
}

.btn-primary:hover {
  background: #1e2cb8;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(37, 54, 212, 0.35);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  font-size: 15px;
  font-weight: 600;
  color: #1a1a2e;
  background: #ffffff;
  border: 1.5px solid #e0e0ec;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.25s ease;
  font-family: inherit;
}

.btn-secondary:hover {
  border-color: #c0c0d8;
  background: #f8f8fc;
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.play-icon {
  flex-shrink: 0;
}

/* ─── DASHBOARD MOCKUP ─── */
.dashboard-wrapper {
  position: relative;
  z-index: 2;
  max-width: 700px;
  margin: 60px auto 0;
  padding: 0 24px;
}

.dashboard-mockup {
  background: #111827;
  border-radius: 16px;
  padding: 12px;
  box-shadow:
    0 25px 50px rgba(0, 0, 0, 0.25),
    0 0 0 1px rgba(255, 255, 255, 0.05);
  position: relative;
  overflow: hidden;
}

.dashboard-mockup::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 36px;
  background: #1f2937;
  border-radius: 16px 16px 0 0;
  display: flex;
  align-items: center;
  padding-left: 16px;
}

.dashboard-mockup::after {
  content: '● ● ●';
  position: absolute;
  top: 10px;
  left: 20px;
  font-size: 9px;
  letter-spacing: 5px;
  color: rgba(255, 255, 255, 0.25);
  z-index: 2;
}

.dashboard-screen {
  background: #0f172a;
  border-radius: 8px;
  margin-top: 24px;
  overflow: hidden;
  aspect-ratio: 16 / 10;
}

/* Placeholder dashboard UI */
.dashboard-placeholder {
  display: flex;
  width: 100%;
  height: 100%;
}

.placeholder-sidebar {
  width: 60px;
  background: #1e293b;
  padding: 16px 8px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
}

.placeholder-logo-area {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(135deg, #3b82f6, #6366f1);
  margin-bottom: 8px;
}

.placeholder-menu-item {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.06);
}

.placeholder-menu-item:first-of-type {
  background: rgba(99, 102, 241, 0.3);
}

.placeholder-main {
  flex: 1;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.placeholder-header {
  height: 28px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 6px;
  width: 200px;
}

.placeholder-stats {
  display: flex;
  gap: 12px;
}

.placeholder-stat-card {
  flex: 1;
  height: 60px;
  background: rgba(255, 255, 255, 0.04);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.placeholder-stat-card:nth-child(1) {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(59, 130, 246, 0.05));
  border-color: rgba(59, 130, 246, 0.15);
}

.placeholder-stat-card:nth-child(2) {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(16, 185, 129, 0.05));
  border-color: rgba(16, 185, 129, 0.15);
}

.placeholder-charts {
  display: flex;
  gap: 12px;
  flex: 1;
}

.placeholder-chart-large {
  flex: 2;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  position: relative;
  overflow: hidden;
}

.placeholder-chart-large::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60%;
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(99, 102, 241, 0.08) 40%,
    rgba(99, 102, 241, 0.15) 100%
  );
  clip-path: polygon(
    0 60%,
    15% 40%,
    30% 55%,
    45% 25%,
    60% 45%,
    75% 20%,
    90% 35%,
    100% 15%,
    100% 100%,
    0 100%
  );
}

.placeholder-chart-small {
  flex: 1;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

/* Floating badge */
.floating-badge {
  position: absolute;
  right: 0;
  bottom: -20px;
  display: flex;
  align-items: center;
  gap: 12px;
  background: #ffffff;
  padding: 12px 20px;
  border-radius: 14px;
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.12),
    0 2px 8px rgba(0, 0, 0, 0.06);
  animation: float-badge 4s ease-in-out infinite;
}

@keyframes float-badge {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

.badge-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #eef2ff;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4f46e5;
  flex-shrink: 0;
}

.badge-text {
  display: flex;
  flex-direction: column;
}

.badge-value {
  font-size: 14px;
  font-weight: 700;
  color: #111127;
}

.badge-label {
  font-size: 12px;
  color: #8b8ba8;
  font-weight: 400;
}

/* ─── FEATURES SECTION ─── */
.features-section {
  padding: 96px 48px 88px;
  background: linear-gradient(115deg, #f4f2ff 0%, #eefcf9 48%, #f6f8ff 100%);
  position: relative;
  z-index: 5;
}

.features-inner {
  max-width: 1420px;
  margin: 0 auto;
}

.features-header {
  text-align: center;
  margin-bottom: 48px;
}

.features-title {
  font-size: 36px;
  font-weight: 800;
  color: #111127;
  margin-bottom: 14px;
  letter-spacing: -0.8px;
}

.features-subtitle {
  font-size: 16px;
  color: #8b8ba8;
  line-height: 1.6;
  max-width: 500px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 48px;
  align-items: stretch;
}

.feature-card {
  background: #ffffff;
  border: 1px solid #e8e8f0;
  border-radius: 16px;
  padding: 34px 32px;
  min-height: 220px;
  opacity: 1 !important;
  transform: none;
  transition: all 0.3s ease;
  position: relative;
  z-index: 5;
  box-shadow: 0 10px 28px rgba(28, 38, 89, 0.06);
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(37, 54, 212, 0.08);
  border-color: #d0d0e8;
}

.feature-icon-wrapper {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

.feature-title {
  font-size: 18px;
  font-weight: 700;
  color: #111127;
  margin-bottom: 10px;
}

.feature-desc {
  font-size: 14px;
  color: #8b8ba8;
  line-height: 1.65;
}

/* ─── CTA SECTION ─── */
.cta-section {
  padding: 100px 24px;
  background: #ffffff;
  position: relative;
  z-index: 5;
}

.cta-inner {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

.cta-title {
  font-size: 36px;
  font-weight: 800;
  color: #111127;
  margin-bottom: 16px;
  letter-spacing: -0.8px;
}

.cta-subtitle {
  font-size: 16px;
  color: #8b8ba8;
  margin-bottom: 36px;
  line-height: 1.6;
}

.btn-cta {
  padding: 16px 36px;
  font-size: 15px;
  border-radius: 10px;
}

/* ─── FOOTER ─── */
.landing-footer {
  border-top: 1px solid #f0f0f6;
  padding: 28px 24px;
  background: #fafaff;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
}

.footer-brand-name {
  font-size: 15px;
  font-weight: 700;
  color: #2536d4;
}

.footer-links {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.footer-link {
  font-size: 13px;
  color: #8b8ba8;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-link:hover {
  color: #2536d4;
}

.footer-copy {
  font-size: 13px;
  color: #b0b0c8;
}

/* ─── MODAL ─── */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
}

.modal-content {
  background: #ffffff;
  border-radius: 20px;
  padding: 24px;
  max-width: 900px;
  width: 100%;
  position: relative;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.3);
}

.modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #f0f0f6;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4a4a6a;
  transition: all 0.2s ease;
  z-index: 10;
}

.modal-close:hover {
  background: #e4e4ee;
  color: #111127;
}

.modal-video {
  aspect-ratio: 16 / 9;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: #0f172a;
}

.video-iframe {
  width: 100%;
  height: 100%;
}

/* ─── RESPONSIVE ─── */
@media (max-width: 1024px) {
  .hero-side-animation {
    display: none;
  }

  .features-section {
    padding: 80px 24px 72px;
  }

  .features-grid {
    gap: 24px;
  }

  .feature-card {
    min-height: 184px;
    padding: 28px 24px;
  }
}

@media (max-width: 768px) {
  .nav-links,
  .nav-actions {
    display: none;
  }

  .mobile-menu-btn {
    display: block;
  }

  .mobile-menu {
    display: flex;
  }

  .hero-section {
    padding-top: 110px;
    padding-bottom: 48px;
  }

  .hero-title {
    font-size: 32px;
    letter-spacing: -0.8px;
  }

  .hero-subtitle {
    font-size: 15px;
  }

  .hide-mobile {
    display: none;
  }

  .hero-buttons {
    flex-direction: column;
    gap: 12px;
  }

  .btn-primary,
  .btn-secondary {
    width: 100%;
    justify-content: center;
  }

  .dashboard-wrapper {
    margin-top: 40px;
  }

  .floating-badge {
    right: 24px;
    bottom: -12px;
    padding: 10px 16px;
  }

  .badge-value {
    font-size: 13px;
  }

  .badge-label {
    font-size: 11px;
  }

  .features-section {
    padding: 64px 24px;
  }

  .features-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .features-title {
    font-size: 28px;
  }

  .cta-section {
    padding: 64px 24px;
  }

  .cta-title {
    font-size: 28px;
  }

  .footer-inner {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }

  .footer-links {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 28px;
  }

  .floating-badge {
    right: 24px;
    bottom: -10px;
    gap: 8px;
    padding: 8px 14px;
  }

  .badge-icon {
    width: 32px;
    height: 32px;
  }
}
</style>
