export function useTheme() {
  const isDark = useState('site-theme-dark', () => false)

  function setDarkMode(enabled: boolean) {
    isDark.value = enabled
    if (import.meta.client) {
      document.documentElement.dataset.theme = enabled ? 'dark' : 'light'
      window.localStorage.setItem('shasho-theme', enabled ? 'dark' : 'light')
    }
  }

  function toggleTheme() {
    setDarkMode(!isDark.value)
  }

  return { isDark, setDarkMode, toggleTheme }
}
