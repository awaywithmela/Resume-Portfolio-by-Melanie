import { inject, onMounted, provide, readonly, ref, watch } from 'vue'

const themeKey = Symbol('portfolio-theme')
const storageKey = 'portfolio-theme'

export function provideTheme() {
  const isLightTheme = ref(false)
  const toggleTheme = () => { isLightTheme.value = !isLightTheme.value }
  onMounted(() => {
    let saved = null
    try { saved = localStorage.getItem(storageKey) } catch { /* Storage may be disabled. */ }
    isLightTheme.value = saved === 'light' || (saved !== 'dark' && window.matchMedia('(prefers-color-scheme: light)').matches)
    const apply = (light) => {
      document.documentElement.classList.toggle('theme-light-root', light)
      document.body.classList.toggle('theme-light-root', light)
    }
    apply(isLightTheme.value)
    watch(isLightTheme, (light) => {
      apply(light)
      try { localStorage.setItem(storageKey, light ? 'light' : 'dark') } catch { /* Theme still works without persistence. */ }
    })
  })
  const theme = { isLightTheme: readonly(isLightTheme), toggleTheme }
  provide(themeKey, theme)
  return theme
}

export function useTheme() {
  const theme = inject(themeKey)
  if (!theme) throw new Error('useTheme must be used inside PortfolioLayout')
  return theme
}
