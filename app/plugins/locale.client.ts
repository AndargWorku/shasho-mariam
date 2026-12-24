export default defineNuxtPlugin((nuxtApp) => {
  const { locale, setLocale } = useLocale()

  nuxtApp.hook('app:mounted', () => {
    const stored = window.localStorage.getItem('shasho-locale')
    if (stored === 'en' || stored === 'am') {
      setLocale(stored)
    }
    document.documentElement.lang = locale.value

    watch(locale, (value) => {
      window.localStorage.setItem('shasho-locale', value)
      document.documentElement.lang = value
    })
  })
})
