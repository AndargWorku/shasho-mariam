<script setup lang="ts">
import type { Localized } from '~/types/content'

withDefaults(defineProps<{
  eyebrow?: Localized
  title: Localized
  lead?: Localized
  image?: string
  imageAlt?: Localized
  imageCredit?: Localized
  compact?: boolean
}>(), {
  eyebrow: undefined,
  lead: undefined,
  image: '',
  imageAlt: undefined,
  imageCredit: undefined,
  compact: false,
})

const { t } = useLocale()
</script>

<template>
  <section class="dark-surface relative isolate overflow-hidden bg-burgundy-deep text-ivory">
    <img
      v-if="image"
      :src="smallMediaUrl(image)"
      :srcset="mediaSrcSet(image)"
      sizes="100vw"
      :alt="imageAlt ? t(imageAlt) : ''"
      class="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      loading="eager"
      fetchpriority="high"
      decoding="async"
    >
    <div
      class="absolute inset-0 -z-10 bg-gradient-to-r from-burgundy-deep via-burgundy-deep/90 to-burgundy-deep/45"
      aria-hidden="true"
    />
    <div
      class="absolute inset-0 -z-10 bg-tibeb opacity-30 mix-blend-screen"
      aria-hidden="true"
    />
    <div
      class="relative mx-auto flex max-w-6xl flex-col justify-center px-6 pt-16 pb-16 sm:px-8 lg:pt-20 lg:pb-24"
      :class="compact ? 'min-h-[320px] lg:min-h-[360px]' : 'min-h-[360px] lg:min-h-[420px]'"
    >
      <div class="max-w-3xl">
        <p v-if="eyebrow" class="eyebrow text-gold-light">
          {{ t(eyebrow) }}
        </p>
        <h1 class="mt-5 text-[2.9rem] leading-[1.02] font-medium text-ivory sm:text-6xl lg:text-7xl">
          {{ t(title) }}
        </h1>
        <p v-if="lead" class="mt-6 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
          {{ t(lead) }}
        </p>
      </div>
    </div>
    <p
      v-if="imageCredit"
      class="absolute right-4 bottom-3 z-10 max-w-[80%] text-right text-[10px] tracking-wide text-ivory/60"
    >
      {{ t(imageCredit) }}
    </p>
  </section>
</template>
