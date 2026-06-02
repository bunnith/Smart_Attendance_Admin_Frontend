import { createApp } from 'vue'
import { createPinia } from 'pinia'
import VueApexCharts from 'vue3-apexcharts'
import Toast, { type PluginOptions, POSITION } from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import App from './App.vue'
import router from './router'
import './assets/styles/main.css'
import './assets/styles/variables.css'
import './assets/styles/glass.css'
import axios from '@/api/axios'
import { applyThemeRuntime, loadThemeRuntimeFromStorage } from '@/services/themeRuntime'

const app = createApp(App)

const storedTheme = loadThemeRuntimeFromStorage()
if (storedTheme) {
  applyThemeRuntime(storedTheme)
}

// Configure toast notifications
const toastOptions: PluginOptions = {
  position: POSITION.TOP_RIGHT,
  timeout: 5000,
  closeOnClick: true,
  pauseOnFocusLoss: true,
  pauseOnHover: true,
  draggable: true,
  showCloseButtonOnHover: false,
  hideProgressBar: false,
  closeButton: 'button',
  icon: true,
  rtl: false,
  transition: 'Vue-Toastification__bounce',
  maxToasts: 5,
  newestOnTop: true,
}

// Make axios available globally
app.config.globalProperties.$axios = axios

app.use(VueApexCharts)
app.use(Toast, toastOptions)

app.use(createPinia())
app.use(router)
app.mount('#app')
