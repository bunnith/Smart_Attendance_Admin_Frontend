# Design Document: Landing Page Redesign

## Overview

This design document specifies the technical approach for transforming the Smart Attendance landing page from a dark-themed authentication platform (G2FA) to a modern, light-themed workforce attendance management system. The redesign maintains the existing Vue 3 + GSAP animation architecture while adapting the visual theme, messaging, and component structure to align with attendance management use cases.

### Design Goals

1. **Visual Theme Transformation**: Migrate from dark purple/blue gradient backgrounds to clean, professional light backgrounds while preserving glass morphism effects
2. **Messaging Alignment**: Replace authentication-focused content with attendance management messaging and features
3. **Component Reusability**: Maintain existing component structure and animation patterns to minimize refactoring
4. **Performance Preservation**: Ensure animations remain smooth and performant with hardware-accelerated CSS properties
5. **Responsive Design**: Maintain existing responsive breakpoints and mobile-first approach

### Key Design Decisions

**Decision 1: Preserve Existing Component Structure**

- **Rationale**: The current LandingPage.vue component has a well-architected structure with GSAP animations, glass morphism styling, and responsive layout. Refactoring the entire component would introduce unnecessary risk and development time.
- **Approach**: Modify content, styling, and visual elements within the existing component structure rather than rebuilding from scratch.

**Decision 2: Adapt Glass Morphism for Light Backgrounds**

- **Rationale**: The existing glass.css system already includes light mode variants for all glass styles (liquid, card, crystal, frosted, glass3d). These can be leveraged by applying the `.light` class to the root element.
- **Approach**: Use existing `.light` class modifiers and adjust CSS custom properties for optimal light theme appearance.

**Decision 3: Replace Floating Cards with Dashboard Mockup**

- **Rationale**: The current floating glass cards showcase authentication features (2FA Protected, Email Verified, Recovery Codes) which are not relevant to attendance management. A dashboard mockup provides more value by visualizing the product interface.
- **Approach**: Remove floating card elements and introduce a dashboard mockup image positioned prominently in the hero section.

**Decision 4: Implement Navigation Menu with Scroll Behavior**

- **Rationale**: The current implementation only has Sign In/Get Started buttons. A full navigation menu improves information architecture and allows visitors to explore specific product aspects.
- **Approach**: Add navigation links that use Vue Router for page navigation and smooth scroll for section anchors.

## Architecture

### Component Architecture

The landing page follows a single-file component (SFC) architecture with the following structure:

```
LandingPage.vue
├── Template Layer
│   ├── Navigation Bar (fixed positioning)
│   ├── Particles Container (background decoration)
│   ├── Hero Section
│   │   ├── Badge
│   │   ├── Heading (3 lines with gradient text)
│   │   ├── Subtitle
│   │   ├── CTA Buttons
│   │   └── Dashboard Mockup (NEW)
│   ├── Features Section
│   │   ├── Section Title
│   │   ├── Section Subtitle
│   │   └── Feature Cards Grid
│   ├── CTA Section
│   │   └── Glass Card with CTA
│   └── Footer
│       ├── Logo
│       ├── Navigation Links
│       └── Copyright
├── Script Layer (Composition API)
│   ├── Reactive Data (content configuration)
│   ├── Template Refs (DOM element references)
│   ├── GSAP Animation Setup (onMounted)
│   └── Particle Generation Logic
└── Style Layer
    ├── Global Glass Morphism (glass.css)
    ├── Tailwind Utility Classes
    └── Component-Specific Styles
```

### State Management

The landing page uses local component state (Vue 3 Composition API) rather than Pinia store:

- **Content Data**: Reactive refs for all text content (heading, subtitle, CTA text, feature descriptions)
- **Template Refs**: Direct DOM references for GSAP animation targets
- **No External State**: Landing page is stateless and does not depend on authentication or user data

### Animation Architecture

GSAP (GreenSock Animation Platform) handles all entrance animations and scroll-triggered effects:

1. **Timeline-Based Entrance Animations**: Sequential animations for hero section elements
2. **ScrollTrigger Plugin**: Lazy-load animations for features section and CTA card
3. **Particle System**: Continuous floating particle animations in background
4. **Hardware Acceleration**: All animations use transform and opacity properties for GPU acceleration

## Components and Interfaces

### Navigation Bar Component

**Purpose**: Provide site navigation and primary action buttons

**Structure**:

```vue
<nav class="fixed top-0 left-0 right-0 z-50">
  <div class="glass-card">
    <div class="logo-section">
      <Logo icon="attendance" />
      <span>Smart Attendance</span>
    </div>
    <div class="nav-links">
      <a @click="scrollTo('#solutions')">Solutions</a>
      <a @click="scrollTo('#features')">Features</a>
      <router-link to="/pricing">Pricing</router-link>
      <router-link to="/about">About</router-link>
    </div>
    <div class="nav-actions">
      <router-link to="/login">Login</router-link>
      <router-link to="/register" class="btn-primary">Get Started</router-link>
    </div>
  </div>
</nav>
```

**Behavior**:

