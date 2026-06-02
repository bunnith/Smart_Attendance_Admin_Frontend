import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUIStore = defineStore('ui', () => {
  // Theme: 'dark' | 'light'
  const theme = ref<'dark' | 'light'>(
    (localStorage.getItem('theme') as 'dark' | 'light') ?? 'dark'
  )

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    localStorage.setItem('theme', theme.value)
    applyTheme()
  }

  function setTheme(value: 'dark' | 'light') {
    theme.value = value
    localStorage.setItem('theme', value)
    applyTheme()
  }

  function applyTheme() {
    if (theme.value === 'light') {
      document.documentElement.classList.add('light')
      document.documentElement.classList.remove('dark')
    } else {
      document.documentElement.classList.add('dark')
      document.documentElement.classList.remove('light')
    }
  }

  // Apply theme on store init
  applyTheme()

  return {
    theme,
    toggleTheme,
    setTheme,
  }
})
