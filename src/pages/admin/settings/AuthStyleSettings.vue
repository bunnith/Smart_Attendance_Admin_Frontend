<template>
  <div class="glass-card p-6 rounded-2xl">
    <h3 class="text-lg font-semibold mb-2 flex items-center gap-2">
      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
        />
      </svg>
      Auth Card Appearance
    </h3>
    <p class="text-sm opacity-60 mb-6">
      Customize the login, register, and password reset glass cards — dimensions, spacing, colors,
      and typography.
    </p>

    <!-- Saved toast -->
    <div
      v-if="saved"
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
      Auth card settings saved!
    </div>

    <!-- Unsaved indicator -->
    <div
      v-if="isDirty"
      class="mb-4 p-3 rounded-xl bg-amber-500/15 border border-amber-500/25 text-amber-300 text-sm flex items-center gap-2"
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
          d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
        />
      </svg>
      You have unsaved changes.
    </div>

    <!-- Live Preview -->
    <div class="mb-8 p-4 rounded-xl border border-white/10 bg-white/5">
      <h4 class="text-sm font-semibold uppercase tracking-wider opacity-70 mb-4">Live Preview</h4>
      <div class="flex justify-center">
        <div
          class="border border-white/10 bg-white/[0.06] backdrop-blur-sm transition-all duration-300 overflow-hidden"
          :style="`max-width: ${form.maxWidth}px; width: 100%; padding: ${form.paddingY}px ${form.paddingX}px; border-radius: ${form.borderRadius}px; font-size: ${form.fontSize}px; color: ${form.fontColor || 'inherit'};`"
        >
          <!-- Logo placeholder -->
          <div class="flex justify-center mb-4">
            <div
              class="rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-white/10 flex items-center justify-center"
              :style="`width: ${form.logoSize}px; height: ${form.logoSize}px;`"
            >
              <svg
                :style="`width: ${form.logoSize * 0.6}px; height: ${form.logoSize * 0.6}px;`"
                class="opacity-50"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"
                />
              </svg>
            </div>
          </div>
          <!-- Preview fields -->
          <div class="space-y-3">
            <div>
              <label
                class="block text-sm font-medium mb-1 transition-colors"
                :style="`color: ${form.labelColor || 'inherit'};`"
                >Email</label
              >
              <div class="w-full h-9 rounded-lg bg-white/10 border border-white/15"></div>
            </div>
            <div>
              <label
                class="block text-sm font-medium mb-1 transition-colors"
                :style="`color: ${form.labelColor || 'inherit'};`"
                >Password</label
              >
              <div class="w-full h-9 rounded-lg bg-white/10 border border-white/15"></div>
            </div>
            <div class="flex items-center justify-between pt-2">
              <span
                class="text-sm underline transition-colors"
                :style="`color: ${form.linkColor || '#818cf8'};`"
                >Forgot?</span
              >
              <div
                class="px-4 py-2 rounded-lg font-medium text-sm transition-colors"
                :style="`background: ${form.btnBgColor || 'rgb(99, 102, 241)'}; color: ${form.btnTextColor || '#fff'};`"
              >
                Log in
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Settings Groups -->
    <div class="space-y-8">
      <!-- Dimensions -->
      <div>
        <h4
          class="text-sm font-semibold uppercase tracking-wider opacity-70 mb-4 flex items-center gap-2"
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
              d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
            />
          </svg>
          Dimensions
        </h4>
        <div class="space-y-5">
          <SliderControl
            label="Card Max Width"
            v-model="form.maxWidth"
            :min="320"
            :max="800"
            :step="8"
            unit="px"
          />
          <SliderControl
            label="Horizontal Padding"
            v-model="form.paddingX"
            :min="12"
            :max="64"
            :step="2"
            unit="px"
          />
          <SliderControl
            label="Vertical Padding"
            v-model="form.paddingY"
            :min="12"
            :max="64"
            :step="2"
            unit="px"
          />
          <SliderControl
            label="Border Radius"
            v-model="form.borderRadius"
            :min="0"
            :max="32"
            :step="1"
            unit="px"
          />
          <SliderControl
            label="Logo Size"
            v-model="form.logoSize"
            :min="24"
            :max="96"
            :step="2"
            unit="px"
          />
        </div>
      </div>

      <!-- Typography -->
      <div>
        <h4
          class="text-sm font-semibold uppercase tracking-wider opacity-70 mb-4 flex items-center gap-2"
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
              d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 0 1 1.037-.443 48.2 48.2 0 0 0 5.024-.41c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"
            />
          </svg>
          Typography
        </h4>
        <div class="space-y-5">
          <SliderControl
            label="Font Size"
            v-model="form.fontSize"
            :min="11"
            :max="20"
            :step="1"
            unit="px"
          />
        </div>
      </div>

      <!-- Colors -->
      <div>
        <h4
          class="text-sm font-semibold uppercase tracking-wider opacity-70 mb-4 flex items-center gap-2"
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
              d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z"
            />
          </svg>
          Colors
        </h4>
        <p class="text-xs opacity-40 mb-4">Leave blank to use theme defaults.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ColorField label="Body Text Color" v-model="form.fontColor" placeholder="#c7d2fe" />
          <ColorField label="Label Color" v-model="form.labelColor" placeholder="#a5b4fc" />
          <ColorField
            label="Heading / App Name"
            v-model="form.headingColor"
            placeholder="#818cf8"
          />
          <ColorField label="Link Color" v-model="form.linkColor" placeholder="#818cf8" />
          <ColorField label="Button Background" v-model="form.btnBgColor" placeholder="#6366f1" />
          <ColorField label="Button Text Color" v-model="form.btnTextColor" placeholder="#ffffff" />
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="flex items-center justify-between mt-8">
      <div class="flex items-center gap-3">
        <button
          v-if="isDirty"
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
          Revert Changes
        </button>
        <button
          @click="resetDefaults"
          class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-sm"
        >
          Reset to Defaults
        </button>
      </div>
      <button
        @click="save"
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
        <svg
          v-else
          class="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
        </svg>
        Save Settings
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'

