<script setup lang="ts">
import { church, ui, visit } from '~/data'

const { locale, t } = useLocale()

usePageSeo({
  title: visit.seo.title,
  description: visit.seo.description,
  path: '/visit',
})

const coordinateText = `${church.coordinates.lat.toFixed(7)}, ${church.coordinates.lng.toFixed(7)}`
const copied = ref(false)
let resetTimer: ReturnType<typeof setTimeout> | undefined

async function copyCoordinates() {
  try {
    await navigator.clipboard.writeText(coordinateText)
    copied.value = true
    if (resetTimer) clearTimeout(resetTimer)
    resetTimer = setTimeout(() => {
      copied.value = false
    }, 2000)
  }
  catch {
    copied.value = false
  }
}

onBeforeUnmount(() => {
  if (resetTimer) clearTimeout(resetTimer)
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="visit.hero.eyebrow"
      :title="visit.hero.title"
      :lead="visit.hero.lead"
      :image="visit.hero.image"
      :image-alt="visit.hero.imageAlt"
      :image-credit="visit.hero.imageCredit"
    />

    <section class="border-b border-gold/20 bg-ivory-soft py-12 lg:py-16">
      <div class="mx-auto grid max-w-6xl gap-4 px-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        <article
          v-for="card in visit.cards"
          :key="card.id"
          class="surface-card flex h-full flex-col p-6"
        >
          <div class="flex items-center justify-between gap-3">
            <span class="flex h-11 w-11 items-center justify-center rounded-full border border-gold/45 bg-gold-pale/50 text-burgundy">
              <AppIcon :name="card.icon" :size="20" />
            </span>
            <span
              v-if="card.id !== 'directions'"
              class="rounded-full border px-2.5 py-1 text-[10px] font-semibold"
              :class="card.id === 'address'
                ? 'border-gold/50 bg-gold-pale/40 text-gold-dark'
                : 'border-cocoa/15 bg-ivory text-cocoa-muted'"
            >
              {{ t(ui.pendingConfirmation) }}
            </span>
          </div>
          <h2 class="mt-4 font-display text-xl leading-tight font-semibold text-cocoa">
            {{ t(card.title) }}
          </h2>
          <p class="mt-1.5 text-sm leading-relaxed font-medium text-burgundy">
            {{ t(card.value) }}
          </p>
          <p v-if="card.note" class="mt-2 flex-1 text-xs leading-relaxed text-cocoa-soft">
            {{ t(card.note) }}
          </p>
          <div v-if="card.actionLabel && card.actionHref" class="mt-4">
            <a
              :href="card.actionHref"
              target="_blank"
              rel="noopener noreferrer"
              class="link-arrow"
            >
              {{ t(card.actionLabel) }}
              <AppIcon name="external-link" :size="12" />
            </a>
          </div>
        </article>
      </div>
    </section>

    <section class="bg-ivory py-20 lg:py-28">
      <div class="mx-auto grid max-w-6xl items-start gap-12 px-6 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div class="reveal">
          <SectionHeading :eyebrow="visit.map.eyebrow" :title="visit.map.title" />
          <div class="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-cocoa-soft">
            <p v-for="(paragraph, index) in t(visit.map.paragraphs)" :key="index">
              {{ paragraph }}
            </p>
          </div>

          <div class="mt-7 rounded-sm border border-gold/35 bg-ivory-soft p-5">
            <p
              class="text-gold-dark"
              :class="locale === 'am'
                ? 'text-[0.85rem] font-medium'
                : 'text-[0.65rem] font-semibold uppercase tracking-[0.18em]'"
            >
              {{ t(visit.map.coordinatesLabel) }}
            </p>
            <div class="mt-2.5 flex flex-wrap items-center justify-between gap-3">
              <code class="font-mono text-base font-semibold tracking-tight text-cocoa sm:text-lg">
                {{ coordinateText }}
              </code>
              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-sm border border-burgundy/30 bg-ivory px-3 py-1.5 text-xs font-semibold text-burgundy transition hover:border-burgundy hover:bg-gold-pale/40"
                @click="copyCoordinates"
              >
                <AppIcon :name="copied ? 'check' : 'copy'" :size="14" />
                {{ t(copied ? visit.map.copiedLabel : visit.map.copyLabel) }}
              </button>
            </div>
            <p class="sr-only" aria-live="polite">
              {{ copied ? t(visit.map.copiedLabel) : '' }}
            </p>
          </div>

          <p class="mt-4 text-xs leading-relaxed text-cocoa-muted">
            {{ t(visit.map.listingNote) }}
          </p>

          <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              :href="church.mapUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-burgundy"
            >
              {{ t(visit.map.openMapLabel) }}
              <AppIcon name="external-link" :size="14" />
            </a>
            <a
              :href="church.directionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline-dark"
            >
              {{ t(visit.map.directionsLabel) }}
              <AppIcon name="navigation" :size="14" />
            </a>
          </div>
        </div>

        <div class="reveal">
          <div class="surface-card overflow-hidden p-2">
            <iframe
              :src="church.mapEmbedUrl"
              :title="t(visit.map.mapTitle)"
              class="h-[380px] w-full rounded-sm border-0 sm:h-[460px] lg:h-[520px]"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            />
            <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-3 text-xs text-cocoa-soft">
              <span>{{ t(ui.pendingConfirmation) }} · {{ t(church.address) }}</span>
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noopener noreferrer"
                class="underline decoration-gold/60 underline-offset-2 hover:text-burgundy"
              >
                {{ t(visit.map.osmLabel) }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="border-y border-gold/20 bg-tibeb-light py-20 lg:py-28">
      <div class="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div class="reveal">
          <SectionHeading :eyebrow="visit.travelling.eyebrow" :title="visit.travelling.title" />
          <div class="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-cocoa-soft">
            <p v-for="(paragraph, index) in t(visit.travelling.paragraphs)" :key="index">
              {{ paragraph }}
            </p>
          </div>
          <div class="mt-8">
            <NuxtLink to="/contact" class="link-arrow">
              {{ t(ui.contactUs) }}
              <AppIcon name="arrow-right" :size="15" />
            </NuxtLink>
          </div>
        </div>

        <div class="reveal surface-card flex gap-5 p-7 sm:p-8">
          <span class="flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold-pale/50 text-burgundy">
            <AppIcon name="compass" :size="24" />
          </span>
          <div>
            <h3 class="font-display text-[1.65rem] leading-tight font-semibold text-cocoa">
              {{ t(visit.travelling.landmarksTitle) }}
            </h3>
            <p class="mt-3 text-sm leading-relaxed text-cocoa-soft">
              {{ t(visit.travelling.landmarksText) }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-ivory py-20 lg:py-28">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="reveal">
          <SectionHeading
            :eyebrow="visit.etiquette.eyebrow"
            :title="visit.etiquette.title"
            :lead="visit.etiquette.lead"
            align="center"
          />
        </div>

        <div class="mt-11 grid gap-5 sm:grid-cols-2">
          <article
            v-for="(tip, index) in visit.etiquette.tips"
            :key="index"
            class="reveal surface-card flex h-full gap-4 p-6"
          >
            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-burgundy font-display text-lg font-semibold text-gold-light">
              {{ index + 1 }}
            </span>
            <div>
              <h3 class="font-display text-xl leading-tight font-semibold text-cocoa">
                {{ t(tip.title) }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-cocoa-soft">
                {{ t(tip.text) }}
              </p>
            </div>
          </article>
        </div>

        <div class="mx-auto mt-8 max-w-3xl">
          <InfoNote :text="visit.etiquette.note" icon="heart-handshake" />
        </div>
      </div>
    </section>

    <CtaBand
      :eyebrow="ui.cta.eyebrow"
      :title="ui.cta.title"
      :text="ui.cta.text"
      :primary-label="ui.contactUs"
      primary-to="/contact"
      :secondary-label="ui.viewGallery"
      secondary-to="/gallery"
    />
  </div>
</template>
