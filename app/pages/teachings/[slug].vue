<script setup lang="ts">
import { findTeaching, teachings } from '~/data/teachings'
import { ui } from '~/data/ui'

const route = useRoute()
const { locale, t } = useLocale()

const article = findTeaching(String(route.params.slug))
if (!article) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Teaching not found',
    fatal: true,
  })
}

usePageSeo({
  title: article.title,
  description: article.excerpt,
  path: `/teachings/${article.slug}`,
})

const relatedArticles = teachings.articles
  .filter(item => item.slug !== article.slug)
  .slice(0, 3)
</script>

<template>
  <div>
    <section class="dark-surface relative overflow-hidden bg-tibeb text-ivory">
      <div class="mx-auto max-w-4xl px-6 pt-12 pb-16 sm:px-8 lg:pt-16 lg:pb-20">
        <NuxtLink to="/teachings" class="link-arrow link-arrow-light">
          <AppIcon name="arrow-left" :size="15" />
          {{ t(ui.backToTeachings) }}
        </NuxtLink>

        <div
          class="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-semibold text-gold-light"
          :class="locale === 'am'
            ? 'text-[0.88rem] tracking-normal normal-case'
            : 'text-[0.68rem] uppercase tracking-[0.18em]'"
        >
          <span>{{ t(article.category) }}</span>
          <span class="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
          <span class="inline-flex items-center gap-1.5 text-ivory/65">
            <AppIcon name="clock" :size="13" />
            {{ article.readingTime }} {{ t(ui.minRead) }}
          </span>
        </div>

        <h1 class="mt-4 text-[2.6rem] leading-[1.04] font-medium text-ivory sm:text-5xl lg:text-6xl">
          {{ t(article.title) }}
        </h1>
        <p class="mt-6 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg">
          {{ t(article.excerpt) }}
        </p>
      </div>
    </section>

    <section class="bg-ivory py-16 lg:py-24">
      <div class="mx-auto max-w-3xl px-6 sm:px-8">
        <div class="prose-church">
          <template v-for="(section, index) in article.sections" :key="index">
            <h2 :class="index === 0 ? '!mt-0' : ''">
              {{ t(section.heading) }}
            </h2>
            <p v-for="(paragraph, pIndex) in t(section.body)" :key="pIndex">
              {{ paragraph }}
            </p>
            <blockquote v-if="index === 0">
              “{{ t(article.pullQuote) }}”
            </blockquote>
          </template>
        </div>

        <div class="mt-12 flex flex-col gap-4 border-t border-gold/25 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <NuxtLink to="/teachings" class="link-arrow">
            <AppIcon name="arrow-left" :size="15" />
            {{ t(ui.backToTeachings) }}
          </NuxtLink>
          <p class="max-w-md text-xs leading-relaxed text-cocoa-muted">
            {{ t(teachings.disclaimer.text) }}
          </p>
        </div>
      </div>
    </section>

    <section class="border-t border-gold/20 bg-ivory-soft py-16 lg:py-20">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading :title="ui.relatedTeachings" as="h2" />
        <div class="mt-8 grid gap-6 md:grid-cols-3">
          <TeachingCard
            v-for="item in relatedArticles"
            :key="item.slug"
            :article="item"
          />
        </div>
      </div>
    </section>

    <CtaBand
      :eyebrow="ui.cta.eyebrow"
      :title="ui.cta.title"
      :text="ui.cta.text"
      :primary-label="ui.planVisit"
      primary-to="/visit"
      :secondary-label="ui.contactUs"
      secondary-to="/contact"
    />
  </div>
</template>
