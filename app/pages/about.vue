<script setup lang="ts">
import { about } from '~/data/about'
import { ui } from '~/data/ui'

const { locale, t } = useLocale()

usePageSeo({
  title: about.seo.title,
  description: about.seo.description,
  path: '/about',
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="about.hero.eyebrow"
      :title="about.hero.title"
      :lead="about.hero.lead"
      :image="about.hero.image"
      :image-alt="about.hero.imageAlt"
      :image-credit="about.hero.imageCredit"
    />

    <section class="bg-ivory py-20 lg:py-28">
      <div class="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div class="reveal">
          <SectionHeading :eyebrow="about.intro.eyebrow" :title="about.intro.title" />
          <div class="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-cocoa-soft">
            <p v-for="(paragraph, index) in t(about.intro.paragraphs)" :key="index">
              {{ paragraph }}
            </p>
          </div>
          <div class="mt-8">
            <NuxtLink to="/services" class="link-arrow">
              {{ t(ui.learnMore) }}
              <AppIcon name="arrow-right" :size="15" />
            </NuxtLink>
          </div>
        </div>

        <figure class="reveal relative mx-auto w-full max-w-md lg:mx-0">
          <div class="absolute -right-4 -bottom-4 hidden h-40 w-40 border-r-2 border-b-2 border-gold/60 sm:block" aria-hidden="true" />
          <div class="relative overflow-hidden rounded-sm shadow-soft">
            <img
              :src="smallMediaUrl(about.intro.image)"
              :srcset="mediaSrcSet(about.intro.image)"
              sizes="(min-width: 448px) 448px, 100vw"
              :alt="t(about.intro.imageAlt)"
              class="aspect-[4/5] w-full object-cover"
              loading="lazy"
              decoding="async"
            >
          </div>
          <figcaption class="relative mt-3 text-right text-[10px] leading-snug text-cocoa-muted">
            {{ t(about.intro.imageCredit) }}
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="border-y border-gold/20 bg-tibeb-light py-20 lg:py-28">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="reveal">
          <SectionHeading :eyebrow="about.history.eyebrow" :title="about.history.title" />
          <div class="mt-6 max-w-4xl space-y-4 text-[1.02rem] leading-relaxed text-cocoa-soft">
            <p v-for="(paragraph, index) in t(about.history.paragraphs)" :key="index">
              {{ paragraph }}
            </p>
          </div>
        </div>

        <div class="reveal mt-14">
          <p
            class="font-semibold text-burgundy"
            :class="locale === 'am'
              ? 'text-[0.9rem] tracking-normal normal-case'
              : 'text-[0.68rem] uppercase tracking-[0.18em]'"
          >
            {{ t(about.history.heritageLabel) }}
          </p>
          <h3 class="mt-2 max-w-3xl font-display text-[2rem] leading-tight font-semibold text-cocoa sm:text-[2.4rem]">
            {{ t(about.history.heritageTitle) }}
          </h3>
          <p class="mt-3 max-w-2xl text-sm leading-relaxed text-cocoa-soft">
            {{ t(about.history.heritageNote) }}
          </p>

          <ol class="mt-9 grid gap-5 md:grid-cols-2">
            <li
              v-for="(item, index) in about.history.timeline"
              :key="index"
              class="surface-card relative h-full border-l-2 border-l-gold/70 p-7"
            >
              <p class="font-display text-2xl leading-none font-semibold text-gold-dark">
                {{ t(item.period) }}
              </p>
              <h4 class="mt-2.5 font-display text-xl leading-snug font-semibold text-cocoa">
                {{ t(item.title) }}
              </h4>
              <p class="mt-2.5 text-sm leading-relaxed text-cocoa-soft">
                {{ t(item.text) }}
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <section class="bg-ivory py-20 lg:py-28">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="reveal">
          <SectionHeading
            :eyebrow="about.mission.eyebrow"
            :title="about.mission.title"
            :lead="about.mission.lead"
            align="center"
          />
        </div>

        <div class="mt-11 grid gap-6 md:grid-cols-2">
          <article
            v-for="item in about.mission.items"
            :key="item.icon"
            class="reveal surface-card flex h-full gap-5 p-7 sm:p-8"
          >
            <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold-pale/50 text-burgundy">
              <AppIcon :name="item.icon" :size="22" />
            </span>
            <div>
              <h3 class="font-display text-[1.65rem] leading-tight font-semibold text-cocoa">
                {{ t(item.title) }}
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-cocoa-soft">
                {{ t(item.text) }}
              </p>
            </div>
          </article>
        </div>

        <div class="reveal mt-14">
          <h3 class="text-center font-display text-[1.9rem] leading-tight font-semibold text-cocoa">
            {{ t(about.mission.valuesTitle) }}
          </h3>
          <OrnamentDivider class="mt-4" />
          <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <article
              v-for="(value, index) in about.mission.values"
              :key="index"
              class="h-full rounded-sm border border-gold/25 bg-ivory-soft p-5"
            >
              <div class="flex items-center gap-2.5">
                <span class="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                <h4 class="font-display text-xl leading-tight font-semibold text-burgundy">
                  {{ t(value.title) }}
                </h4>
              </div>
              <p class="mt-2 text-sm leading-relaxed text-cocoa-soft">
                {{ t(value.text) }}
              </p>
            </article>
          </div>
        </div>

      </div>
    </section>

    <section class="border-t border-gold/20 bg-ivory-soft py-20 lg:py-28">
      <div class="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <figure class="reveal relative order-1 mx-auto w-full max-w-md lg:order-none lg:mx-0">
          <div class="absolute -top-4 -left-4 hidden h-36 w-36 border-t-2 border-l-2 border-gold/60 sm:block" aria-hidden="true" />
          <div class="relative overflow-hidden rounded-sm border border-gold/30 bg-ivory p-2 shadow-soft">
            <img
              :src="smallMediaUrl(about.mary.image)"
              :srcset="mediaSrcSet(about.mary.image)"
              sizes="(min-width: 448px) 448px, 100vw"
              :alt="t(about.mary.imageAlt)"
              class="aspect-[4/5] w-full object-cover"
              loading="lazy"
              decoding="async"
            >
          </div>
          <figcaption class="relative mt-3 text-right text-[10px] leading-snug text-cocoa-muted">
            {{ t(about.mary.imageCredit) }}
          </figcaption>
        </figure>

        <div class="reveal order-2 lg:order-none">
          <SectionHeading :eyebrow="about.mary.eyebrow" :title="about.mary.title" />
          <div class="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-cocoa-soft">
            <p v-for="(paragraph, index) in t(about.mary.paragraphs)" :key="index">
              {{ paragraph }}
            </p>
          </div>
          <div class="mt-8">
            <NuxtLink to="/teachings/mary-mother-of-god" class="link-arrow">
              {{ t(ui.readMore) }}
              <AppIcon name="arrow-right" :size="15" />
            </NuxtLink>
          </div>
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
