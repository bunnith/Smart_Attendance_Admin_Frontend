<template>
  <div class="glass-card rounded-2xl p-6">
    <div class="flex items-center gap-3 mb-6">
      <div
        class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center"
      >
        <svg
          class="w-5 h-5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42"
          />
        </svg>
      </div>
      <div>
        <h3 class="text-lg font-bold">Branding &amp; Customization</h3>
        <p class="text-sm opacity-60">
          Complete site identity, backgrounds, landing page, and legal
        </p>
      </div>
    </div>

    <div
      v-if="successMessage"
      class="mb-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2"
    >
      <svg
        class="w-4 h-4 shrink-0"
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
      {{ successMessage }}
    </div>

    <div
      v-if="isDirty"
      class="mb-4 p-3 rounded-xl bg-amber-500/15 border border-amber-500/25 text-amber-300 text-sm flex items-center justify-between"
    >
      <div class="flex items-center gap-2">
        <svg
          class="w-4 h-4 shrink-0 animate-pulse"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
          />
        </svg>
        <span>You have unsaved changes</span>
      </div>
      <button
        @click="revert"
        class="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500/20 border border-amber-500/30 hover:bg-amber-500/30 transition-colors"
      >
        Revert All
      </button>
    </div>

    <!-- Tabs -->
    <div class="flex flex-wrap gap-2 mb-6 border-b border-white/10 pb-4">
      <button
        v-for="t in tabs"
        :key="t.key"
        @click="tab = t.key"
        type="button"
        :class="
          tab === t.key
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
            : 'bg-white/10 border border-white/10 hover:bg-white/20'
        "
        class="px-4 py-2 rounded-xl text-sm font-medium transition-all"
      >
        {{ t.label }}
      </button>
    </div>

    <form @submit.prevent="save" class="space-y-6">
      <!-- TAB: Branding -->
      <div v-show="tab === 'branding'" class="space-y-6">
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">App Name</label>
          <input
            v-model="form.app_name"
            type="text"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20 outline-none transition text-inherit"
          />
          <p class="text-xs opacity-40 mt-1">
            Shows everywhere: navigation, auth pages, landing page, footer, emails
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium mb-2 opacity-80">Logo</label>
            <div class="flex items-center gap-4">
              <img
                v-if="form.current_logo"
                :src="form.current_logo"
                class="w-12 h-12 rounded-xl object-contain bg-white/10 p-1"
              />
              <button
                v-if="form.current_logo"
                type="button"
                @click="form.current_logo = ''"
                class="text-xs text-red-400 hover:text-red-300"
              >
                Remove
              </button>
              <input
                type="file"
                accept="image/*"
                @change="onLogoChange"
                class="text-sm file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-blue-600 file:text-white file:font-medium file:cursor-pointer"
              />
            </div>
            <p class="text-xs opacity-40 mt-1">200x200px PNG transparent recommended</p>
          </div>
          <div>
            <label class="block text-sm font-medium mb-2 opacity-80">Favicon</label>
            <div class="flex items-center gap-4">
              <img
                v-if="form.current_favicon"
                :src="form.current_favicon"
                class="w-8 h-8 rounded object-contain bg-white/10 p-0.5"
              />
              <button
                v-if="form.current_favicon"
                type="button"
                @click="form.current_favicon = ''"
                class="text-xs text-red-400 hover:text-red-300"
              >
                Remove
              </button>
              <input
                type="file"
                accept="image/*"
                @change="onFaviconChange"
                class="text-sm file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-blue-600 file:text-white file:font-medium file:cursor-pointer"
              />
            </div>
            <p class="text-xs opacity-40 mt-1">32x32 or 64x64px PNG</p>
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">Footer Text</label>
          <input
            v-model="form.footer_text"
            type="text"
            placeholder="&copy; 2026 MyApp. All rights reserved."
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20 outline-none transition text-inherit"
          />
          <p class="text-xs opacity-40 mt-1">
            Landing page footer. Leave empty for auto-generated.
          </p>
        </div>
      </div>

      <!-- TAB: Landing Page -->
      <div v-show="tab === 'landing'" class="space-y-6">
        <div class="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
          <p class="text-xs opacity-70">
            <strong class="text-blue-300">Tip:</strong> Leave fields empty to use the defaults.
          </p>
        </div>
        <!-- Hero Section -->
        <div class="p-4 rounded-xl bg-white/5 border border-white/10 space-y-4">
          <h4 class="text-sm font-bold opacity-80 flex items-center gap-2">
            <svg
              class="w-4 h-4 text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
              />
            </svg>
            Hero Section
          </h4>
          <div>
            <label class="block text-xs font-medium mb-1 opacity-60">Badge Text</label>
            <input
              v-model="form.landing_hero_badge"
              type="text"
              placeholder="Secure by Default"
              class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
            />
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Heading Line 1</label>
              <input
                v-model="form.landing_hero_line1"
                type="text"
                placeholder="Next-Gen"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60"
                >Heading Line 2 (gradient)</label
              >
              <input
                v-model="form.landing_hero_line2"
                type="text"
                placeholder="Authentication"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Heading Line 3</label>
              <input
                v-model="form.landing_hero_line3"
                type="text"
                placeholder="Platform"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
          </div>
          <div>
            <label class="block text-xs font-medium mb-1 opacity-60">Subtitle</label>
            <textarea
              v-model="form.landing_hero_subtitle"
              rows="2"
              placeholder="Enterprise-grade two-factor authentication..."
              class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
            ></textarea>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Primary Button Text</label>
              <input
                v-model="form.landing_cta_primary_text"
                type="text"
                placeholder="Start Free"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Primary Button URL</label>
              <input
                v-model="form.landing_cta_primary_url"
                type="text"
                placeholder="/register"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Secondary Button Text</label>
              <input
                v-model="form.landing_cta_secondary_text"
                type="text"
                placeholder="Learn More"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Secondary Button URL</label>
              <input
                v-model="form.landing_cta_secondary_url"
                type="text"
                placeholder="#features"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
          </div>
        </div>
        <!-- Features Section -->
        <div class="p-4 rounded-xl bg-white/5 border border-white/10 space-y-4">
          <div class="flex items-center justify-between">
            <h4 class="text-sm font-bold opacity-80">Features Section</h4>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" v-model="form.landing_features_visible" class="sr-only peer" />
              <div
                class="w-9 h-5 bg-white/20 rounded-full peer peer-checked:bg-emerald-600 after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"
              ></div>
            </label>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Section Title</label>
              <input
                v-model="form.landing_features_title"
                type="text"
                placeholder="Enterprise Security Features"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">Section Subtitle</label>
              <input
                v-model="form.landing_features_subtitle"
                type="text"
                placeholder="Everything you need..."
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
          </div>
        </div>
        <!-- CTA Section -->
        <div class="p-4 rounded-xl bg-white/5 border border-white/10 space-y-4">
          <div class="flex items-center justify-between">
            <h4 class="text-sm font-bold opacity-80">Bottom CTA Section</h4>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" v-model="form.landing_cta_visible" class="sr-only peer" />
              <div
                class="w-9 h-5 bg-white/20 rounded-full peer peer-checked:bg-emerald-600 after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"
              ></div>
            </label>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">CTA Title</label>
              <input
                v-model="form.landing_cta_title"
                type="text"
                placeholder="Ready to Secure Your App?"
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1 opacity-60">CTA Subtitle</label>
              <input
                v-model="form.landing_cta_subtitle"
                type="text"
                placeholder="Set up in minutes, not days."
                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-inherit outline-none"
              />
            </div>
          </div>
        </div>
        <!-- Visual Effects -->
        <div class="p-4 rounded-xl bg-white/5 border border-white/10">
          <h4 class="text-sm font-bold opacity-80 mb-3">Visual Effects</h4>
          <div class="flex flex-wrap gap-6">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" v-model="form.landing_floating_cards" class="sr-only peer" />
              <div
                class="w-9 h-5 bg-white/20 rounded-full peer peer-checked:bg-emerald-600 relative after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"
              ></div>
              <span class="text-sm">Floating Cards</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" v-model="form.landing_particles" class="sr-only peer" />
              <div
                class="w-9 h-5 bg-white/20 rounded-full peer peer-checked:bg-emerald-600 relative after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"
              ></div>
              <span class="text-sm">Particles Effect</span>
            </label>
          </div>
        </div>
      </div>

      <!-- TAB: Auth BG -->
      <div v-show="tab === 'bg-auth'" class="space-y-4">
        <p class="text-sm opacity-60">
          Background for login, register, forgot password, and other auth pages.
        </p>
        <BgPicker
          v-model:type="form.auth_bg_type"
          v-model:color="form.auth_bg_color"
          v-model:gradient-from="form.auth_bg_gradient_from"
          v-model:gradient-to="form.auth_bg_gradient_to"
          v-model:image="form.auth_bg_image"
        />
      </div>

      <!-- TAB: App BG -->
      <div v-show="tab === 'bg-app'" class="space-y-4">
        <p class="text-sm opacity-60">
          Background for dashboard, settings, and all authenticated pages.
        </p>
        <BgPicker
          v-model:type="form.app_bg_type"
          v-model:color="form.app_bg_color"
          v-model:gradient-from="form.app_bg_gradient_from"
          v-model:gradient-to="form.app_bg_gradient_to"
          v-model:image="form.app_bg_image"
        />
      </div>

      <!-- TAB: Landing BG -->
      <div v-show="tab === 'bg-landing'" class="space-y-4">
        <p class="text-sm opacity-60">
          Background for the public landing page. Overrides the theme gradient when set.
        </p>
        <BgPicker
          v-model:type="form.landing_bg_type"
          v-model:color="form.landing_bg_color"
          v-model:gradient-from="form.landing_bg_gradient_from"
          v-model:gradient-to="form.landing_bg_gradient_to"
          v-model:image="form.landing_bg_image"
        />
      </div>

      <!-- TAB: Emails -->
      <div v-show="tab === 'emails'" class="space-y-4">
        <p class="text-sm opacity-60">
          Customize the text shown on verification and password reset pages.
        </p>
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">Verify Email Message</label>
          <textarea
            v-model="form.verify_email_text"
            rows="3"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm text-inherit outline-none focus:border-blue-400/50"
          ></textarea>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">Forgot Password Message</label>
          <textarea
            v-model="form.forgot_password_text"
            rows="3"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm text-inherit outline-none focus:border-blue-400/50"
          ></textarea>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">Welcome Email (optional)</label>
          <textarea
            v-model="form.welcome_email_text"
            rows="3"
            placeholder="Welcome to our platform..."
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm text-inherit outline-none focus:border-blue-400/50"
          ></textarea>
        </div>
      </div>

      <!-- TAB: Legal -->
      <div v-show="tab === 'legal'" class="space-y-6">
        <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <p class="text-xs opacity-70">
            <strong class="text-amber-300">Important:</strong>
            Users must agree at registration. Pages at
            <code class="bg-white/10 px-1 rounded">/terms-of-service</code> and
            <code class="bg-white/10 px-1 rounded">/privacy-policy</code>. HTML supported.
          </p>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">Terms of Service</label>
          <textarea
            v-model="form.terms_content"
            rows="12"
            placeholder="<h2>Terms of Service</h2><p>...</p>"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm text-inherit outline-none focus:border-blue-400/50 font-mono"
          ></textarea>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 opacity-80">Privacy Policy</label>
          <textarea
            v-model="form.privacy_content"
            rows="12"
            placeholder="<h2>Privacy Policy</h2><p>...</p>"
            class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm text-inherit outline-none focus:border-blue-400/50 font-mono"
          ></textarea>
        </div>
      </div>

      <!-- Save Bar -->
      <div class="flex items-center justify-between pt-4 border-t border-white/10">
        <button
          v-if="isDirty"
          type="button"
          @click="revert"
          class="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition-all flex items-center gap-2"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3"
            />
          </svg>
          Revert
        </button>
        <div v-else></div>
        <button
          type="submit"
          :disabled="saving"
          class="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all duration-200 shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 flex items-center gap-2 disabled:opacity-50"
        >
          <svg v-if="saving" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          Save Branding
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed, defineComponent, h } from 'vue'

