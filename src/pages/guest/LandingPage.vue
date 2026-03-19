<template>
  <div>
    <!-- Navigation -->
    <nav ref="navRef" class="fixed top-0 left-0 right-0 z-50 opacity-0">
      <div class="max-w-7xl mx-auto px-6 py-4">
        <div class="glass-card rounded-2xl px-6 py-3 flex justify-between items-center">
          <div class="flex items-center gap-3">
            <!-- Logo -->
            <div
              class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30"
            >
              <svg
                class="w-6 h-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                />
              </svg>
            </div>
            <span class="text-xl font-bold">{{ appName }}</span>
          </div>
          <div class="flex items-center gap-4">
            <router-link
              to="/login"
              class="px-5 py-2 text-sm font-medium rounded-xl hover:bg-white/10 transition-all duration-200"
            >
              Sign In
            </router-link>
            <router-link
              to="/register"
              class="px-5 py-2 text-sm font-medium rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-blue-600/25"
            >
              Get Started
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Particles Container -->
    <div ref="particlesRef" class="fixed inset-0 pointer-events-none" style="z-index: 1"></div>

    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center px-6" style="z-index: 2">
      <div class="max-w-7xl mx-auto text-center relative z-10">
        <!-- Badge -->
        <div
          ref="heroBadgeRef"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm mb-8 opacity-0"
        >
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          {{ heroBadge }}
        </div>

        <!-- Main Heading -->
        <h1 class="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
          <span ref="heroLine1Ref" class="block opacity-0">{{ heroLine1 }}</span>
          <span ref="heroLine2Ref" class="block gradient-text opacity-0">{{ heroLine2 }}</span>
          <span ref="heroLine3Ref" class="block opacity-0">{{ heroLine3 }}</span>
        </h1>

        <!-- Subtitle -->
        <p ref="heroSubtitleRef" class="text-xl md:text-2xl max-w-2xl mx-auto mb-10 opacity-0">
          {{ heroSubtitle }}
        </p>

        <!-- CTA Buttons -->
        <div
          ref="heroCtaRef"
          class="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0"
        >
          <router-link
            :to="ctaPrimaryUrl"
            class="group px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-lg hover:from-blue-500 hover:to-indigo-500 transition-all duration-300 shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 hover:scale-105 flex items-center gap-2"
          >
            {{ ctaPrimaryText }}
            <svg
              class="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </router-link>
          <a
            :href="ctaSecondaryUrl"
            class="px-8 py-4 rounded-2xl glass-card font-semibold text-lg hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            {{ ctaSecondaryText }}
          </a>
        </div>
      </div>

      <!-- Floating Glass Cards -->
      <div class="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          ref="float1Ref"
          class="float-card absolute top-1/4 left-10 glass-card rounded-2xl p-6 w-48 opacity-0"
        >
          <div class="w-10 h-10 rounded-lg bg-blue-500/30 flex items-center justify-center mb-3">
            <svg
              class="w-5 h-5 text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
              />
            </svg>
          </div>
          <p class="text-sm font-medium">2FA Protected</p>
          <p class="text-xs opacity-50 mt-1">Google Authenticator</p>
        </div>

        <div
          ref="float2Ref"
          class="float-card absolute top-1/3 right-16 glass-card rounded-2xl p-6 w-52 opacity-0"
        >
          <div class="w-10 h-10 rounded-lg bg-emerald-500/30 flex items-center justify-center mb-3">
            <svg
              class="w-5 h-5 text-emerald-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
          <p class="text-sm font-medium">Email Verified</p>
          <p class="text-xs opacity-50 mt-1">Trusted identity</p>
        </div>

        <div
          ref="float3Ref"
          class="float-card absolute bottom-1/4 left-1/4 glass-card rounded-2xl p-6 w-56 opacity-0"
        >
          <div class="w-10 h-10 rounded-lg bg-purple-500/30 flex items-center justify-center mb-3">
            <svg
              class="w-5 h-5 text-purple-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"
              />
            </svg>
          </div>
          <p class="text-sm font-medium">Recovery Codes</p>
          <p class="text-xs opacity-50 mt-1">Backup access guaranteed</p>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="relative py-32 px-6" style="z-index: 2">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <h2 ref="featureTitleRef" class="text-4xl md:text-5xl font-bold mb-4 opacity-0">
            Enterprise <span class="gradient-text">Security</span> Features
          </h2>
          <p ref="featureSubtitleRef" class="text-xl opacity-0 max-w-xl mx-auto">
            Everything you need to secure your application from day one.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="feature in features"
            :key="feature.title"
            class="feature-card glass-card rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 group cursor-default opacity-0"
          >
            <div
              class="w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
              :class="`bg-${feature.color}-500/20`"
              :style="{ backgroundColor: feature.bgColor }"
            >
              <svg
                class="w-7 h-7"
                :style="{ color: feature.iconColor }"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path stroke-linecap="round" stroke-linejoin="round" :d="feature.icon" />
              </svg>
            </div>
            <h3 class="text-xl font-bold mb-2">{{ feature.title }}</h3>
            <p class="text-sm opacity-50 leading-relaxed">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="relative py-32 px-6" style="z-index: 2">
      <div class="max-w-4xl mx-auto text-center">
        <div ref="ctaCardRef" class="glass-card rounded-3xl p-12 md:p-16 glow-blue opacity-0">
          <h2 class="text-4xl md:text-5xl font-bold mb-4">
            Ready to <span class="gradient-text">Secure</span> Your App?
          </h2>
          <p class="text-xl opacity-50 mb-8 max-w-lg mx-auto">
            Set up enterprise-grade authentication in minutes, not days.
          </p>
          <router-link
            to="/register"
            class="inline-flex items-center gap-2 px-10 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-lg hover:from-blue-500 hover:to-indigo-500 transition-all duration-300 shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 hover:scale-105"
          >
            Create Your Account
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
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-white/10 py-8 px-6 relative" style="z-index: 2">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row justify-between items-center gap-6">
          <div class="flex items-center gap-3">
            <div
              class="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center"
            >
              <svg
                class="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                />
              </svg>
            </div>
            <span class="font-bold">{{ appName }}</span>
          </div>

          <div class="flex items-center gap-6 text-sm opacity-50">
            <router-link to="/terms" class="hover:opacity-100 transition"
              >Terms of Service</router-link
            >
            <router-link to="/privacy" class="hover:opacity-100 transition"
              >Privacy Policy</router-link
            >
          </div>

          <p class="text-sm opacity-40">
            &copy; {{ currentYear }} {{ appName }}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ── Data (defaults — later fetch from API: GET /api/landing-settings) ──
