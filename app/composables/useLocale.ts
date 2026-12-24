import type { Locale, Localized } from '~/types/content'

export function useLocale() {
  const locale = useState<Locale>('shasho-locale', () => 'en')

  function t<T>(value: Localized<T>): T {
    return value[locale.value]
  }

  function setLocale(next: Locale) {
    locale.value = next
  }

  function toggleLocale() {
    locale.value = locale.value === 'en' ? 'am' : 'en'
  }

  return { locale, t, setLocale, toggleLocale }
}
