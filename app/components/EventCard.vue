<script setup lang="ts">
import type { EventItem } from '~/types/content'
import { ui } from '~/data/ui'

withDefaults(defineProps<{
  event: EventItem
  detailed?: boolean
}>(), {
  detailed: false,
})

const { locale, t } = useLocale()
</script>

<template>
  <article
    :id="event.id"
    class="surface-card group flex h-full flex-col overflow-hidden transition duration-300 hover:shadow-lift"
    :class="detailed ? 'scroll-mt-28 lg:flex-row' : ''"
  >
    <div
      class="relative overflow-hidden bg-ivory-deep"
      :class="detailed
        ? 'aspect-[4/3] lg:aspect-auto lg:min-h-[400px] lg:w-[44%] lg:shrink-0'
        : 'aspect-[16/10]'"
    >
      <img
        :src="smallMediaUrl(event.image)"
        :srcset="mediaSrcSet(event.image)"
        :sizes="detailed ? '(min-width: 1024px) 44vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'"
        :alt="t(event.imageAlt)"
        class="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
        loading="lazy"
        decoding="async"
      >
      <p class="absolute bottom-2 left-2 max-w-[85%] rounded-sm bg-burgundy-deep/70 px-2 py-1 text-[9px] leading-snug tracking-wide text-ivory/80">
        {{ t(event.imageCredit) }}
      </p>
    </div>

    <div class="flex flex-1 flex-col p-6 sm:p-7" :class="detailed ? 'lg:p-9' : ''">
      <div
        class="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.68rem] font-semibold text-gold-dark"
        :class="locale === 'am'
          ? 'text-[0.8rem] tracking-normal normal-case'
          : 'uppercase tracking-[0.16em]'"
      >
        <span class="inline-flex items-center gap-2">
          <AppIcon name="calendar-days" :size="14" />
          {{ t(event.when) }}
        </span>
        <span class="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
        <span class="text-burgundy" lang="am">{{ event.amharicName }}</span>
      </div>

      <h3
        class="mt-3 font-display leading-tight font-semibold text-cocoa"
        :class="detailed ? 'text-[2rem] sm:text-[2.35rem]' : 'text-[1.7rem] sm:text-[1.9rem]'"
      >
        {{ t(event.title) }}
      </h3>

      <p
        class="mt-3 leading-relaxed text-cocoa-soft"
        :class="detailed ? 'text-base' : 'text-sm'"
      >
        {{ t(event.summary) }}
      </p>

      <template v-if="detailed">
        <p class="mt-4 text-[0.98rem] leading-relaxed text-cocoa-soft">
          {{ t(event.description) }}
        </p>

        <div class="mt-7 border-t border-gold/25 pt-5">
          <p
            class="font-semibold text-burgundy"
            :class="locale === 'am'
              ? 'text-[0.85rem] tracking-normal normal-case'
              : 'text-[0.68rem] uppercase tracking-[0.18em]'"
          >
            {{ t(ui.customsLabel) }}
          </p>
          <ul class="mt-3.5 grid gap-2.5 sm:grid-cols-2">
            <li
              v-for="(custom, index) in t(event.customs)"
              :key="index"
              class="flex gap-2.5 text-sm leading-relaxed text-cocoa-soft"
            >
              <AppIcon name="check" :size="16" class="mt-0.5 shrink-0 text-gold-dark" />
              <span>{{ custom }}</span>
            </li>
          </ul>
        </div>
      </template>

      <div v-else class="mt-6 flex flex-1 items-end">
        <NuxtLink :to="`/events#${event.id}`" class="link-arrow">
          {{ t(ui.learnMore) }}
          <AppIcon name="arrow-right" :size="15" />
        </NuxtLink>
      </div>
    </div>
  </article>
</template>