const BgPicker = defineComponent({
  props: { type: String, color: String, gradientFrom: String, gradientTo: String, image: String },
  emits: [
    'update:type',
    'update:color',
    'update:gradientFrom',
    'update:gradientTo',
    'update:image',
  ],
  setup(props, { emit }) {
    const types = [
      { value: 'none', label: 'None' },
      { value: 'color', label: 'Solid Color' },
      { value: 'gradient', label: 'Gradient' },
      { value: 'image', label: 'Image Upload' },
    ]
    return () =>
      h('div', { class: 'space-y-4' }, [
        h(
          'div',
          { class: 'flex flex-wrap gap-2' },
          types.map((t) =>
            h(
              'button',
              {
                type: 'button',
                class: `px-4 py-2 rounded-xl text-sm font-medium transition-all ${props.type === t.value ? 'bg-blue-600 text-white' : 'bg-white/10 border border-white/10 hover:bg-white/20'}`,
                onClick: () => emit('update:type', t.value),
              },
              t.label,
            ),
          ),
        ),
        props.type === 'color'
          ? h('div', [
              h(
                'label',
                { class: 'block text-sm font-medium mb-2 opacity-80' },
                'Background Color',
              ),
              h('input', {
                type: 'color',
                value: props.color || '#0f172a',
                class:
                  'w-14 h-14 rounded-xl cursor-pointer border-2 border-white/20 bg-transparent',
                onInput: (e: Event) => emit('update:color', (e.target as HTMLInputElement).value),
              }),
            ])
          : null,
        props.type === 'gradient'
          ? h('div', { class: 'grid grid-cols-2 gap-4' }, [
              h('div', [
                h('label', { class: 'block text-xs font-medium mb-1 opacity-60' }, 'From'),
                h('input', {
                  type: 'color',
                  value: props.gradientFrom || '#0f172a',
                  class:
                    'w-10 h-10 rounded-lg cursor-pointer border border-white/20 bg-transparent',
                  onInput: (e: Event) =>
                    emit('update:gradientFrom', (e.target as HTMLInputElement).value),
                }),
              ]),
              h('div', [
                h('label', { class: 'block text-xs font-medium mb-1 opacity-60' }, 'To'),
                h('input', {
                  type: 'color',
                  value: props.gradientTo || '#1e293b',
                  class:
                    'w-10 h-10 rounded-lg cursor-pointer border border-white/20 bg-transparent',
                  onInput: (e: Event) =>
                    emit('update:gradientTo', (e.target as HTMLInputElement).value),
                }),
              ]),
            ])
          : null,
        props.type === 'image'
          ? h('div', [
              h('label', { class: 'block text-sm font-medium mb-2 opacity-80' }, 'Upload Image'),
              h('input', {
                type: 'file',
                accept: 'image/*',
                class:
                  'text-sm file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-blue-600 file:text-white file:font-medium file:cursor-pointer',
              }),
            ])
          : null,
      ])
  },
})

