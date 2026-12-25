<script setup lang="ts">
import { ui } from '~/data/ui'

const { t } = useLocale()
const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > 520
}

function scrollToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <Transition name="back-to-top">
    <button
      v-if="visible"
      type="button"
      class="fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-burgundy text-ivory shadow-lift transition hover:bg-burgundy-dark sm:right-7 sm:bottom-7"
      :aria-label="t(ui.backToTop)"
      :title="t(ui.backToTop)"
      @click="scrollToTop"
    >
      <AppIcon name="arrow-up" :size="19" />
    </button>
  </Transition>
</template>
