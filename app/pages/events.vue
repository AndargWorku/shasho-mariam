<script setup lang="ts">
import { events } from '~/data/events'
import { ui } from '~/data/ui'

const { locale, t } = useLocale()

usePageSeo({
  title: events.seo.title,
  description: events.seo.description,
  path: '/events',
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="events.hero.eyebrow"
      :title="events.hero.title"
      :lead="events.hero.lead"
      :image="events.hero.image"
      :image-alt="events.hero.imageAlt"
      :image-credit="events.hero.imageCredit"
    />

    <section class="bg-ivory py-20 lg:py-28">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="reveal">
          <SectionHeading
            :eyebrow="events.intro.eyebrow"
            :title="events.intro.title"
            align="center"
          />
        </div>
        <div class="mx-auto mt-6 grid max-w-5xl gap-4 text-[1.02rem] leading-relaxed text-cocoa-soft md:grid-cols-2 md:gap-8">
          <p v-for="(paragraph, index) in t(events.intro.paragraphs)" :key="index">
            {{ paragraph }}
          </p>
        </div>
        <div class="mx-auto mt-8 max-w-3xl">
          <InfoNote :text="events.dateNote" icon="calendar-days" />
        </div>
      </div>
    </section>

    <section class="border-y border-gold/20 bg-tibeb-light py-20 lg:py-28">
      <div class="mx-auto max-w-5xl px-6 sm:px-8">
        <nav
          class="reveal mb-10 flex flex-wrap justify-center gap-2"
          :aria-label="t(events.hero.eyebrow)"
        >
          <a
            v-for="item in events.items"
            :key="item.id"
            :href="`#${item.id}`"
            class="rounded-full border border-gold/45 bg-ivory/70 px-4 py-2 text-xs font-semibold text-burgundy transition hover:border-burgundy hover:bg-burgundy hover:text-ivory"
            :class="locale === 'am' ? 'text-[0.8rem] tracking-normal' : 'uppercase tracking-[0.12em]'"
          >
            {{ t(item.title) }}
          </a>
        </nav>

        <div class="space-y-8">
          <div v-for="(event, index) in events.items" :key="event.id" class="reveal">
            <EventCard :event="event" detailed :style="{ '--reveal-delay': `${(index % 2) * 60}ms` }" />
          </div>
        </div>

        <div class="mt-10">
          <InfoNote :text="events.cardsNote" icon="info" />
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
