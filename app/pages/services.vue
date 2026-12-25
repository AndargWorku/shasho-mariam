<script setup lang="ts">
import { services } from '~/data/services'
import { ui } from '~/data/ui'

const { t } = useLocale()

usePageSeo({
  title: services.seo.title,
  description: services.seo.description,
  path: '/services',
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="services.hero.eyebrow"
      :title="services.hero.title"
      :lead="services.hero.lead"
      :image="services.hero.image"
      :image-alt="services.hero.imageAlt"
      :image-credit="services.hero.imageCredit"
    />

    <section class="bg-ivory py-20 lg:py-28">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="reveal">
          <SectionHeading
            :eyebrow="services.intro.eyebrow"
            :title="services.intro.title"
            align="center"
          />
          <div class="mx-auto mt-6 max-w-3xl space-y-4 text-center text-[1.02rem] leading-relaxed text-cocoa-soft">
            <p v-for="(paragraph, index) in t(services.intro.paragraphs)" :key="index">
              {{ paragraph }}
            </p>
          </div>
          <div class="mx-auto mt-8 max-w-3xl">
            <InfoNote :text="services.scheduleNote" icon="clock" />
          </div>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="(service, index) in services.items"
            :id="service.id"
            :key="service.id"
            class="reveal h-full scroll-mt-28"
            :style="{ '--reveal-delay': `${(index % 3) * 80}ms` }"
          >
            <ServiceCard :service="service" :index="index" />
          </div>
        </div>
      </div>
    </section>

    <section class="border-y border-gold/20 bg-tibeb-light py-20 lg:py-28">
      <div class="mx-auto grid max-w-6xl items-start gap-12 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <figure class="reveal relative mx-auto w-full max-w-md lg:sticky lg:top-28 lg:mx-0">
          <div class="absolute -bottom-4 -left-4 hidden h-40 w-40 border-b-2 border-l-2 border-gold/60 sm:block" aria-hidden="true" />
          <div class="relative overflow-hidden rounded-sm shadow-soft">
            <img
              :src="smallMediaUrl(services.expect.image)"
              :srcset="mediaSrcSet(services.expect.image)"
              sizes="(min-width: 448px) 448px, 100vw"
              :alt="t(services.expect.imageAlt)"
              class="aspect-[4/5] w-full object-cover"
              loading="lazy"
              decoding="async"
            >
          </div>
          <figcaption class="relative mt-3 text-right text-[10px] leading-snug text-cocoa-muted">
            {{ t(services.expect.imageCredit) }}
          </figcaption>
        </figure>

        <div class="reveal">
          <SectionHeading
            :eyebrow="services.expect.eyebrow"
            :title="services.expect.title"
            :lead="services.expect.lead"
          />

          <ol class="mt-9 grid gap-4 sm:grid-cols-2">
            <li
              v-for="(tip, index) in services.expect.tips"
              :key="index"
              class="h-full rounded-sm border border-gold/25 bg-ivory/85 p-5"
            >
              <div class="flex items-center gap-3">
                <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-burgundy font-display text-base font-semibold text-gold-light">
                  {{ index + 1 }}
                </span>
                <h3 class="font-display text-xl leading-tight font-semibold text-cocoa">
                  {{ t(tip.title) }}
                </h3>
              </div>
              <p class="mt-2.5 text-sm leading-relaxed text-cocoa-soft">
                {{ t(tip.text) }}
              </p>
            </li>
          </ol>

          <div class="mt-7">
            <InfoNote :text="services.expect.note" icon="info" />
          </div>
        </div>
      </div>
    </section>

    <section class="bg-ivory py-16 lg:py-20">
      <div class="mx-auto max-w-5xl px-6 sm:px-8">
        <div class="reveal surface-card flex flex-col gap-5 p-7 sm:flex-row sm:items-start sm:gap-7 sm:p-9">
          <span class="flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold-pale/55 text-burgundy">
            <AppIcon name="cross" :size="25" />
          </span>
          <div>
            <h2 class="font-display text-[1.85rem] leading-tight font-semibold text-cocoa sm:text-[2.15rem]">
              {{ t(services.sacraments.title) }}
            </h2>
            <p class="mt-3 text-[0.98rem] leading-relaxed text-cocoa-soft">
              {{ t(services.sacraments.text) }}
            </p>
            <div class="mt-5">
              <NuxtLink to="/contact" class="link-arrow">
                {{ t(ui.contactUs) }}
                <AppIcon name="arrow-right" :size="15" />
              </NuxtLink>
            </div>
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
