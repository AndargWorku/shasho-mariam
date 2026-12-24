<script setup lang="ts">
import type { Localized } from '~/types/content'

const props = withDefaults(defineProps<{
  eyebrow?: Localized
  title: Localized
  lead?: Localized
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  as?: 'h1' | 'h2' | 'h3'
  id?: string
}>(), {
  eyebrow: undefined,
  lead: undefined,
  id: '',
  align: 'left',
  tone: 'dark',
  as: 'h2',
})

const { t } = useLocale()
const headingTag = computed(() => props.as)
</script>

<template>
  <div :class="align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'">
    <p
      v-if="eyebrow"
      class="eyebrow"
      :class="tone === 'light' ? 'text-gold-light' : 'text-burgundy'"
    >
      {{ t(eyebrow) }}
    </p>
    <component
      :is="headingTag"
      :id="id"
      class="mt-4 text-[2.35rem] leading-[1.08] font-medium sm:text-5xl"
      :class="tone === 'light' ? 'text-ivory' : 'text-cocoa'"
    >
      {{ t(title) }}
    </component>
    <p
      v-if="lead"
      class="mt-5 text-base leading-relaxed sm:text-lg"
      :class="tone === 'light' ? 'text-ivory/75' : 'text-cocoa-soft'"
    >
      {{ t(lead) }}
    </p>
  </div>
</template>