const appName = ref('G2FA')
const heroBadge = ref('Secure by Default')
const heroLine1 = ref('Next-Gen')
const heroLine2 = ref('Authentication')
const heroLine3 = ref('Platform')
const heroSubtitle = ref(
  'Enterprise-grade two-factor authentication with Google Authenticator. Protect your accounts with military-grade security.',
)
const ctaPrimaryText = ref('Start Free')
const ctaPrimaryUrl = ref('/register')
const ctaSecondaryText = ref('Learn More')
const ctaSecondaryUrl = ref('#features')
const currentYear = new Date().getFullYear()

const features = [
  {
    icon: 'M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z',
    title: 'Two-Factor Auth',
    desc: 'Google Authenticator TOTP-based 2FA with QR code setup and recovery codes.',
    color: 'blue',
    bgColor: 'rgba(59, 130, 246, 0.2)',
    iconColor: '#60a5fa',
  },
  {
    icon: 'M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75',
    title: 'Email Verification',
    desc: 'Mandatory email verification ensures all users have valid, verified email addresses.',
    color: 'emerald',
    bgColor: 'rgba(16, 185, 129, 0.2)',
    iconColor: '#34d399',
  },
  {
    icon: 'M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z',
    title: 'Admin Controls',
    desc: 'Super admin panel to manage themes, fonts, SMTP settings, and force 2FA policies.',
    color: 'amber',
    bgColor: 'rgba(245, 158, 11, 0.2)',
    iconColor: '#fbbf24',
  },
  {
    icon: 'M21.752 15.002A9.718 9.718 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z',
    title: 'Dark/Light Mode',
    desc: 'Beautiful glass morphism theme with system-wide default and per-user preferences.',
    color: 'purple',
    bgColor: 'rgba(139, 92, 246, 0.2)',
    iconColor: '#a78bfa',
  },
  {
    icon: 'M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12',
    title: 'Dynamic Fonts',
    desc: 'Choose from 1000+ Google Fonts with live preview and cached API responses.',
    color: 'pink',
    bgColor: 'rgba(236, 72, 153, 0.2)',
    iconColor: '#f472b6',
  },
  {
    icon: 'M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z',
    title: 'Password Security',
    desc: 'Bcrypt hashing, password confirmation for sensitive actions, and reset flow.',
    color: 'cyan',
    bgColor: 'rgba(6, 182, 212, 0.2)',
    iconColor: '#22d3ee',
  },
]

