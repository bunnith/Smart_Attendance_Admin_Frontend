# Implementation Plan: Landing Page Redesign

## Overview

This implementation plan transforms the Smart Attendance landing page from a dark-themed authentication platform (G2FA) to a modern, light-themed workforce attendance management system. The redesign maintains the existing Vue 3 + GSAP animation architecture while updating visual theme, messaging, navigation structure, and feature presentation to align with attendance management use cases.

The implementation follows an incremental approach: update content and branding first, then transform the visual theme, add new components (navigation menu, dashboard mockup, demo modal), redesign feature showcase, update CTA and footer sections, and finally verify responsive design and animations.

## Tasks

- [x] 1. Update application branding and hero section content
  - [x] 1.1 Update branding references and hero section messaging
    - Change `appName` from "G2FA" to "Smart Attendance"
    - Update `heroBadge` from "Secure by Default" to "98% Checked-In"
    - Update hero heading lines to attendance-focused messaging: "Master Your Workforce" / "Attendance." / ""
    - Update `heroSubtitle` to "Automate time-tracking, eliminate buddy-punching, and gain real-time precision over your entire workforce."
    - Update CTA button text: `ctaPrimaryText` to "Start Free Trial", `ctaSecondaryText` to "Watch Demo"
    - Update logo icon SVG from shield to attendance-related icon (clock/calendar)
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 8.1, 8.2, 8.3, 8.4_

