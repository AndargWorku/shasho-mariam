<script setup lang="ts">
import type { GalleryItem } from '~/types/content'
import { church } from '~/data/church'
import { featuredEvents } from '~/data/events'
import { findGalleryItem, gallery } from '~/data/gallery'
import { home } from '~/data/home'
import { navigation } from '~/data/navigation'
import { featuredTeachings, teachings } from '~/data/teachings'
import { ui } from '~/data/ui'

const { locale, t } = useLocale()

useHead({
  link: [{
    rel: 'preload',
    as: 'image',
    href: '/images/hero-timkat-1920.webp',
    imagesrcset: '/images/hero-timkat-640.webp 640w, /images/hero-timkat-960.webp 960w, /images/hero-timkat-1920.webp 1920w',
    imagesizes: '100vw',
    fetchpriority: 'high',
  }],
})

usePageSeo({
  title: home.seo.title,
  description: home.seo.description,
  path: '/',
  raw: true,
})

const exploreCards = navigation.flatMap((item) => {
  const detail = home.explore.items[item.key]
  if (!detail) return []
  return [{ key: item.key, to: item.to, label: item.label, icon: detail.icon, text: detail.text }]
})

const eventItems = featuredEvents(4)
const teachingItems = featuredTeachings(3)

const previewSlugs = [
  'timkat-dance',
  'meskel-demera',
  'debre-damo',
  'mary-triptych',
  'liturgy-worshippers',
  'priest-tigray',
]
const previewItems: GalleryItem[] = previewSlugs.flatMap((slug) => {
  const item = findGalleryItem(slug)
  return item ? [item] : []
})
const lightboxIndex = ref<number | null>(null)
</script>