/* ---------- inline sub-components ---------- */
import { defineComponent, h } from 'vue'

const SliderControl = defineComponent({
  props: {
    label: String,
    modelValue: Number,
    min: Number,
    max: Number,
    step: Number,
    unit: { type: String, default: '' },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return () =>
      h('div', [
        h('label', { class: 'flex items-center justify-between mb-2' }, [
          h('span', { class: 'text-sm font-medium' }, props.label),
          h(
            'span',
            { class: 'text-xs opacity-50 tabular-nums' },
            `${props.modelValue}${props.unit}`,
          ),
        ]),
        h('input', {
          type: 'range',
          value: props.modelValue,
          min: props.min,
          max: props.max,
          step: props.step,
          class:
            'w-full h-2 rounded-full appearance-none cursor-pointer bg-white/10 accent-blue-500',
          onInput: (e: Event) =>
            emit('update:modelValue', Number((e.target as HTMLInputElement).value)),
        }),
        h('div', { class: 'flex justify-between text-[10px] opacity-30 mt-1' }, [
          h('span', `${props.min}${props.unit}`),
          h('span', `${props.max}${props.unit}`),
        ]),
      ])
  },
})

const ColorField = defineComponent({
  props: { label: String, modelValue: String, placeholder: String },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return () =>
      h('div', [
        h('label', { class: 'block text-sm font-medium mb-2' }, props.label),
        h('div', { class: 'flex items-center gap-2' }, [
          h('input', {
            type: 'color',
            value: props.modelValue || '#000000',
            class:
              'w-9 h-9 rounded-lg cursor-pointer border border-white/15 bg-transparent appearance-none p-0.5',
            onInput: (e: Event) => emit('update:modelValue', (e.target as HTMLInputElement).value),
          }),
          h('input', {
            type: 'text',
            value: props.modelValue,
            placeholder: props.placeholder,
            class:
              'flex-1 bg-white/10 border border-white/15 rounded-lg px-3 py-2 text-sm font-mono placeholder:opacity-30',
            onInput: (e: Event) => emit('update:modelValue', (e.target as HTMLInputElement).value),
          }),
          h(
            'button',
            {
              class: 'p-2 rounded-lg hover:bg-white/10 opacity-40 hover:opacity-80 transition',
              title: 'Clear',
              onClick: () => emit('update:modelValue', ''),
            },
            [
              h('svg', {
                class: 'w-4 h-4',
                fill: 'none',
                viewBox: '0 0 24 24',
                'stroke-width': '2',
                stroke: 'currentColor',
                innerHTML:
                  '<path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />',
              }),
            ],
          ),
        ]),
      ])
  },
})

/* ---------- state ---------- */
const defaults = {
  maxWidth: 448,
  paddingX: 32,
  paddingY: 24,
  borderRadius: 16,
  fontSize: 14,
  fontColor: '',
  labelColor: '',
  headingColor: '',
  linkColor: '',
  btnBgColor: '',
  btnTextColor: '',
  logoSize: 48,
}

const form = reactive({ ...defaults })
const savedForm = reactive({ ...defaults })
const saving = ref(false)
const saved = ref(false)

const isDirty = computed(() =>
  Object.keys(defaults).some((k) => (form as any)[k] !== (savedForm as any)[k]),
)

function revert() {
  Object.assign(form, savedForm)
  saved.value = false
}

async function resetDefaults() {
  Object.assign(form, defaults)
  await save()
}

async function save() {
  saving.value = true
  try {
    /* TODO: API PUT /api/admin/settings/auth-style */
    Object.assign(savedForm, form)
    saved.value = true
    setTimeout(() => (saved.value = false), 3000)
  } finally {
    saving.value = false
  }
}
</script>