- [ ] 2. Transform visual theme to light mode
  - [x] 2.1 Apply light theme class and update CSS custom properties
    - Add `.light` class to root element in template
    - Update CSS custom properties for light theme in component or global styles
    - Adjust glass morphism opacity values for light backgrounds (--glass-bg-opacity: 0.45, --glass-border-opacity: 0.18)
    - Update primary color scheme to blue accent colors (#3b82f6, #6366f1, #8b5cf6)
    - _Requirements: 1.1, 1.2, 1.3_
  - [x] 2.2 Verify text contrast ratios for WCAG AA compliance
    - Test all text elements against light backgrounds using browser DevTools or contrast checker
    - Adjust text opacity values if needed to meet 4.5:1 ratio for normal text, 3:1 for large text
    - Update gradient text colors if contrast is insufficient
    - _Requirements: 1.5_

- [x] 3. Implement navigation menu with routing
  - [x] 3.1 Add navigation links to navigation bar
    - Add navigation links section between logo and action buttons
    - Implement links: "Solutions", "Features", "Pricing", "About"
    - Add click handlers for smooth scroll to sections (Solutions, Features) using `scrollTo` function
    - Add Vue Router links for pages (Pricing, About)
    - Update "Sign In" to "Login" text
    - Update "Get Started" button text
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 11.1, 11.2, 11.3, 11.4, 11.5_
  - [x] 3.2 Implement smooth scroll behavior for section anchors
    - Create `scrollTo(selector: string)` function that uses `element.scrollIntoView({ behavior: 'smooth', block: 'start' })`
    - Add error handling for missing elements
    - Add fallback to instant scroll using `window.location.hash` if smooth scroll fails
    - _Requirements: 11.2_

- [x] 4. Replace floating cards with dashboard mockup
  - [x] 4.1 Remove authentication-focused floating glass cards
    - Remove `float1Ref`, `float2Ref`, `float3Ref` template refs and their associated elements
    - Remove floating card animations from GSAP setup
    - Remove the absolute positioned container with floating cards
    - _Requirements: 2.6, 4.1_
  - [x] 4.2 Add dashboard mockup image display
    - Create reactive refs for dashboard mockup: `dashboardMockupUrl` and `dashboardMockupAlt`
    - Add dashboard mockup section in hero with responsive image element
    - Implement image error handler `handleImageError` that sets fallback to placeholder image
    - Add `loading="lazy"` attribute for performance
    - Add GSAP animation for mockup entrance (duration: 1.2s, delay: 1.8s)
    - Style mockup with responsive sizing (max-width, shadow effects)
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [x] 5. Redesign feature showcase section
  - [x] 5.1 Update feature section title and subtitle
    - Change section title from "Enterprise Security Features" to "Engineered for Precision"
    - Apply gradient text to "Precision" word
    - Update subtitle from "Everything you need to secure your application from day one." to "Everything you need to manage workforce attendance effectively."
    - _Requirements: 5.1_
  - [x] 5.2 Replace authentication features with attendance features
    - Update features array with 6 new attendance-focused features:
      1. Smart Check-In: "QR codes, NFC tags, and GPS geofencing ensure accurate attendance tracking."
      2. Real-Time Insights: "Dashboard analytics and automated compliance reports keep you informed."
      3. Seamless Integration: "Connect with payroll providers and HR management tools effortlessly."
      4. Automated Scheduling: "Shift management and schedule optimization made simple."
      5. Mobile-First Design: "Native mobile apps for iOS and Android with offline support."
      6. Advanced Reporting: "Custom reports and data export capabilities for deep analysis."
    - Update icon SVG paths for each feature (attendance-related icons)
    - Update color schemes (blue, emerald, amber, purple, pink, cyan)
    - _Requirements: 5.2, 5.3, 5.4, 5.5, 5.6_

- [ ] 6. Implement demo video modal
  - [x] 6.1 Create demo modal component structure
    - Add reactive refs: `showDemoModal` (boolean), `demoVideoUrl` (string), `demoVideoEnabled` (boolean)
    - Create modal template using Teleport to body with overlay and content sections
    - Add glass-card styling to modal content
    - Add close button with SVG icon
    - Add video container with iframe element
    - _Requirements: 12.1, 12.2_
  - [x] 6.2 Implement modal open/close behavior
    - Create `openDemoModal()` function that checks if video is enabled, sets `showDemoModal` to true, and sets `document.body.style.overflow = 'hidden'`
    - Create `closeDemoModal()` function that sets `showDemoModal` to false and restores body overflow
    - Add click handler to "Watch Demo" button that calls `openDemoModal()`
    - Add click handler to overlay that calls `closeDemoModal()`
    - Add click handler to close button that calls `closeDemoModal()`
    - Add keyboard event listener in `onMounted` for ESC key to close modal
    - _Requirements: 12.1, 12.3, 12.4, 12.5_

- [x] 7. Update CTA section messaging
  - [x] 7.1 Update CTA section content
    - Change heading from "Ready to Secure Your App?" to "Ready to optimize your team?"
    - Apply gradient text to "optimize" word
    - Update subtitle from "Set up enterprise-grade authentication in minutes, not days." to "Start tracking attendance with precision in minutes."
    - Update button text from "Create Your Account" to "Sign Up Now"
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [x] 8. Update footer with relevant links
  - [x] 8.1 Add new footer links
    - Add "Security" link routing to `/security`
    - Add "Status" link routing to external status page (e.g., `https://status.smartattendance.com`)
    - Add "Contact Support" link with mailto: `support@smartattendance.com`
    - Maintain existing "Terms of Service" and "Privacy Policy" links
    - Update footer branding to display "Smart Attendance"
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 8.3_

- [x] 9. Verify responsive design and animations
  - [x] 9.1 Test responsive breakpoints
    - Test layout at mobile (375px), tablet (768px), and desktop (1440px) widths
    - Verify navigation bar adapts correctly (consider mobile menu for future enhancement)
    - Verify hero section stacks vertically on mobile
    - Verify feature grid adjusts columns based on viewport (1 col mobile, 2 col tablet, 3 col desktop)
    - Verify dashboard mockup scales proportionally on smaller viewports
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_
  - [x] 9.2 Verify animation performance
    - Test all GSAP animations render smoothly without jank
    - Verify scroll-triggered animations work correctly for features and CTA sections
    - Verify no layout shifts occur during animations
    - Test particle system performance
    - Add `prefers-reduced-motion` media query support for accessibility
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_

- [ ] 10. Checkpoint - Verify all changes and test functionality
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- All tasks involve modifying the existing `LandingPage.vue` component rather than creating new files
- The implementation preserves the existing GSAP animation architecture and glass morphism styling system
- No property-based tests are included because this is a UI redesign feature without algorithmic logic
- Testing should focus on visual regression, accessibility (WCAG AA compliance), and responsive design
- The design uses Vue 3 Composition API with TypeScript for type safety
- All content is currently hardcoded in the component; future enhancement could fetch from API endpoint `/api/landing-settings`
- Navigation links for "Solutions", "Pricing", and "About" may need corresponding pages/sections created separately
- Demo video URL should be updated to actual video hosting URL (YouTube, Vimeo, or custom)
- Dashboard mockup image needs to be created and placed in `/public/images/dashboard-preview.png`
- Placeholder image for error fallback should be placed in `/public/images/dashboard-placeholder.svg`

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["2.1", "3.1", "5.1", "7.1", "8.1"] },
    { "id": 2, "tasks": ["2.2", "3.2", "4.1", "5.2", "6.1"] },
    { "id": 3, "tasks": ["4.2", "6.2"] },
    { "id": 4, "tasks": ["9.1", "9.2"] }
  ]
}
```
