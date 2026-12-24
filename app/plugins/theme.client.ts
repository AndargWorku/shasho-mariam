export default defineNuxtPlugin(() => {
  const { setDarkMode } = useTheme()

  window.addEventListener('DOMContentLoaded', () => {
    setDarkMode(window.localStorage.getItem('shasho-theme') === 'dark')
  }, { once: true })

  if (document.readyState !== 'loading') {
    setDarkMode(window.localStorage.getItem('shasho-theme') === 'dark')
  }
})
