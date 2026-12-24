import type { Localized } from '~/types/content'
import { church } from '~/data'

interface SeoOptions {
  title: Localized | string
  description: Localized | string
  path?: string
  raw?: boolean
  image?: string
}

export function usePageSeo(options: SeoOptions) {
  const { locale, t } = useLocale()
  const config = useRuntimeConfig()
  const route = useRoute()

  const siteUrl = String(config.public.siteUrl || 'https://shashomariam.example').replace(/\/+$/, '')
  const pagePath = options.path ?? route.path.split('?')[0] ?? '/'
  const pageUrl = pagePath === '/' ? `${siteUrl}/` : `${siteUrl}${pagePath}`
  const imagePath = options.image ? mediaUrl(options.image) : '/images/og-image.jpg'
  const imageUrl = imagePath.startsWith('http') ? imagePath : `${siteUrl}${imagePath}`

  const fullTitle = computed(() => {
    const base = typeof options.title === 'string' ? options.title : t(options.title)
    if (options.raw) return base
    const suffix = locale.value === 'am' ? ` | ${t(church.name)}` : ` · ${church.englishName}`
    return `${base}${suffix}`
  })

  const description = computed(() => (
    typeof options.description === 'string' ? options.description : t(options.description)
  ))

  const structuredData = computed(() => ({
    '@context': 'https://schema.org',
    '@type': 'Church',
    name: t(church.fullName),
    alternateName: church.amharicName,
    url: siteUrl,
    image: imageUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: t(church.address),
      addressCountry: 'ET',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: church.coordinates.lat,
      longitude: church.coordinates.lng,
    },
  }))

  useHead(() => ({
    title: fullTitle.value,
    htmlAttrs: { lang: locale.value },
    link: [{ rel: 'canonical', href: pageUrl }],
    meta: [
      { name: 'description', content: description.value },
      { property: 'og:title', content: fullTitle.value },
      { property: 'og:description', content: description.value },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: pageUrl },
      { property: 'og:image', content: imageUrl },
      { property: 'og:image:alt', content: t(church.fullName) },
      { property: 'og:site_name', content: t(church.name) },
      { property: 'og:locale', content: locale.value === 'am' ? 'am_ET' : 'en_US' },
      { property: 'og:locale:alternate', content: locale.value === 'am' ? 'en_US' : 'am_ET' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: fullTitle.value },
      { name: 'twitter:description', content: description.value },
      { name: 'twitter:image', content: imageUrl },
    ],
    script: [
      {
        key: 'ld-json-church',
        type: 'application/ld+json',
        innerHTML: JSON.stringify(structuredData.value),
      },
    ],
  }))
}
