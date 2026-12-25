import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: false },

  modules: ['@nuxt/eslint', '@nuxtjs/sitemap', '@nuxtjs/leaflet'],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      title: 'Shasho Mariam Church',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#701C2C' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      script: [
        {
          // Apply the saved theme before first paint to avoid a light-to-dark flash.
          innerHTML: "try{if(localStorage.getItem('shasho-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}",
          tagPosition: 'head',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preload', href: '/fonts/cormorant-garamond-latin.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/fonts/inter-latin.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
      ],
    },
  },

  router: {
    options: {
      scrollBehaviorType: 'smooth',
    },
  },

  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://shashomariam.example',
    },
  },

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://shashomariam.example',
    name: 'Shasho Mariam Church',
    description: 'The official informational website of Shasho Mariam Ethiopian Orthodox Tewahedo Church.',
    defaultLocale: 'en',
  },

  sitemap: {
    exclude: ['/credits'],
  },

  routeRules: {
    '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/fonts/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/images/**': { headers: { 'cache-control': 'public, max-age=2592000, stale-while-revalidate=86400' } },
  },

  nitro: {
    compressPublicAssets: true,
    prerender: {
      crawlLinks: true,
      routes: ['/robots.txt', '/sitemap.xml'],
    },
  },
})
