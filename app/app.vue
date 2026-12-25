<script setup lang="ts">
import { ui } from '~/data/ui'

const { t } = useLocale()
</script>

<template>
  <div class="flex min-h-screen flex-col bg-ivory">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-sm focus:bg-burgundy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
    >
      {{ t(ui.skipToContent) }}
    </a>
    <SiteHeader />
    <main id="main-content" tabindex="-1" class="flex-1 scroll-mt-24 outline-none">
      <NuxtPage />
    </main>
    <SiteFooter />
    <BackToTop />
  </div>
</template>
