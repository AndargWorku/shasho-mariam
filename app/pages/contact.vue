<script setup lang="ts">
import { contact, ui } from '~/data'

const { locale, t } = useLocale()

usePageSeo({
  title: contact.seo.title,
  description: contact.seo.description,
  path: '/contact',
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="contact.hero.eyebrow"
      :title="contact.hero.title"
      :lead="contact.hero.lead"
      :image="contact.hero.image"
      :image-alt="contact.hero.imageAlt"
      :image-credit="contact.hero.imageCredit"
    />

    <section class="bg-ivory py-20 lg:py-28">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="reveal mx-auto max-w-3xl text-center">
          <p class="text-lg leading-relaxed text-cocoa-soft sm:text-xl">
            {{ t(contact.intro) }}
          </p>
        </div>

        <div class="reveal mx-auto mt-8 max-w-3xl">
          <InfoNote :text="contact.note" icon="info" />
        </div>

        <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="(channel, index) in contact.channels"
            :key="channel.id"
            class="reveal surface-card flex h-full flex-col p-7"
            :style="{ '--reveal-delay': `${(index % 3) * 70}ms` }"
          >
            <div class="flex items-start justify-between gap-3">
              <span class="flex h-12 w-12 items-center justify-center rounded-full border border-gold/45 bg-gold-pale/50 text-burgundy">
                <AppIcon :name="channel.icon" :size="22" />
              </span>
              <span
                class="rounded-full border px-2.5 py-1 text-[10px] font-semibold"
                :class="channel.status === 'location'
                  ? 'border-forest/30 bg-forest-soft text-forest-dark'
                  : 'border-gold/50 bg-gold-pale/40 text-gold-dark'"
              >
                {{ channel.status === 'location' ? t(ui.footer.mapLink) : t(ui.pendingConfirmation) }}
              </span>
            </div>

            <h2 class="mt-5 font-display text-[1.65rem] leading-tight font-semibold text-cocoa">
              {{ t(channel.title) }}
            </h2>
            <p class="mt-2.5 flex-1 text-sm leading-relaxed text-cocoa-soft">
              {{ t(channel.text) }}
            </p>

            <div class="mt-5 border-t border-gold/25 pt-4">
              <a
                v-if="channel.actionLabel && channel.actionHref"
                :href="channel.actionHref"
                target="_blank"
                rel="noopener noreferrer"
                class="link-arrow"
              >
                {{ t(channel.actionLabel) }}
                <AppIcon name="external-link" :size="12" />
              </a>
              <span
                v-else
                class="text-xs text-cocoa-muted"
                :class="locale === 'am' ? 'text-sm' : 'uppercase tracking-[0.14em]'"
              >
                {{ t(ui.pendingConfirmation) }}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="border-y border-gold/20 bg-tibeb-light py-20 lg:py-28">
      <div class="mx-auto max-w-3xl px-6 sm:px-8">
        <div class="reveal">
          <SectionHeading
            :eyebrow="contact.faq.eyebrow"
            :title="contact.faq.title"
            align="center"
          />
        </div>

        <div class="mt-10 space-y-3">
          <details
            v-for="(item, index) in contact.faq.items"
            :key="index"
            class="group surface-card overflow-hidden"
          >
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 sm:px-6">
              <span class="font-display text-xl leading-snug font-semibold text-cocoa transition-colors group-open:text-burgundy sm:text-[1.35rem]">
                {{ t(item.question) }}
              </span>
              <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold-pale/40 text-burgundy">
                <AppIcon name="chevron-right" :size="16" class="transition-transform duration-300 group-open:rotate-90" />
              </span>
            </summary>
            <div class="border-t border-gold/20 px-5 pt-4 pb-5 sm:px-6">
              <p class="text-sm leading-relaxed text-cocoa-soft">
                {{ t(item.answer) }}
              </p>
            </div>
          </details>
        </div>

        <div class="reveal mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <NuxtLink to="/visit" class="link-arrow">
            {{ t(ui.planVisit) }}
            <AppIcon name="arrow-right" :size="15" />
          </NuxtLink>
          <NuxtLink to="/teachings" class="link-arrow">
            {{ t(ui.viewAllTeachings) }}
            <AppIcon name="arrow-right" :size="15" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <CtaBand
      :eyebrow="ui.cta.eyebrow"
      :title="ui.cta.title"
      :text="ui.cta.text"
      :primary-label="ui.planVisit"
      primary-to="/visit"
      :secondary-label="ui.viewGallery"
      secondary-to="/gallery"
    />
  </div>
</template>
