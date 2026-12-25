<script setup lang="ts">
import type { ServiceItem } from '~/types/content'
import { ui } from '~/data/ui'

defineProps<{
  service: ServiceItem
  index?: number
}>()

const { locale, t } = useLocale()
</script>

<template>
  <article class="surface-card group relative flex h-full flex-col p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8">
    <span
      v-if="index !== undefined"
      class="absolute top-5 right-6 font-display text-3xl leading-none font-medium text-gold/45"
      aria-hidden="true"
    >
      {{ String(index + 1).padStart(2, '0') }}
    </span>

    <span class="flex h-13 w-13 items-center justify-center rounded-full border border-gold/45 bg-gold-pale/60 text-burgundy transition-colors duration-300 group-hover:bg-burgundy group-hover:text-gold-light">
      <AppIcon :name="service.icon" :size="24" />
    </span>

    <h3 class="mt-5 font-display text-[1.65rem] leading-tight font-semibold text-cocoa">
      {{ t(service.title) }}
    </h3>

    <p class="mt-2 text-sm leading-relaxed font-medium text-burgundy/85">
      {{ t(service.summary) }}
    </p>

    <p class="mt-3 flex-1 text-sm leading-relaxed text-cocoa-soft">
      {{ t(service.description) }}
    </p>

    <div class="mt-6 border-t border-gold/25 pt-4">
      <p
        v-if="service.schedule"
        class="flex items-start gap-2 text-sm text-cocoa-soft"
      >
        <AppIcon name="clock" :size="15" class="mt-0.5 shrink-0 text-gold-dark" />
        <span>{{ t(service.schedule) }}</span>
      </p>
      <p
        v-else
        class="flex items-center gap-2 text-xs font-medium text-cocoa-muted"
        :class="locale === 'am' ? 'text-sm' : 'uppercase tracking-[0.14em]'"
      >
        <AppIcon name="clock" :size="14" class="shrink-0 text-gold-dark" />
        <span>{{ t(ui.pendingConfirmation) }}</span>
      </p>
    </div>
  </article>
</template>
