<script setup lang="ts">
import type { Localized } from '~/types/content'

withDefaults(defineProps<{
  title?: Localized
  text: Localized
  icon?: string
  tone?: 'pending' | 'forest' | 'burgundy'
}>(), {
  title: undefined,
  icon: 'info',
  tone: 'pending',
})

const { t } = useLocale()
</script>

<template>
  <div
    class="flex gap-4 rounded-sm border p-5 sm:p-6"
    :class="{
      'border-gold/45 bg-gold-pale/50 text-cocoa': tone === 'pending',
      'border-forest/25 bg-forest-soft text-forest-dark': tone === 'forest',
      'border-burgundy/20 bg-ivory-soft text-cocoa': tone === 'burgundy',
    }"
    role="note"
  >
    <span
      class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border"
      :class="{
        'border-gold/50 bg-ivory/70 text-gold-dark': tone === 'pending',
        'border-forest/25 bg-ivory/70 text-forest': tone === 'forest',
        'border-burgundy/20 bg-ivory/80 text-burgundy': tone === 'burgundy',
      }"
    >
      <AppIcon :name="icon" :size="18" />
    </span>
    <div class="min-w-0">
      <p v-if="title" class="font-body text-sm font-semibold tracking-wide">
        {{ t(title) }}
      </p>
      <p class="text-sm leading-relaxed" :class="title ? 'mt-1 opacity-85' : ''">
        {{ t(text) }}
      </p>
    </div>
  </div>
</template>