<template>
  <div>
    <section class="dark-surface relative isolate flex min-h-[calc(100svh-4.75rem)] items-center overflow-hidden bg-burgundy-deep text-ivory">
      <img
        src="/images/hero-timkat-1920.webp"
        srcset="/images/hero-timkat-640.webp 640w, /images/hero-timkat-960.webp 960w, /images/hero-timkat-1920.webp 1920w"
        sizes="100vw"
        width="1920"
        height="1080"
        :alt="t(home.hero.imageAlt)"
        class="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        loading="eager"
        fetchpriority="high"
        decoding="async"
      >
      <div
        class="absolute inset-0 -z-10 bg-gradient-to-r from-burgundy-deep via-burgundy-deep/88 to-burgundy-deep/35"
        aria-hidden="true"
      />
      <div
        class="absolute inset-0 -z-10 bg-gradient-to-t from-burgundy-deep/85 via-transparent to-burgundy-deep/20"
        aria-hidden="true"
      />
      <div
        class="absolute inset-0 -z-10 bg-tibeb opacity-20 mix-blend-screen"
        aria-hidden="true"
      />

      <div class="relative mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 lg:py-24">
        <div class="max-w-4xl">
          <p class="eyebrow text-gold-light">
            {{ t(home.hero.eyebrow) }}
          </p>
          <h1 class="mt-6 max-w-4xl text-[3.1rem] leading-[0.98] font-medium text-ivory sm:text-7xl lg:text-[5.35rem]">
            {{ t(home.hero.title) }}
          </h1>
          <p class="mt-7 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            {{ t(home.hero.welcome) }}
          </p>

          <p class="mt-7 inline-flex max-w-full items-center gap-2.5 border border-gold/35 bg-burgundy-deep/40 px-3.5 py-2 text-xs font-medium tracking-wide text-gold-light backdrop-blur-sm">
            <AppIcon name="map-pin" :size="15" class="shrink-0" />
            <span>{{ t(home.hero.location) }}</span>
          </p>

          <div class="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <NuxtLink to="/visit" class="btn btn-gold">
              {{ t(ui.planVisit) }}
              <AppIcon name="arrow-right" :size="16" />
            </NuxtLink>
            <NuxtLink to="/about" class="btn btn-outline-light">
              {{ t(ui.learnMore) }}
            </NuxtLink>
          </div>
        </div>
      </div>

      <p class="absolute right-4 bottom-3 z-10 max-w-[80%] text-right text-[10px] leading-snug tracking-wide text-ivory/55">
        {{ t(home.hero.imageCredit) }}
      </p>
    </section>

    <section class="border-b border-gold/25 bg-ivory-soft" :aria-label="t(ui.quickInfo)">
      <div class="mx-auto grid max-w-6xl divide-y divide-gold/20 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
        <div class="flex items-center gap-4 py-6 sm:px-6 sm:first:pl-0">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-gold-pale/45 text-burgundy">
            <AppIcon name="map-pin" :size="19" />
          </span>
          <div class="min-w-0">
            <p
              class="text-[0.62rem] font-semibold text-gold-dark"
              :class="locale === 'am' ? 'text-[0.75rem] tracking-normal normal-case' : 'uppercase tracking-[0.18em]'"
            >
              {{ t(home.visit.addressLabel) }}
            </p>
            <p class="mt-1 font-display text-xl leading-snug font-semibold text-cocoa">
              {{ t(church.address) }}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-4 py-6 sm:px-6">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-gold-pale/45 text-burgundy">
            <AppIcon name="clock" :size="19" />
          </span>
          <div class="min-w-0">
            <p
              class="text-[0.62rem] font-semibold text-gold-dark"
              :class="locale === 'am' ? 'text-[0.75rem] tracking-normal normal-case' : 'uppercase tracking-[0.18em]'"
            >
              {{ t(home.visit.timesLabel) }}
            </p>
            <p class="mt-1 font-display text-xl leading-snug font-semibold text-cocoa">
              {{ t(home.visit.timesValue) }}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-4 py-6 sm:px-6 sm:last:pr-0">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-gold-pale/45 text-burgundy">
            <AppIcon name="heart-handshake" :size="19" />
          </span>
          <div class="min-w-0">
            <p
              class="text-[0.62rem] font-semibold text-gold-dark"
              :class="locale === 'am' ? 'text-[0.75rem] tracking-normal normal-case' : 'uppercase tracking-[0.18em]'"
            >
              {{ t(home.welcome.eyebrow) }}
            </p>
            <p class="mt-1 font-display text-xl leading-snug font-semibold text-cocoa">
              {{ t(ui.allWelcome) }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-ivory py-20 lg:py-28">
      <div class="mx-auto grid max-w-6xl items-center gap-14 px-6 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div class="reveal relative mx-auto w-full max-w-[30rem] lg:mx-0">
          <div class="absolute -top-5 -left-5 hidden h-40 w-40 border-t-2 border-l-2 border-gold/60 sm:block" aria-hidden="true" />
          <div class="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-sm shadow-soft">
            <img
              src="/images/portrait-monk.webp"
              :alt="t(home.welcome.imageAlt)"
              width="800"
              height="1000"
              class="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="absolute bottom-0 left-0 aspect-[4/5] w-[48%] overflow-hidden rounded-sm border-4 border-ivory shadow-lift">
            <img
              src="/images/portrait-tabot.webp"
              :alt="t(home.welcome.imageAltSecondary)"
              width="800"
              height="1000"
              class="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="absolute top-8 -right-2 flex h-20 w-20 items-center justify-center rounded-full border border-gold/45 bg-ivory/95 text-burgundy shadow-card sm:h-24 sm:w-24 lg:-right-5" aria-hidden="true">
            <AppIcon name="cross" :size="36" :stroke-width="1.2" />
          </div>
          <p class="mt-4 pr-1 text-right text-[10px] leading-snug text-cocoa-muted">
            {{ t(home.welcome.imageCredit) }}
          </p>
        </div>

        <div class="reveal">
          <SectionHeading :eyebrow="home.welcome.eyebrow" :title="home.welcome.title" />

          <div class="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-cocoa-soft">
            <p v-for="(paragraph, index) in t(home.welcome.paragraphs)" :key="index">
              {{ paragraph }}
            </p>
          </div>

          <blockquote class="mt-8 border-l-2 border-gold pl-5">
            <p class="font-display text-2xl leading-snug text-burgundy italic sm:text-[1.75rem]">
              “{{ t(home.welcome.quote) }}”
            </p>
            <footer
              class="mt-3 text-gold-dark"
              :class="locale === 'am' ? 'text-sm' : 'text-[0.68rem] font-semibold uppercase tracking-[0.18em]'"
            >
              {{ t(home.welcome.quoteSource) }}
            </footer>
          </blockquote>

          <div class="mt-8">
            <NuxtLink to="/about" class="link-arrow">
              {{ t(ui.learnMore) }}
              <AppIcon name="arrow-right" :size="15" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-tibeb-light py-20 lg:py-28">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="reveal">
          <SectionHeading
            :eyebrow="home.pillars.eyebrow"
            :title="home.pillars.title"
            :lead="home.pillars.lead"
            align="center"
          />
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-3">
          <article
            v-for="(pillar, index) in home.pillars.items"
            :key="pillar.icon"
            class="reveal surface-card flex h-full flex-col items-center p-8 text-center"
            :style="{ '--reveal-delay': `${index * 90}ms` }"
          >
            <span class="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-gold-pale/55 text-burgundy">
              <AppIcon :name="pillar.icon" :size="25" />
            </span>
            <p class="mt-5 font-display text-2xl leading-none font-medium text-gold/70" aria-hidden="true">
              {{ String(index + 1).padStart(2, '0') }}
            </p>
            <h3 class="mt-3 font-display text-[1.7rem] leading-tight font-semibold text-cocoa">
              {{ t(pillar.title) }}
            </h3>
            <p class="mt-3 text-sm leading-relaxed text-cocoa-soft">
              {{ t(pillar.text) }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-ivory py-20 lg:py-28">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="reveal">
          <SectionHeading
            :eyebrow="home.explore.eyebrow"
            :title="home.explore.title"
            :lead="home.explore.lead"
            align="center"
          />
        </div>

        <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <NuxtLink
            v-for="(card, index) in exploreCards"
            :key="card.key"
            :to="card.to"
            class="reveal surface-card group flex h-full flex-col p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lift"
            :style="{ '--reveal-delay': `${(index % 3) * 80}ms` }"
          >
            <div class="flex items-center justify-between">
              <span class="flex h-12 w-12 items-center justify-center rounded-full border border-gold/45 bg-gold-pale/50 text-burgundy transition-colors duration-300 group-hover:bg-burgundy group-hover:text-gold-light">
                <AppIcon :name="card.icon" :size="22" />
              </span>
              <span class="font-display text-3xl leading-none font-medium text-gold/40" aria-hidden="true">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
            </div>
            <h3 class="mt-5 font-display text-[1.7rem] leading-tight font-semibold text-cocoa transition-colors group-hover:text-burgundy">
              {{ t(card.label) }}
            </h3>
            <p class="mt-3 flex-1 text-sm leading-relaxed text-cocoa-soft">
              {{ t(card.text) }}
            </p>
            <span class="link-arrow mt-6">
              {{ t(ui.learnMore) }}
              <AppIcon name="arrow-right" :size="15" />
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="border-y border-gold/20 bg-ivory-soft py-20 lg:py-28">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            :eyebrow="home.feasts.eyebrow"
            :title="home.feasts.title"
            :lead="home.feasts.lead"
          />
          <NuxtLink to="/events" class="link-arrow shrink-0">
            {{ t(ui.viewAllEvents) }}
            <AppIcon name="arrow-right" :size="15" />
          </NuxtLink>
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-2">
          <div
            v-for="(event, index) in eventItems"
            :key="event.id"
            class="reveal h-full"
            :style="{ '--reveal-delay': `${(index % 2) * 90}ms` }"
          >
            <EventCard :event="event" />
          </div>
        </div>
      </div>
    </section>

    <section class="bg-ivory py-20 lg:py-28">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            :eyebrow="teachings.hero.eyebrow"
            :title="teachings.hero.title"
            :lead="teachings.hero.lead"
          />
          <NuxtLink to="/teachings" class="link-arrow shrink-0">
            {{ t(ui.viewAllTeachings) }}
            <AppIcon name="arrow-right" :size="15" />
          </NuxtLink>
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-3">
          <div
            v-for="(article, index) in teachingItems"
            :key="article.slug"
            class="reveal h-full"
            :style="{ '--reveal-delay': `${index * 80}ms` }"
          >
            <TeachingCard :article="article" />
          </div>
        </div>
      </div>
    </section>

    <section class="bg-ivory-deep py-20 lg:py-28">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            :eyebrow="gallery.hero.eyebrow"
            :title="gallery.hero.title"
            :lead="gallery.hero.lead"
          />
          <NuxtLink to="/gallery" class="link-arrow shrink-0">
            {{ t(ui.viewGallery) }}
            <AppIcon name="arrow-right" :size="15" />
          </NuxtLink>
        </div>

        <div class="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
          <button
            v-for="(item, index) in previewItems"
            :key="item.slug"
            type="button"
            class="group relative aspect-[4/3] overflow-hidden rounded-sm bg-ivory text-left shadow-card"
            :aria-label="`${t(ui.gallery.openImage)}: ${t(item.title)}`"
            @click="lightboxIndex = index"
          >
            <img
              :src="galleryImageUrl(item.slug, '720')"
              :srcset="gallerySrcSet(item.slug)"
              sizes="(min-width: 768px) 33vw, 50vw"
              :alt="t(item.alt)"
              :width="item.width"
              :height="item.height"
              class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            >
            <span class="absolute inset-0 bg-gradient-to-t from-burgundy-deep/85 via-burgundy-deep/10 to-transparent" aria-hidden="true" />
            <span class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5">
              <span class="font-display text-lg leading-tight font-semibold text-ivory sm:text-xl">
                {{ t(item.title) }}
              </span>
              <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ivory/35 bg-burgundy-deep/50 text-ivory transition group-hover:border-gold group-hover:text-gold-light">
                <AppIcon name="maximize-2" :size="15" />
              </span>
            </span>
            <span class="absolute top-2.5 right-2.5 rounded-sm bg-burgundy-deep/65 px-1.5 py-0.5 text-[9px] text-ivory/75">
              {{ item.credit.author }}
            </span>
          </button>
        </div>
      </div>
    </section>

    <section class="bg-ivory py-20 lg:py-28">
      <div class="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div class="reveal">
          <SectionHeading
            :eyebrow="home.visit.eyebrow"
            :title="home.visit.title"
            :lead="home.visit.text"
          />

          <dl class="mt-8 space-y-5">
            <div class="flex gap-4">
              <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold-pale/45 text-burgundy">
                <AppIcon name="map-pin" :size="19" />
              </span>
              <div>
                <dt
                  class="text-gold-dark"
                  :class="locale === 'am' ? 'text-[0.85rem]' : 'text-[0.65rem] font-semibold uppercase tracking-[0.18em]'"
                >
                  {{ t(home.visit.addressLabel) }}
                </dt>
                <dd class="mt-1 font-display text-xl leading-snug font-semibold text-cocoa">
                  {{ t(church.address) }}
                </dd>
              </div>
            </div>
            <div class="flex gap-4">
              <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold-pale/45 text-burgundy">
                <AppIcon name="clock" :size="19" />
              </span>
              <div>
                <dt
                  class="text-gold-dark"
                  :class="locale === 'am' ? 'text-[0.85rem]' : 'text-[0.65rem] font-semibold uppercase tracking-[0.18em]'"
                >
                  {{ t(home.visit.timesLabel) }}
                </dt>
                <dd class="mt-1 font-display text-xl leading-snug font-semibold text-cocoa">
                  {{ t(home.visit.timesValue) }}
                </dd>
              </div>
            </div>
          </dl>

          <div class="mt-7">
            <InfoNote :text="home.visit.note" />
          </div>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <NuxtLink to="/visit" class="btn btn-burgundy">
              {{ t(ui.planVisit) }}
              <AppIcon name="arrow-right" :size="16" />
            </NuxtLink>
            <NuxtLink to="/contact" class="btn btn-outline-dark">
              {{ t(ui.contactUs) }}
            </NuxtLink>
          </div>
        </div>

        <div class="reveal">
          <div class="surface-card overflow-hidden p-2">
            <ChurchMap
              :title="`${t(church.fullName)} — ${t(home.visit.addressLabel)}`"
              :marker-label="t(church.fullName)"
              height="380px"
              class="sm:!h-[440px]"
            />
            <div class="flex flex-wrap items-center justify-between gap-3 px-3 py-3">
              <p class="flex items-start gap-2 text-xs text-cocoa-soft">
                <AppIcon name="map-pin" :size="14" class="mt-0.5 shrink-0 text-gold-dark" />
                <span>{{ t(church.address) }}</span>
              </p>
              <a
                :href="church.mapUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="link-arrow"
              >
                {{ t(ui.footer.mapLink) }}
                <AppIcon name="external-link" :size="13" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <GalleryLightbox v-model="lightboxIndex" :items="previewItems" />
  </div>
</template>