const tabs = [
  { key: 'branding', label: 'Branding' },
  { key: 'landing', label: 'Landing Page' },
  { key: 'bg-auth', label: 'Auth BG' },
  { key: 'bg-app', label: 'App BG' },
  { key: 'bg-landing', label: 'Landing BG' },
  { key: 'emails', label: 'Emails' },
  { key: 'legal', label: 'Legal' },
]
const tab = ref('branding')

const defaults = {
  app_name: '',
  current_logo: '',
  current_favicon: '',
  footer_text: '',
  landing_hero_badge: '',
  landing_hero_line1: '',
  landing_hero_line2: '',
  landing_hero_line3: '',
  landing_hero_subtitle: '',
  landing_cta_primary_text: '',
  landing_cta_primary_url: '',
  landing_cta_secondary_text: '',
  landing_cta_secondary_url: '',
  landing_features_visible: true,
  landing_features_title: '',
  landing_features_subtitle: '',
  landing_cta_visible: true,
  landing_cta_title: '',
  landing_cta_subtitle: '',
  landing_floating_cards: true,
  landing_particles: true,
  auth_bg_type: 'none',
  auth_bg_color: '#0f172a',
  auth_bg_gradient_from: '#0f172a',
  auth_bg_gradient_to: '#1e293b',
  auth_bg_image: '',
  app_bg_type: 'none',
  app_bg_color: '#0f172a',
  app_bg_gradient_from: '#0f172a',
  app_bg_gradient_to: '#1e293b',
  app_bg_image: '',
  landing_bg_type: 'none',
  landing_bg_color: '#0f172a',
  landing_bg_gradient_from: '#0f172a',
  landing_bg_gradient_to: '#1e293b',
  landing_bg_image: '',
  verify_email_text: '',
  forgot_password_text: '',
  welcome_email_text: '',
  terms_content: '',
  privacy_content: '',
}

const form = reactive({ ...defaults })
const savedForm = reactive({ ...defaults })
const saving = ref(false)
const successMessage = ref('')

const isDirty = computed(() => JSON.stringify(form) !== JSON.stringify(savedForm))

function revert() {
  Object.assign(form, savedForm)
}

function onLogoChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) form.current_logo = URL.createObjectURL(file)
}
function onFaviconChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) form.current_favicon = URL.createObjectURL(file)
}

async function save() {
  saving.value = true
  try {
    /* TODO: API PUT /api/admin/settings/branding */
    Object.assign(savedForm, JSON.parse(JSON.stringify(form)))
    successMessage.value = 'Branding settings saved!'
    setTimeout(() => (successMessage.value = ''), 3000)
  } finally {
    saving.value = false
  }
}
</script>
