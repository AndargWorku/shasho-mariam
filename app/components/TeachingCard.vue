<script setup lang="ts">
import type { TeachingArticle } from '~/types/content'
import { ui } from '~/data/ui'

defineProps<{
  article: TeachingArticle
}>()

const { locale, t } = useLocale()
</script>

<template>
  <NuxtLink
    :to="`/teachings/${article.slug}`"
    class="surface-card group flex h-full flex-col p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lift sm:p-8"
  >
    <div class="flex flex-wrap items-center justify-between gap-2">
      <span
        class="font-semibold text-burgundy"
        :class="locale === 'am'
          ? 'text-[0.82rem] tracking-normal normal-case'
          : 'text-[0.66rem] uppercase tracking-[0.18em]'"
      >
        {{ t(article.category) }}
      </span>
      <span class="flex items-center gap-1.5 text-xs text-cocoa-muted">
        <AppIcon name="clock" :size="13" />
        {{ article.readingTime }} {{ t(ui.minRead) }}
      </span>
    </div>

    <h3 class="mt-4 font-display text-[1.75rem] leading-[1.15] font-semibold text-cocoa transition-colors group-hover:text-burgundy">
      {{ t(article.title) }}
    </h3>

    <p class="mt-3 flex-1 text-sm leading-relaxed text-cocoa-soft">
      {{ t(article.excerpt) }}
    </p>

    <div class="mt-6 flex items-center justify-between border-t border-gold/25 pt-5">
      <span class="link-arrow">
        {{ t(ui.readArticle) }}
        <AppIcon name="arrow-right" :size="15" class="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
      <span class="flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-gold-dark" aria-hidden="true">
        <AppIcon name="book-open" :size="15" />
      </span>
    </div>
  </NuxtLink>
</template>