- Fixed positioning with glass morphism background
- Smooth scroll for section anchors (#features)
- Vue Router navigation for pages (/pricing, /about, /login, /register)
- Responsive: Collapses to hamburger menu on mobile (future enhancement)

**Styling**:

- Uses `.glass-card` class with light mode adaptations
- Blue gradient button for primary CTA
- Hover states for all interactive elements

### Hero Section Component

**Purpose**: Primary above-the-fold content with main value proposition

**Structure**:

```vue
<section class="hero-section">
  <div class="hero-content">
    <div class="badge">
      <span class="status-indicator"></span>
      98% Checked-In
    </div>
    <h1>
      <span>Master Your Workforce</span>
      <span class="gradient-text">Attendance.</span>
    </h1>
    <p class="subtitle">
      Automate time-tracking, eliminate buddy-punching, and gain 
      real-time precision over your entire workforce.
    </p>
    <div class="cta-buttons">
      <router-link to="/register" class="btn-primary">
        Start Free Trial
      </router-link>
      <button @click="openDemoModal" class="btn-secondary">
        Watch Demo
      </button>
    </div>
  </div>
  <div class="dashboard-mockup">
    <img src="/images/dashboard-preview.png" alt="Dashboard Preview" />
  </div>
</section>
```

**Key Changes from Current Implementation**:

- Remove floating glass cards (2FA Protected, Email Verified, Recovery Codes)
- Add dashboard mockup image display
- Update badge from "Secure by Default" to "98% Checked-In"
- Update heading to attendance-focused messaging
- Update CTA button text to "Start Free Trial" and "Watch Demo"

### Feature Showcase Component

**Purpose**: Display key product capabilities with visual icons

**Structure**:

```vue
<section id="features" class="features-section">
  <div class="section-header">
    <h2>Engineered for <span class="gradient-text">Precision</span></h2>
    <p>Everything you need to manage workforce attendance effectively.</p>
  </div>
  <div class="features-grid">
    <div v-for="feature in features" class="feature-card glass-card">
      <div class="feature-icon" :style="iconStyle(feature)">
        <svg><!-- Icon SVG --></svg>
      </div>
      <h3>{{ feature.title }}</h3>
      <p>{{ feature.description }}</p>
    </div>
  </div>
</section>
```

**Feature Data Structure**:

```typescript
interface Feature {
  icon: string // SVG path data
  title: string // Feature name
  desc: string // Feature description
  color: string // Color identifier (blue, emerald, amber)
  bgColor: string // Background color (rgba)
  iconColor: string // Icon color (hex)
}
```

**New Features** (replacing authentication features):

1. **Smart Check-In**: QR codes, NFC, GPS geofencing capabilities
2. **Real-Time Insights**: Dashboard analytics and automated compliance reports
3. **Seamless Integration**: Payroll providers and HR management tools
4. **Automated Scheduling**: Shift management and schedule optimization
5. **Mobile-First Design**: Native mobile apps for iOS and Android
6. **Advanced Reporting**: Custom reports and data export capabilities

**Animation Behavior**:

- Scroll-triggered entrance with stagger effect
- Cards animate in sequentially with 0.1s delay between each
- Hover effects: scale transform and background opacity change

### CTA Section Component

**Purpose**: Final conversion prompt before footer

**Structure**:

```vue
<section class="cta-section">
  <div class="glass-card cta-card">
    <h2>Ready to <span class="gradient-text">optimize</span> your team?</h2>
    <p>Start tracking attendance with precision in minutes.</p>
    <router-link to="/register" class="btn-primary">
      Sign Up Now
    </router-link>
  </div>
</section>
```

**Key Changes**:

- Update heading from "Secure Your App" to "optimize your team"
- Update subtitle to attendance-focused messaging
- Update button text from "Create Your Account" to "Sign Up Now"

### Footer Component

**Purpose**: Legal links, support resources, and branding

**Structure**:

```vue
<footer class="footer">
  <div class="footer-content">
    <div class="footer-brand">
      <Logo icon="attendance" />
      <span>Smart Attendance</span>
    </div>
    <div class="footer-links">
      <router-link to="/privacy">Privacy Policy</router-link>
      <router-link to="/terms">Terms of Service</router-link>
      <router-link to="/security">Security</router-link>
      <router-link to="/status">Status</router-link>
      <a href="mailto:support@smartattendance.com">Contact Support</a>
    </div>
    <div class="footer-copyright">
      &copy; {{ currentYear }} Smart Attendance. All rights reserved.
    </div>
  </div>
</footer>
```

**Key Changes**:

- Add new links: Security, Status, Contact Support
- Update branding from "G2FA" to "Smart Attendance"
- Maintain existing layout structure

### Demo Video Modal Component

**Purpose**: Display product demo video in overlay modal

**Structure**:

```vue
<Teleport to="body">
  <div v-if="showDemoModal" class="modal-overlay" @click="closeDemoModal">
    <div class="modal-content glass-card" @click.stop>
      <button class="modal-close" @click="closeDemoModal">
        <svg><!-- Close icon --></svg>
      </button>
      <div class="video-container">
        <iframe 
          :src="demoVideoUrl" 
          frameborder="0" 
          allowfullscreen
        ></iframe>
      </div>
    </div>
  </div>
</Teleport>
```

**Behavior**:

- Opens when "Watch Demo" button is clicked
- Prevents background scrolling when open (body overflow: hidden)
- Closes on overlay click or close button click
- Keyboard accessible (ESC key to close)
- Supports YouTube, Vimeo, or custom video hosting

**State Management**:

```typescript
const showDemoModal = ref(false)
const demoVideoUrl = ref('https://www.youtube.com/embed/VIDEO_ID')

function openDemoModal() {
  showDemoModal.value = true
  document.body.style.overflow = 'hidden'
}

function closeDemoModal() {
  showDemoModal.value = false
  document.body.style.overflow = ''
}

// Keyboard event listener
onMounted(() => {
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && showDemoModal.value) {
      closeDemoModal()
    }
  })
})
```

## Data Models

### Landing Page Content Model

The landing page content is stored as reactive data within the component. Future enhancement: fetch from API endpoint `/api/landing-settings`.

```typescript
interface LandingPageContent {
  // Branding
  appName: string
  logoIcon: 'attendance' | 'security' | 'custom'

  // Hero Section
  heroBadge: string
  heroLine1: string
  heroLine2: string
  heroLine3: string
  heroSubtitle: string

  // CTA Configuration
  ctaPrimaryText: string
  ctaPrimaryUrl: string
  ctaSecondaryText: string
  ctaSecondaryUrl: string

  // Dashboard Mockup
  dashboardMockupUrl: string
  dashboardMockupAlt: string

  // Demo Video
  demoVideoUrl: string
  demoVideoEnabled: boolean

  // Features
  features: Feature[]

  // Footer
  footerLinks: FooterLink[]
}

interface Feature {
  icon: string // SVG path data
  title: string // Feature name
  desc: string // Feature description
  color: string // Color identifier
  bgColor: string // Background color (rgba)
  iconColor: string // Icon color (hex)
}

interface FooterLink {
  label: string
  url: string
  external: boolean
}
```

### Default Content Values

```typescript
const defaultContent: LandingPageContent = {
  appName: 'Smart Attendance',
  logoIcon: 'attendance',

  heroBadge: '98% Checked-In',
  heroLine1: 'Master Your Workforce',
  heroLine2: 'Attendance.',
  heroLine3: '',
  heroSubtitle:
    'Automate time-tracking, eliminate buddy-punching, and gain real-time precision over your entire workforce.',

  ctaPrimaryText: 'Start Free Trial',
  ctaPrimaryUrl: '/register',
  ctaSecondaryText: 'Watch Demo',
  ctaSecondaryUrl: '#demo',

  dashboardMockupUrl: '/images/dashboard-preview.png',
  dashboardMockupAlt: 'Smart Attendance Dashboard Preview',

  demoVideoUrl: 'https://www.youtube.com/embed/VIDEO_ID',
  demoVideoEnabled: true,

  features: [
    {
      icon: 'M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18',
      title: 'Smart Check-In',
      desc: 'QR codes, NFC tags, and GPS geofencing ensure accurate attendance tracking.',
      color: 'blue',
      bgColor: 'rgba(59, 130, 246, 0.2)',
      iconColor: '#60a5fa',
    },
    // ... additional features
  ],

  footerLinks: [
    { label: 'Privacy Policy', url: '/privacy', external: false },
    { label: 'Terms of Service', url: '/terms', external: false },
    { label: 'Security', url: '/security', external: false },
    { label: 'Status', url: 'https://status.smartattendance.com', external: true },
    { label: 'Contact Support', url: 'mailto:support@smartattendance.com', external: true },
  ],
}
```

### Theme Configuration Model

The light theme is controlled by CSS classes and custom properties:

```typescript
interface ThemeConfig {
  mode: 'light' | 'dark'
  glassStyle: 'liquid' | 'card' | 'crystal' | 'frosted' | 'glass3d'
  customProperties: {
    '--color-primary': string
    '--color-secondary': string
    '--color-accent': string
    '--glass-blur': string
    '--glass-bg-opacity': string
    '--glass-border-opacity': string
    '--glass-shadow-opacity': string
  }
}

const lightThemeConfig: ThemeConfig = {
  mode: 'light',
  glassStyle: 'liquid',
  customProperties: {
    '--color-primary': '#3b82f6',
    '--color-secondary': '#6366f1',
    '--color-accent': '#8b5cf6',
    '--glass-blur': '20px',
    '--glass-bg-opacity': '0.45',
    '--glass-border-opacity': '0.18',
    '--glass-shadow-opacity': '0.1',
  },
}
```

### Animation Configuration Model

```typescript
interface AnimationConfig {
  duration: number // Animation duration in seconds
  delay: number // Initial delay in seconds
  stagger: number // Stagger delay between elements
  ease: string // GSAP easing function
}

const heroAnimations: Record<string, AnimationConfig> = {
  nav: { duration: 1, delay: 0.2, stagger: 0, ease: 'power3.out' },
  badge: { duration: 0.8, delay: 0.5, stagger: 0, ease: 'power3.out' },
  heading: { duration: 0.8, delay: 0.7, stagger: 0.15, ease: 'power3.out' },
  subtitle: { duration: 0.8, delay: 1.3, stagger: 0, ease: 'power3.out' },
  cta: { duration: 0.8, delay: 1.5, stagger: 0, ease: 'power3.out' },
  mockup: { duration: 1.2, delay: 1.8, stagger: 0, ease: 'power3.out' },
}

const scrollAnimations: Record<string, AnimationConfig> = {
  featureTitle: { duration: 0.8, delay: 0, stagger: 0, ease: 'power3.out' },
  featureSubtitle: { duration: 0.8, delay: 0.2, stagger: 0, ease: 'power3.out' },
  featureCards: { duration: 0.6, delay: 0, stagger: 0.1, ease: 'power3.out' },
  ctaCard: { duration: 0.8, delay: 0, stagger: 0, ease: 'power3.out' },
}
```

## Error Handling

### Image Loading Errors

**Scenario**: Dashboard mockup image fails to load

**Handling Strategy**:

```vue
<img :src="dashboardMockupUrl" :alt="dashboardMockupAlt" @error="handleImageError" loading="lazy" />
```

```typescript
function handleImageError(event: Event) {
  const img = event.target as HTMLImageElement
  // Fallback to placeholder image
  img.src = '/images/dashboard-placeholder.svg'
  // Log error for monitoring
  console.error('Dashboard mockup failed to load:', dashboardMockupUrl.value)
}
```

### Video Modal Errors

**Scenario**: Demo video URL is invalid or video fails to load

**Handling Strategy**:

```typescript
function openDemoModal() {
  if (!demoVideoEnabled.value || !demoVideoUrl.value) {
    // Show toast notification
    toast.warning('Demo video is currently unavailable. Please try again later.')
    return
  }
  showDemoModal.value = true
  document.body.style.overflow = 'hidden'
}
```

### Navigation Errors

**Scenario**: Router navigation fails or route does not exist

**Handling Strategy**:

```typescript
// In router configuration
router.onError((error) => {
  console.error('Navigation error:', error)
  // Redirect to 404 page or show error toast
  toast.error('Page not found. Redirecting to home.')
  router.push('/')
})
```

### Animation Errors

**Scenario**: GSAP fails to initialize or element refs are null

**Handling Strategy**:

```typescript
onMounted(() => {
  try {
    // Check if all required refs are available
    if (!navRef.value || !heroLine1Ref.value) {
      console.warn('Some animation targets are missing')
      return
    }

    // Initialize animations with error boundaries
    initializeAnimations()
  } catch (error) {
    console.error('Animation initialization failed:', error)
    // Fallback: show content without animations
    showContentWithoutAnimations()
  }
})

function showContentWithoutAnimations() {
  // Set all elements to visible immediately
  const elements = [navRef.value, heroBadgeRef.value /* ... */]
  elements.forEach((el) => {
    if (el) {
      el.style.opacity = '1'
      el.style.transform = 'none'
    }
  })
}
```

### Scroll Behavior Errors

**Scenario**: Smooth scroll to section fails

**Handling Strategy**:

```typescript
function scrollTo(selector: string) {
  try {
    const element = document.querySelector(selector)
    if (!element) {
      console.warn(`Element not found: ${selector}`)
      return
    }

    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  } catch (error) {
    console.error('Scroll error:', error)
    // Fallback to instant scroll
    window.location.hash = selector
  }
}
```

## Testing Strategy

### Overview

This feature involves UI redesign with visual theme transformation, component layout changes, and animation updates. **Property-based testing is NOT applicable** for this feature because:

1. **UI Rendering Focus**: The feature primarily involves visual design, layout, and styling changes
2. **No Algorithmic Logic**: There are no data transformations, parsers, or algorithms to test with universal properties
3. **Deterministic Visual Behavior**: Testing requires visual regression and snapshot testing, not input-variant property validation
4. **Side-Effect Operations**: Animations and DOM manipulations are side effects without testable return values

Therefore, the testing strategy focuses on:

- **Unit Tests**: Component behavior, event handlers, state management
- **Integration Tests**: Router navigation, modal interactions, scroll behavior
- **Visual Regression Tests**: Screenshot comparison for theme transformation
- **Accessibility Tests**: WCAG compliance, keyboard navigation, screen reader support
- **Performance Tests**: Animation frame rates, image loading, bundle size

### Unit Testing Strategy

**Test Framework**: Vitest + Vue Test Utils

**Component Tests**:

1. **Navigation Bar Tests**
   - Renders all navigation links correctly
   - Router navigation works for page links (/pricing, /about, /login)
   - Scroll behavior works for section anchors (#features)
   - Responsive menu toggle works on mobile viewports
   - Active link highlighting works correctly

2. **Hero Section Tests**
   - Renders updated messaging (attendance-focused)
   - Badge displays "98% Checked-In" text
   - Gradient text applies to "Attendance." word
   - CTA buttons route to correct destinations
   - Dashboard mockup image renders with correct src and alt
   - Image error handler sets fallback image

3. **Feature Showcase Tests**
   - Renders all 6 attendance-focused features
   - Each feature card has icon, title, and description
   - Feature cards use correct color schemes
   - Grid layout adjusts based on viewport width

4. **Demo Modal Tests**
   - Modal opens when "Watch Demo" button is clicked
   - Modal closes on overlay click
   - Modal closes on close button click
   - Modal closes on ESC key press
   - Body overflow is hidden when modal is open
   - Body overflow is restored when modal closes
   - Video iframe renders with correct src

5. **Footer Tests**
   - Renders all footer links
   - External links have correct href attributes
   - Copyright year is current year
   - Branding displays "Smart Attendance"

**Example Unit Test**:

```typescript
import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import LandingPage from '@/pages/guest/LandingPage.vue'

describe('LandingPage - Hero Section', () => {
  it('renders attendance-focused messaging', () => {
    const wrapper = mount(LandingPage)

    expect(wrapper.text()).toContain('Master Your Workforce')
    expect(wrapper.text()).toContain('Attendance.')
    expect(wrapper.text()).toContain('Automate time-tracking')
  })

  it('displays 98% Checked-In badge', () => {
    const wrapper = mount(LandingPage)
    const badge = wrapper.find('[data-testid="hero-badge"]')

    expect(badge.text()).toBe('98% Checked-In')
  })

  it('renders dashboard mockup image', () => {
    const wrapper = mount(LandingPage)
    const img = wrapper.find('[data-testid="dashboard-mockup"]')

    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toContain('dashboard-preview.png')
    expect(img.attributes('alt')).toBe('Smart Attendance Dashboard Preview')
  })

  it('handles image load error with fallback', async () => {
    const wrapper = mount(LandingPage)
    const img = wrapper.find('[data-testid="dashboard-mockup"]')

    await img.trigger('error')

    expect(img.attributes('src')).toContain('dashboard-placeholder.svg')
  })
})

describe('LandingPage - Demo Modal', () => {
  it('opens modal when Watch Demo button is clicked', async () => {
    const wrapper = mount(LandingPage)
    const button = wrapper.find('[data-testid="watch-demo-btn"]')

    await button.trigger('click')

    expect(wrapper.find('[data-testid="demo-modal"]').exists()).toBe(true)
    expect(document.body.style.overflow).toBe('hidden')
  })

  it('closes modal on ESC key press', async () => {
    const wrapper = mount(LandingPage)

    // Open modal
    await wrapper.find('[data-testid="watch-demo-btn"]').trigger('click')
    expect(wrapper.find('[data-testid="demo-modal"]').exists()).toBe(true)

    // Press ESC
    const event = new KeyboardEvent('keydown', { key: 'Escape' })
    window.dispatchEvent(event)
    await wrapper.vm.$nextTick()

    expect(wrapper.find('[data-testid="demo-modal"]').exists()).toBe(false)
    expect(document.body.style.overflow).toBe('')
  })
})
```

### Integration Testing Strategy

**Test Scenarios**:

1. **Router Navigation Flow**
   - Clicking "Get Started" navigates to /register
   - Clicking "Login" navigates to /login
   - Clicking "Pricing" navigates to /pricing
   - Clicking "About" navigates to /about

2. **Scroll Behavior**
   - Clicking "Features" link scrolls to #features section
   - Scroll position is correct after navigation
   - Smooth scroll animation completes

3. **Theme Application**
   - Light theme class is applied to root element
   - Glass morphism styles adapt to light backgrounds
   - Text contrast meets WCAG AA standards

4. **Animation Sequence**
   - Hero elements animate in correct order
   - Feature cards animate on scroll trigger
   - No layout shift during animations

### Visual Regression Testing Strategy

**Tool**: Percy, Chromatic, or Playwright visual testing

**Test Cases**:

1. **Theme Transformation**
   - Capture screenshot of entire landing page in light theme
   - Compare against baseline to detect unintended visual changes
   - Verify glass morphism effects render correctly on light backgrounds

2. **Responsive Layouts**
   - Capture screenshots at mobile (375px), tablet (768px), and desktop (1440px) widths
   - Verify layout adapts correctly at each breakpoint
   - Verify dashboard mockup scales proportionally

3. **Component States**
   - Capture hover states for buttons and cards
   - Capture modal open state
   - Capture navigation menu expanded state (mobile)

4. **Animation Frames**
   - Capture key frames of entrance animations
   - Verify no visual glitches during transitions

**Example Visual Test**:

```typescript
import { test, expect } from '@playwright/test'

test.describe('Landing Page Visual Regression', () => {
  test('light theme renders correctly', async ({ page }) => {
    await page.goto('/')

    // Wait for animations to complete
    await page.waitForTimeout(3000)

    // Capture full page screenshot
    await expect(page).toHaveScreenshot('landing-page-light-theme.png', {
      fullPage: true,
      animations: 'disabled',
    })
  })

  test('responsive layout at mobile width', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
    await page.waitForTimeout(3000)

    await expect(page).toHaveScreenshot('landing-page-mobile.png', {
      fullPage: true,
    })
  })

  test('demo modal renders correctly', async ({ page }) => {
    await page.goto('/')
    await page.click('[data-testid="watch-demo-btn"]')
    await page.waitForSelector('[data-testid="demo-modal"]')

    await expect(page).toHaveScreenshot('demo-modal-open.png')
  })
})
```

### Accessibility Testing Strategy

**Tool**: axe-core, Pa11y, or Lighthouse

**Test Cases**:

1. **Color Contrast**
   - Verify all text meets WCAG AA contrast ratios (4.5:1 for normal text, 3:1 for large text)
   - Test gradient text readability
   - Test glass card text contrast on light backgrounds

2. **Keyboard Navigation**
   - Tab through all interactive elements in correct order
   - Verify focus indicators are visible
   - Test modal keyboard accessibility (ESC to close, focus trap)

3. **Screen Reader Support**
   - Verify all images have alt text
   - Verify semantic HTML structure (nav, section, footer)
   - Verify ARIA labels for icon-only buttons

4. **Motion Preferences**
   - Verify animations respect `prefers-reduced-motion` media query
   - Test fallback behavior when animations are disabled

**Example Accessibility Test**:

```typescript
import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Landing Page Accessibility', () => {
  test('should not have accessibility violations', async ({ page }) => {
    await page.goto('/')

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()

    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('keyboard navigation works correctly', async ({ page }) => {
    await page.goto('/')

    // Tab through navigation
    await page.keyboard.press('Tab') // Logo
    await page.keyboard.press('Tab') // Solutions
    await page.keyboard.press('Tab') // Features
    await page.keyboard.press('Tab') // Pricing
    await page.keyboard.press('Tab') // About
    await page.keyboard.press('Tab') // Login
    await page.keyboard.press('Tab') // Get Started

    // Verify focus is on Get Started button
    const focusedElement = await page.evaluate(() => document.activeElement?.textContent)
    expect(focusedElement).toContain('Get Started')
  })
})
```

### Performance Testing Strategy

**Metrics to Monitor**:

1. **Animation Performance**
   - Target: 60 FPS during all animations
   - Measure: Chrome DevTools Performance panel
   - Verify: No layout thrashing or forced reflows

2. **Image Loading**
   - Target: Dashboard mockup loads in < 2 seconds
   - Implement: Lazy loading with `loading="lazy"` attribute
   - Optimize: Use WebP format with PNG fallback

3. **Bundle Size**
   - Target: Landing page bundle < 200 KB (gzipped)
   - Measure: Webpack Bundle Analyzer or Vite Rollup Plugin Visualizer
   - Optimize: Code splitting, tree shaking, dynamic imports

4. **First Contentful Paint (FCP)**
   - Target: < 1.8 seconds
   - Measure: Lighthouse CI
   - Optimize: Critical CSS inlining, font preloading

5. **Cumulative Layout Shift (CLS)**
   - Target: < 0.1
   - Measure: Lighthouse CI
   - Verify: No layout shifts during animation entrance

**Example Performance Test**:

```typescript
import { test, expect } from '@playwright/test'

test.describe('Landing Page Performance', () => {
  test('meets Core Web Vitals thresholds', async ({ page }) => {
    await page.goto('/')

    // Measure performance metrics
    const metrics = await page.evaluate(() => {
      return new Promise((resolve) => {
        new PerformanceObserver((list) => {
          const entries = list.getEntries()
          const lcp = entries.find((e) => e.entryType === 'largest-contentful-paint')
          const cls = entries.find((e) => e.entryType === 'layout-shift')

          resolve({
            lcp: lcp?.startTime || 0,
            cls: cls?.value || 0,
          })
        }).observe({ entryTypes: ['largest-contentful-paint', 'layout-shift'] })
      })
    })

    expect(metrics.lcp).toBeLessThan(2500) // 2.5s threshold
    expect(metrics.cls).toBeLessThan(0.1) // 0.1 threshold
  })

  test('animations run at 60 FPS', async ({ page }) => {
    await page.goto('/')

    // Start performance recording
    await page.evaluate(() => {
      ;(window as any).frameCount = 0
      ;(window as any).startTime = performance.now()

      function countFrames() {
        ;(window as any).frameCount++
        requestAnimationFrame(countFrames)
      }
      countFrames()
    })

    // Wait for animations to complete
    await page.waitForTimeout(3000)

    // Calculate FPS
    const fps = await page.evaluate(() => {
      const elapsed = performance.now() - (window as any).startTime
      return ((window as any).frameCount / elapsed) * 1000
    })

    expect(fps).toBeGreaterThanOrEqual(55) // Allow 5 FPS margin
  })
})
```

### Test Coverage Goals

- **Unit Test Coverage**: > 80% for component logic
- **Integration Test Coverage**: All user flows covered
- **Visual Regression**: All major UI states captured
- **Accessibility**: Zero critical violations
- **Performance**: All Core Web Vitals in "Good" range

## Responsive Design Approach

### Breakpoint Strategy

The landing page uses Tailwind CSS responsive breakpoints:

```css
/* Mobile First Approach */
/* Default: 0-639px (mobile) */
/* sm: 640px+ (large mobile) */
/* md: 768px+ (tablet) */
/* lg: 1024px+ (desktop) */
/* xl: 1280px+ (large desktop) */
/* 2xl: 1536px+ (extra large desktop) */
```

### Component Responsive Behavior

**Navigation Bar**:

```vue
<!-- Desktop: Full navigation -->
<nav class="hidden md:flex items-center gap-6">
  <a>Solutions</a>
  <a>Features</a>
  <a>Pricing</a>
  <a>About</a>
</nav>

<!-- Mobile: Hamburger menu (future enhancement) -->
<button class="md:hidden" @click="toggleMobileMenu">
  <svg><!-- Hamburger icon --></svg>
</button>
```

**Hero Section**:

```vue
<!-- Mobile: Stacked layout -->
<section class="flex flex-col lg:flex-row items-center gap-12">
  <div class="w-full lg:w-1/2">
    <!-- Hero content -->
  </div>
  <div class="w-full lg:w-1/2">
    <!-- Dashboard mockup -->
  </div>
</section>
```

**Typography Scaling**:

```vue
<!-- Heading: Scales from 3xl on mobile to 8xl on desktop -->
<h1 class="text-5xl md:text-7xl lg:text-8xl">
  Master Your Workforce
</h1>

<!-- Subtitle: Scales from base to 2xl -->
<p class="text-xl md:text-2xl">
  Automate time-tracking...
</p>
```

**Feature Grid**:

```vue
<!-- Mobile: 1 column, Tablet: 2 columns, Desktop: 3 columns -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  <div v-for="feature in features" class="feature-card">
    <!-- Feature content -->
  </div>
</div>
```

**Dashboard Mockup Sizing**:

```vue
<img class="w-full max-w-2xl mx-auto" :src="dashboardMockupUrl" alt="Dashboard Preview" />
```

### Mobile-Specific Optimizations

1. **Touch Targets**: Minimum 44x44px for all interactive elements
2. **Font Sizes**: Minimum 16px to prevent zoom on iOS
3. **Spacing**: Increased padding on mobile for better touch accuracy
4. **Image Optimization**: Serve smaller images on mobile using `srcset`

```vue
<img
  :src="dashboardMockupUrl"
  :srcset="`
    ${dashboardMockupMobile} 640w,
    ${dashboardMockupTablet} 1024w,
    ${dashboardMockupDesktop} 1920w
  `"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 1200px"
  alt="Dashboard Preview"
/>
```

## Animation Strategy Using GSAP

### Animation Architecture

The landing page uses GSAP 3.x with the ScrollTrigger plugin for all animations:

```typescript
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
```

### Entrance Animation Sequence

**Timeline**: Hero section elements animate in sequence on page load

```typescript
onMounted(() => {
  // Set initial states (invisible and offset)
  gsap.set(navRef.value, { y: -20, opacity: 0 })
  gsap.set(heroBadgeRef.value, { y: 20, opacity: 0 })
  gsap.set([heroLine1Ref.value, heroLine2Ref.value], { y: 40, opacity: 0 })
  gsap.set(heroSubtitleRef.value, { y: 20, opacity: 0 })
  gsap.set(heroCtaRef.value, { y: 20, opacity: 0 })
  gsap.set(dashboardMockupRef.value, { x: 50, opacity: 0 })

  // Animate in sequence
  const tl = gsap.timeline()

  tl.to(navRef.value, {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: 0.2,
    ease: 'power3.out',
  })
    .to(
      heroBadgeRef.value,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.5',
    )
    .to([heroLine1Ref.value, heroLine2Ref.value], {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    })
    .to(
      heroSubtitleRef.value,
      {
        opacity: 0.6,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.4',
    )
    .to(
      heroCtaRef.value,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.6',
    )
    .to(
      dashboardMockupRef.value,
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: 'power3.out',
      },
      '-=0.8',
    )
})
```

### Scroll-Triggered Animations

**Feature Cards**: Animate in when scrolled into view

```typescript
// Set initial state
gsap.set('.feature-card', { y: 40, opacity: 0 })

// Animate on scroll
gsap.to('.feature-card', {
  scrollTrigger: {
    trigger: '.feature-card',
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
  opacity: 1,
  y: 0,
  duration: 0.6,
  stagger: 0.1,
  ease: 'power3.out',
})
```

**CTA Card**: Scale and fade in on scroll

```typescript
gsap.set(ctaCardRef.value, { y: 40, scale: 0.95, opacity: 0 })

gsap.to(ctaCardRef.value, {
  scrollTrigger: {
    trigger: ctaCardRef.value,
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
  opacity: 1,
  y: 0,
  scale: 1,
  duration: 0.8,
  ease: 'power3.out',
})
```

### Particle Animation System

**Background Particles**: Continuous floating animation

```typescript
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

    // Animate particle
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
```

### Hover Animations

**Button Hover Effects**:

```vue
<router-link
  to="/register"
  class="group px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 
         text-white font-semibold text-lg hover:from-blue-500 hover:to-indigo-500 
         transition-all duration-300 shadow-xl shadow-blue-600/30 
         hover:shadow-blue-500/50 hover:scale-105 flex items-center gap-2"
>
  Start Free Trial
  <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform">
    <!-- Arrow icon -->
  </svg>
</router-link>
```

**Feature Card Hover**:

```vue
<div class="feature-card glass-card rounded-2xl p-8
            hover:bg-white/20 transition-all duration-300
            group cursor-default">
  <div class="w-14 h-14 rounded-xl flex items-center justify-center mb-5
              group-hover:scale-110 transition-transform duration-300">
    <!-- Icon -->
  </div>
  <!-- Content -->
</div>
```

### Reduced Motion Support

**Accessibility**: Respect user's motion preferences

```typescript
onMounted(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReducedMotion) {
    // Disable all animations
    gsap.globalTimeline.clear()

    // Show all content immediately
    showContentWithoutAnimations()
  } else {
    // Initialize animations normally
    initializeAnimations()
  }
})
```

**CSS Fallback**:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Performance Optimization

**Hardware Acceleration**: Use transform and opacity for animations

```typescript
// Good: GPU-accelerated properties
gsap.to(element, {
  x: 100, // transform: translateX(100px)
  y: 50, // transform: translateY(50px)
  scale: 1.2, // transform: scale(1.2)
  rotation: 45, // transform: rotate(45deg)
  opacity: 0.5, // opacity: 0.5
})

// Avoid: CPU-intensive properties
// width, height, top, left, margin, padding
```

**Will-Change Hint**: Optimize for animations

```css
.feature-card {
  will-change: transform, opacity;
}

.hero-section {
  will-change: transform;
}
```

**Animation Cleanup**: Remove ScrollTrigger instances on unmount

```typescript
onUnmounted(() => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
})
```

## Implementation Notes

### Light Theme Application

**Root Element Class**: Apply `.light` class to enable light theme

```typescript
// In App.vue or layout component
onMounted(() => {
  document.documentElement.classList.add('light')
})
```

**CSS Custom Properties**: Override default values for light theme

```css
.light {
  --color-primary: #3b82f6;
  --color-secondary: #6366f1;
  --color-accent: #8b5cf6;
  --glass-bg-opacity: 0.45;
  --glass-border-opacity: 0.18;
  --glass-shadow-opacity: 0.1;
  --font-color-light: #334155;
}
```

### Dashboard Mockup Asset

**Image Requirements**:

- Format: PNG or WebP
- Dimensions: 1920x1080px (16:9 aspect ratio)
- File size: < 500 KB (optimized)
- Content: Screenshot of attendance dashboard showing:
  - Attendance analytics chart
  - Employee check-in status
  - Recent activity feed
  - Key metrics (total employees, checked-in percentage, late arrivals)

**Placeholder**: Use SVG placeholder during development

```svg
<svg width="1920" height="1080" viewBox="0 0 1920 1080">
  <rect width="1920" height="1080" fill="#f1f5f9"/>
  <text x="960" y="540" text-anchor="middle" font-size="48" fill="#64748b">
    Dashboard Preview
  </text>
</svg>
```

### Icon Updates

**Logo Icon**: Replace security shield with attendance icon

```vue
<!-- Current: Security shield -->
<svg viewBox="0 0 24 24">
  <path d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6..." />
</svg>

<!-- New: Clock/attendance icon -->
<svg viewBox="0 0 24 24">
  <path d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
</svg>
```

**Feature Icons**: Use Heroicons v2 for consistency

- Smart Check-In: `CheckBadgeIcon`
- Real-Time Insights: `ChartBarIcon`
- Seamless Integration: `ArrowsRightLeftIcon`
- Automated Scheduling: `CalendarDaysIcon`
- Mobile-First Design: `DevicePhoneMobileIcon`
- Advanced Reporting: `DocumentChartBarIcon`

### Content Migration Checklist

- [ ] Update `appName` from "G2FA" to "Smart Attendance"
- [ ] Update `heroBadge` from "Secure by Default" to "98% Checked-In"
- [ ] Update `heroLine1` to "Master Your Workforce"
- [ ] Update `heroLine2` to "Attendance."
- [ ] Remove `heroLine3` (empty string)
- [ ] Update `heroSubtitle` to attendance messaging
- [ ] Update `ctaPrimaryText` to "Start Free Trial"
- [ ] Update `ctaSecondaryText` to "Watch Demo"
- [ ] Replace `features` array with attendance-focused features
- [ ] Remove floating card refs and elements
- [ ] Add dashboard mockup ref and element
- [ ] Add demo modal component
- [ ] Update footer links
- [ ] Update logo icon

### Navigation Implementation

**Scroll to Section**: Smooth scroll behavior

```typescript
function scrollTo(selector: string) {
  const element = document.querySelector(selector)
  if (!element) return

  element.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
    inline: 'nearest',
  })
}
```

**Router Links**: Use Vue Router for page navigation

```vue
<router-link to="/pricing">Pricing</router-link>
<router-link to="/about">About</router-link>
<router-link to="/login">Login</router-link>
<router-link to="/register">Get Started</router-link>
```

### Demo Video Configuration

**Video Hosting Options**:

1. **YouTube**: `https://www.youtube.com/embed/VIDEO_ID`
2. **Vimeo**: `https://player.vimeo.com/video/VIDEO_ID`
3. **Self-hosted**: `/videos/demo.mp4`

**Iframe Parameters**:

```html
<!-- YouTube with autoplay and controls -->
<iframe
  src="https://www.youtube.com/embed/VIDEO_ID?autoplay=1&controls=1&rel=0"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
></iframe>

<!-- Vimeo with autoplay -->
<iframe
  src="https://player.vimeo.com/video/VIDEO_ID?autoplay=1"
  frameborder="0"
  allow="autoplay; fullscreen; picture-in-picture"
  allowfullscreen
></iframe>
```

### Glass Morphism Customization

**Light Theme Adjustments**: Fine-tune glass effects for light backgrounds

```css
.light .glass-card {
  backdrop-filter: blur(20px) saturate(1.2);
  background: rgba(255, 255, 255, 0.45);
  border: 0.5px solid rgba(255, 255, 255, 0.18);
  box-shadow:
    0 4px 6px rgba(0, 0, 0, 0.1),
    0 0 14px rgba(0, 0, 0, 0.05);
}

.light .glass-card:hover {
  background: rgba(255, 255, 255, 0.55);
  box-shadow:
    0 8px 12px rgba(0, 0, 0, 0.12),
    0 0 20px rgba(0, 0, 0, 0.06);
}
```

**Text Contrast**: Ensure readability on light backgrounds

```css
.light .glass-card {
  color: rgb(15 23 42 / 0.88);
}

.light .glass-card h1,
.light .glass-card h2,
.light .glass-card h3 {
  color: rgb(15 23 42 / 0.95);
}

.light .glass-card p {
  color: rgb(30 41 59 / 0.75);
}
```

### Gradient Text Styling

**Light Theme Gradient**: Adjust gradient colors for light backgrounds

```css
.light .gradient-text {
  background: linear-gradient(
    135deg,
    #2563eb,
    /* Darker blue */ #4f46e5,
    /* Darker indigo */ #7c3aed /* Darker purple */
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### Browser Compatibility

**Supported Browsers**:

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Fallbacks**:

- Backdrop filter: Solid background color fallback
- CSS Grid: Flexbox fallback for older browsers
- Smooth scroll: Instant scroll fallback

```css
@supports not (backdrop-filter: blur(20px)) {
  .glass-card {
    background: rgba(255, 255, 255, 0.9);
  }
}
```

## Design Diagrams

### Component Hierarchy

```mermaid
graph TD
    A[LandingPage.vue] --> B[Navigation Bar]
    A --> C[Particles Container]
    A --> D[Hero Section]
    A --> E[Features Section]
    A --> F[CTA Section]
    A --> G[Footer]
    A --> H[Demo Modal]

    B --> B1[Logo]
    B --> B2[Nav Links]
    B --> B3[Action Buttons]

    D --> D1[Badge]
    D --> D2[Heading]
    D --> D3[Subtitle]
    D --> D4[CTA Buttons]
    D --> D5[Dashboard Mockup]

    E --> E1[Section Header]
    E --> E2[Feature Cards Grid]

    F --> F1[Glass Card]
    F1 --> F2[Heading]
    F1 --> F3[Description]
    F1 --> F4[CTA Button]

    G --> G1[Brand]
    G --> G2[Links]
    G --> G3[Copyright]

    H --> H1[Overlay]
    H --> H2[Modal Content]
    H2 --> H3[Close Button]
    H2 --> H4[Video Iframe]
```

### Animation Timeline

```mermaid
gantt
    title Landing Page Animation Sequence
    dateFormat X
    axisFormat %Ls

    section Hero
    Navigation Bar    :0, 1200
    Badge            :500, 800
    Heading Line 1   :700, 800
    Heading Line 2   :850, 800
    Subtitle         :1300, 800
    CTA Buttons      :1500, 800
    Dashboard Mockup :1800, 1200

    section Scroll
    Feature Title    :crit, 0, 800
    Feature Subtitle :200, 800
    Feature Cards    :400, 1000
    CTA Card         :0, 800
```

### User Flow Diagram

```mermaid
flowchart TD
    Start([Visitor Lands on Page]) --> Nav{Navigation Choice}

    Nav -->|Click Solutions| Scroll1[Scroll to Solutions Section]
    Nav -->|Click Features| Scroll2[Scroll to Features Section]
    Nav -->|Click Pricing| Route1[Navigate to /pricing]
    Nav -->|Click About| Route2[Navigate to /about]
    Nav -->|Click Login| Route3[Navigate to /login]
    Nav -->|Click Get Started| Route4[Navigate to /register]

    Start --> Hero{Hero Section Action}
    Hero -->|Click Start Free Trial| Route4
    Hero -->|Click Watch Demo| Modal[Open Demo Modal]

    Modal --> Watch[Watch Video]
    Watch --> Close{Close Modal}
    Close -->|Click Overlay| Return[Return to Page]
    Close -->|Click Close Button| Return
    Close -->|Press ESC| Return

    Start --> Features[Scroll to Features]
    Features --> CTA{CTA Section Action}
    CTA -->|Click Sign Up Now| Route4

    Start --> Footer{Footer Action}
    Footer -->|Click Privacy| Route5[Navigate to /privacy]
    Footer -->|Click Terms| Route6[Navigate to /terms]
    Footer -->|Click Security| Route7[Navigate to /security]
    Footer -->|Click Status| External1[Open Status Page]
    Footer -->|Click Support| External2[Open Email Client]
```

### Responsive Layout Diagram

```mermaid
graph LR
    subgraph Mobile["Mobile (< 768px)"]
        M1[Navigation<br/>Hamburger Menu]
        M2[Hero<br/>Stacked Vertical]
        M3[Features<br/>1 Column Grid]
        M4[CTA<br/>Full Width]
        M5[Footer<br/>Stacked]
    end

    subgraph Tablet["Tablet (768px - 1024px)"]
        T1[Navigation<br/>Condensed Links]
        T2[Hero<br/>Stacked Vertical]
        T3[Features<br/>2 Column Grid]
        T4[CTA<br/>Centered]
        T5[Footer<br/>2 Column]
    end

    subgraph Desktop["Desktop (> 1024px)"]
        D1[Navigation<br/>Full Links]
        D2[Hero<br/>Side-by-Side]
        D3[Features<br/>3 Column Grid]
        D4[CTA<br/>Centered]
        D5[Footer<br/>3 Column]
    end
```

## Requirements Traceability

This design addresses all requirements from the requirements document:

| Requirement                                | Design Section                     | Implementation Approach                             |
| ------------------------------------------ | ---------------------------------- | --------------------------------------------------- |
| 1.1 - Light background color scheme        | Architecture, Implementation Notes | Apply `.light` class, use light theme CSS variables |
| 1.2 - Glass morphism for light backgrounds | Components and Interfaces          | Leverage existing `.light` glass styles             |
| 1.3 - Blue accent colors                   | Data Models                        | Use `--color-primary: #3b82f6`                      |
| 1.4 - Preserve animations                  | Animation Strategy                 | Maintain GSAP animation structure                   |
| 1.5 - WCAG AA contrast                     | Testing Strategy                   | Accessibility testing with axe-core                 |
| 2.1 - Update hero heading                  | Data Models                        | Set `heroLine1`, `heroLine2` values                 |
| 2.2 - Update tagline                       | Data Models                        | Set `heroSubtitle` value                            |
| 2.3 - Replace badge                        | Data Models                        | Set `heroBadge: "98% Checked-In"`                   |
| 2.4 - Update CTA text                      | Data Models                        | Set `ctaPrimaryText`, `ctaSecondaryText`            |
| 2.5 - Remove floating cards                | Components and Interfaces          | Remove float card refs and elements                 |
| 3.1 - Navigation links                     | Components and Interfaces          | Add nav links array with routing                    |
| 3.2 - Login link                           | Components and Interfaces          | Add router-link to /login                           |
| 3.3 - Get Started button                   | Components and Interfaces          | Add router-link to /register                        |
| 3.4 - Fixed positioning                    | Components and Interfaces          | Use `fixed top-0` classes                           |
| 3.5 - Glass morphism styling               | Components and Interfaces          | Apply `.glass-card` class                           |
| 4.1 - Dashboard mockup image               | Components and Interfaces          | Add img element with mockup                         |
| 4.2 - Prominent positioning                | Components and Interfaces          | Position in hero section                            |
| 4.3 - Visual elements                      | Implementation Notes               | Dashboard screenshot requirements                   |
| 4.4 - Responsive sizing                    | Responsive Design                  | Use responsive image classes                        |
| 4.5 - Efficient loading                    | Implementation Notes               | Use lazy loading, WebP format                       |
| 5.1 - Section title                        | Components and Interfaces          | Update feature section heading                      |
| 5.2 - Smart Check-In feature               | Data Models                        | Add to features array                               |
| 5.3 - Real-Time Insights feature           | Data Models                        | Add to features array                               |
| 5.4 - Seamless Integration feature         | Data Models                        | Add to features array                               |
| 5.5 - Icon-based representation            | Components and Interfaces          | Use Heroicons SVG paths                             |
| 6.1 - CTA heading                          | Components and Interfaces          | Update CTA card heading                             |
| 6.2 - Sign Up Now button                   | Components and Interfaces          | Update button text                                  |
| 6.3 - Glass morphism styling               | Components and Interfaces          | Apply `.glass-card` class                           |
| 6.4 - Route to registration                | Components and Interfaces          | Use router-link to /register                        |
| 7.1 - Footer links                         | Components and Interfaces          | Add footer links array                              |
| 7.2 - Copyright notice                     | Components and Interfaces          | Display current year                                |
| 7.3 - Logical grouping                     | Components and Interfaces          | Group links by category                             |
| 8.1 - Update app name                      | Data Models                        | Set `appName: "Smart Attendance"`                   |
| 8.2 - Update logo icon                     | Implementation Notes               | Use clock/attendance icon                           |
| 8.3 - Footer branding                      | Components and Interfaces          | Display app name in footer                          |
| 9.1 - Responsive breakpoints               | Responsive Design                  | Use Tailwind breakpoints                            |
| 9.2 - Mobile navigation                    | Responsive Design                  | Hamburger menu (future)                             |
| 9.3 - Hero stacking                        | Responsive Design                  | Flex column on mobile                               |
| 9.4 - Feature grid                         | Responsive Design                  | 1/2/3 column grid                                   |
| 9.5 - Mockup scaling                       | Responsive Design                  | Responsive image sizing                             |
| 10.1 - GSAP animations                     | Animation Strategy                 | Maintain GSAP structure                             |
| 10.2 - Scroll-triggered animations         | Animation Strategy                 | Use ScrollTrigger plugin                            |
| 10.3 - No layout shifts                    | Testing Strategy                   | CLS performance testing                             |
| 10.4 - Hardware acceleration               | Animation Strategy                 | Use transform/opacity                               |
| 10.5 - Reduced motion                      | Animation Strategy                 | Respect prefers-reduced-motion                      |
| 11.1-11.5 - Navigation routing             | Components and Interfaces          | Implement scroll and router navigation              |
| 12.1 - Demo modal                          | Components and Interfaces          | Add modal component                                 |
| 12.2 - Video playback                      | Components and Interfaces          | Iframe with video URL                               |
| 12.3 - Close functionality                 | Components and Interfaces          | Overlay/button/ESC handlers                         |
| 12.4 - Prevent scrolling                   | Components and Interfaces          | Set body overflow hidden                            |
| 12.5 - Keyboard navigation                 | Testing Strategy                   | Accessibility testing                               |

## Summary

This design document provides a comprehensive technical specification for transforming the Smart Attendance landing page from a dark-themed authentication platform to a modern, light-themed workforce attendance management system. The design preserves the existing Vue 3 + GSAP architecture while adapting visual themes, messaging, and component structure.

### Key Design Highlights

1. **Minimal Refactoring**: Leverages existing component structure, glass morphism system, and animation framework
2. **Light Theme Integration**: Uses existing `.light` class modifiers from glass.css for seamless theme transformation
3. **Content-Focused Changes**: Primary changes involve updating text content, replacing floating cards with dashboard mockup, and adding navigation menu
4. **Performance Preservation**: Maintains hardware-accelerated animations and optimized rendering
5. **Accessibility First**: Includes comprehensive accessibility testing strategy and reduced motion support
6. **Responsive Design**: Maintains existing mobile-first approach with Tailwind CSS breakpoints

### Implementation Priority

**Phase 1: Core Content Updates**

- Update text content (heading, subtitle, badge, CTA text)
- Replace feature data array with attendance-focused features
- Update branding (app name, logo icon)

**Phase 2: Component Modifications**

- Add navigation menu with links
- Remove floating glass cards
- Add dashboard mockup image display
- Update footer links

**Phase 3: New Features**

- Implement demo video modal
- Add scroll-to-section behavior
- Implement keyboard navigation

**Phase 4: Theme and Polish**

- Apply light theme class
- Fine-tune glass morphism for light backgrounds
- Optimize animations for light theme
- Conduct accessibility audit

**Phase 5: Testing and Optimization**

- Unit tests for all components
- Visual regression testing
- Performance optimization
- Cross-browser testing

### Success Criteria

- [ ] All text content reflects attendance management messaging
- [ ] Light theme applied with proper contrast ratios (WCAG AA)
- [ ] Dashboard mockup displays prominently in hero section
- [ ] Navigation menu functions correctly (scroll and routing)
- [ ] Demo modal opens/closes with proper keyboard support
- [ ] All animations run smoothly at 60 FPS
- [ ] Responsive layout works on mobile, tablet, and desktop
- [ ] Zero critical accessibility violations
- [ ] Core Web Vitals in "Good" range (LCP < 2.5s, CLS < 0.1)
- [ ] All unit tests pass with > 80% coverage
