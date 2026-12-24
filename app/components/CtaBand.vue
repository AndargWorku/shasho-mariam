<script setup lang="ts">
import type { Localized } from '~/types/content'

withDefaults(defineProps<{
  eyebrow?: Localized
  title: Localized
  text: Localized
  primaryLabel: Localized
  primaryTo: string
  secondaryLabel?: Localized
  secondaryTo?: string
}>(), {
  eyebrow: undefined,
  secondaryLabel: undefined,
  secondaryTo: undefined,
})

const { t } = useLocale()
</script>

<template>
  <section class="dark-surface relative overflow-hidden bg-tibeb text-ivory">
    <div class="relative mx-auto max-w-5xl px-6 py-16 text-center sm:px-8 lg:py-20">
      <OrnamentDivider tone="ivory" />
      <p v-if="eyebrow" class="eyebrow mt-5 justify-center text-gold-light">
        {{ t(eyebrow) }}
      </p>
      <h2 class="mx-auto mt-4 max-w-3xl text-[2.3rem] leading-[1.08] font-medium text-ivory sm:text-5xl">
        {{ t(title) }}
      </h2>
      <p class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg">
        {{ t(text) }}
      </p>
      <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
        <NuxtLink :to="primaryTo" class="btn btn-gold">
          {{ t(primaryLabel) }}
          <AppIcon name="arrow-right" :size="16" />
        </NuxtLink>
        <NuxtLink v-if="secondaryLabel && secondaryTo" :to="secondaryTo" class="btn btn-outline-light">
          {{ t(secondaryLabel) }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
