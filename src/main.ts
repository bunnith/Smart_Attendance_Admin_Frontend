import { createApp } from 'vue'
import { createPinia } from 'pinia'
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

// Make axios available globally
app.config.globalProperties.$axios = axios

app.use(createPinia())
app.use(router)
app.mount('#app')
