<script setup lang="ts">
import { teachings } from '~/data/teachings'
import { ui } from '~/data/ui'

usePageSeo({
  title: teachings.seo.title,
  description: teachings.seo.description,
  path: '/teachings',
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="teachings.hero.eyebrow"
      :title="teachings.hero.title"
      :lead="teachings.hero.lead"
      :image="teachings.hero.image"
      :image-alt="teachings.hero.imageAlt"
      :image-credit="teachings.hero.imageCredit"
    />

    <section class="bg-ivory py-20 lg:py-28">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="mx-auto max-w-4xl reveal">
          <InfoNote
            :title="teachings.disclaimer.eyebrow"
            :text="teachings.disclaimer.text"
            icon="info"
          />
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-2">
          <div
            v-for="(article, index) in teachings.articles"
            :key="article.slug"
            class="reveal h-full"
            :style="{ '--reveal-delay': `${(index % 2) * 80}ms` }"
          >
            <TeachingCard :article="article" />
          </div>
        </div>

        <div class="mx-auto mt-8 max-w-4xl">
          <InfoNote :text="teachings.articlesNote" icon="book-open" tone="forest" />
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