// ── Template refs ──
const navRef = ref<HTMLElement>()
const particlesRef = ref<HTMLElement>()
const heroBadgeRef = ref<HTMLElement>()
const heroLine1Ref = ref<HTMLElement>()
const heroLine2Ref = ref<HTMLElement>()
const heroLine3Ref = ref<HTMLElement>()
const heroSubtitleRef = ref<HTMLElement>()
const heroCtaRef = ref<HTMLElement>()
const float1Ref = ref<HTMLElement>()
const float2Ref = ref<HTMLElement>()
const float3Ref = ref<HTMLElement>()
const featureTitleRef = ref<HTMLElement>()
const featureSubtitleRef = ref<HTMLElement>()
const ctaCardRef = ref<HTMLElement>()

// ── GSAP Animations (identical to Blade version) ──
onMounted(() => {
  // Set initial positions
  gsap.set(navRef.value!, { y: -20 })
  gsap.set(heroBadgeRef.value!, { y: 20 })
  gsap.set([heroLine1Ref.value!, heroLine2Ref.value!, heroLine3Ref.value!], { y: 40 })
  gsap.set(heroSubtitleRef.value!, { y: 20 })
  gsap.set(heroCtaRef.value!, { y: 20 })
  gsap.set(float1Ref.value!, { x: -50 })
  gsap.set(float2Ref.value!, { x: 50 })
  gsap.set(float3Ref.value!, { x: -30 })
  gsap.set(featureTitleRef.value!, { y: 30 })
  gsap.set(featureSubtitleRef.value!, { y: 20 })
  gsap.set(ctaCardRef.value!, { y: 40, scale: 0.95 })

  // Nav animation
  gsap.to(navRef.value!, { opacity: 1, y: 0, duration: 1, delay: 0.2, ease: 'power3.out' })

  // Hero badge
  gsap.to(heroBadgeRef.value!, { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: 'power3.out' })

  // Hero title lines — staggered
  gsap.to([heroLine1Ref.value!, heroLine2Ref.value!, heroLine3Ref.value!], {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.15,
    delay: 0.7,
    ease: 'power3.out',
  })

  // Hero subtitle
  gsap.to(heroSubtitleRef.value!, {
    opacity: 0.6,
    y: 0,
    duration: 0.8,
    delay: 1.3,
    ease: 'power3.out',
  })

  // Hero CTA
  gsap.to(heroCtaRef.value!, { opacity: 1, y: 0, duration: 0.8, delay: 1.5, ease: 'power3.out' })

  // Floating cards
  gsap.to(float1Ref.value!, { opacity: 0.7, x: 0, duration: 1.2, delay: 1.8, ease: 'power3.out' })
  gsap.to(float2Ref.value!, { opacity: 0.7, x: 0, duration: 1.2, delay: 2.0, ease: 'power3.out' })
  gsap.to(float3Ref.value!, { opacity: 0.7, x: 0, duration: 1.2, delay: 2.2, ease: 'power3.out' })

  // Scroll-triggered: feature title
  gsap.to(featureTitleRef.value!, {
    scrollTrigger: {
      trigger: featureTitleRef.value!,
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out',
  })

  // Scroll-triggered: feature subtitle
  gsap.to(featureSubtitleRef.value!, {
    scrollTrigger: {
      trigger: featureSubtitleRef.value!,
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    delay: 0.2,
    ease: 'power3.out',
  })

  // Scroll-triggered: feature cards
  const featureCards = document.querySelectorAll('.feature-card')
  gsap.set(featureCards, { y: 40 })
  gsap.to(featureCards, {
    scrollTrigger: {
      trigger: featureCards[0],
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power3.out',
  })

  // Scroll-triggered: CTA card
  gsap.to(ctaCardRef.value!, {
    scrollTrigger: {
      trigger: ctaCardRef.value!,
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.8,
    ease: 'power3.out',
  })

  // Create particles
  createParticles()
})

function createParticles() {
  const container = particlesRef.value
  if (!container) return

  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div')
    particle.className = 'particle'
    particle.style.left = Math.random() * 100 + '%'
    particle.style.top = Math.random() * 100 + '%'
    particle.style.opacity = String(Math.random() * 0.5 + 0.1)
    const size = Math.random() * 4 + 2 + 'px'
    particle.style.width = size
    particle.style.height = size
    container.appendChild(particle)

    gsap.to(particle, {
      y: -100 + Math.random() * -200,
      x: (Math.random() - 0.5) * 100,
      opacity: 0,
      duration: 3 + Math.random() * 4,
      repeat: -1,
      delay: Math.random() * 3,
      ease: 'power1.out',
    })
  }
}
</script>
