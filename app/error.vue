<script setup lang="ts">
import type { NuxtError } from '#app'
import { church } from '~/data/church'
import { ui } from '~/data/ui'

const props = defineProps<{
  error: NuxtError
}>()

const { locale, t } = useLocale()
const isNotFound = computed(() => props.error?.statusCode === 404)

useHead(() => ({
  title: isNotFound.value
    ? `${t(ui.notFound.eyebrow)} · ${church.englishName}`
    : `${t(ui.notFound.otherTitle)} · ${church.englishName}`,
  htmlAttrs: { lang: locale.value },
  meta: [{ name: 'robots', content: 'noindex' }],
}))

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="dark-surface relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-tibeb px-6 py-16 text-center text-ivory">
    <BrandMark :size="68" tone="light" />
    <p class="eyebrow mt-8 justify-center text-gold-light">
      {{ t(isNotFound ? ui.notFound.eyebrow : ui.notFound.otherTitle) }}
    </p>
    <p class="mt-7 font-display text-7xl leading-none font-medium text-gold-light sm:text-8xl">
      {{ error?.statusCode ?? 500 }}
    </p>
    <h1 class="mt-4 font-display text-4xl leading-tight font-medium text-ivory sm:text-5xl">
      {{ t(isNotFound ? ui.notFound.title : ui.notFound.otherTitle) }}
    </h1>
    <p class="mt-5 max-w-lg text-base leading-relaxed text-ivory/70">
      {{ t(isNotFound ? ui.notFound.text : ui.notFound.otherText) }}
    </p>
    <button type="button" class="btn btn-gold mt-8" @click="goHome">
      {{ t(ui.notFound.home) }}
      <AppIcon name="arrow-right" :size="16" />
    </button>
  </div>
</template>
