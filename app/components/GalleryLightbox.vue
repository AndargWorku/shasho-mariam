<script setup lang="ts">
import type { GalleryItem } from '~/types/content'
import { gallery } from '~/data/gallery'
import { ui } from '~/data/ui'

const props = defineProps<{
  items: GalleryItem[]
  modelValue: number | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number | null]
}>()

const { locale, t } = useLocale()

const panel = ref<HTMLElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
let lastFocused: HTMLElement | null = null
let previousOverflow = ''
let previousPaddingRight = ''

const currentIndex = computed(() => props.modelValue ?? 0)
const current = computed(() => (
  props.modelValue === null ? null : props.items[props.modelValue] ?? null
))
const isOpen = computed(() => current.value !== null)
const categoryLabel = computed(() => {
  const item = current.value
  if (!item) return ''
  const category = gallery.categories.find(c => c.id === item.category)
  return category ? t(category.label) : ''
})

function close() {
  emit('update:modelValue', null)
}

function go(delta: number) {
  if (props.modelValue === null || !props.items.length) return
  const next = (props.modelValue + delta + props.items.length) % props.items.length
  emit('update:modelValue', next)
}

function onKeydown(event: KeyboardEvent) {
  if (!isOpen.value) return

  if (event.key === 'Escape') {
    event.preventDefault()
    close()
    return
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    go(1)
    return
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    go(-1)
    return
  }
  if (event.key !== 'Tab') return

  const root = panel.value
  if (!root) return
  const focusables = Array.from(
    root.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
  ).filter(el => el.offsetParent !== null)
  if (!focusables.length) return

  const first = focusables[0]!
  const last = focusables[focusables.length - 1]!
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  }
  else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(isOpen, async (open) => {
  if (typeof document === 'undefined') return
  const root = document.documentElement

  if (open) {
    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    previousOverflow = root.style.overflow
    previousPaddingRight = root.style.paddingRight
    const scrollbarWidth = window.innerWidth - root.clientWidth
    root.style.overflow = 'hidden'
    if (scrollbarWidth > 0) root.style.paddingRight = `${scrollbarWidth}px`
    await nextTick()
    closeButton.value?.focus()
  }
  else {
    root.style.overflow = previousOverflow
    root.style.paddingRight = previousPaddingRight
    lastFocused?.focus?.()
    lastFocused = null
  }
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (typeof document !== 'undefined') {
    document.documentElement.style.overflow = previousOverflow
    document.documentElement.style.paddingRight = previousPaddingRight
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="lightbox">
      <div
        v-if="current"
        class="dark-surface fixed inset-0 z-[100] bg-burgundy-deep/95 text-ivory backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-label="t(ui.gallery.viewerLabel)"
        @click.self="close"
      >
        <div
          ref="panel"
          class="mx-auto flex h-dvh max-w-6xl flex-col px-4 py-4 sm:px-8 sm:py-6"
          @click.self="close"
        >
          <div class="flex shrink-0 items-center justify-between gap-4">
            <p class="font-display text-xl text-gold-light" aria-live="polite">
              {{ currentIndex + 1 }} / {{ items.length }}
            </p>
            <button
              ref="closeButton"
              type="button"
              class="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-burgundy-deep/50 text-ivory transition hover:border-gold hover:text-gold-light"
              :aria-label="t(ui.gallery.close)"
              @click="close"
            >
              <AppIcon name="x" :size="21" />
            </button>
          </div>

          <div class="relative flex min-h-0 flex-1 items-center justify-center py-3">
            <button
              v-if="items.length > 1"
              type="button"
              class="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-burgundy-deep/70 text-ivory transition hover:border-gold hover:text-gold-light sm:left-2 sm:h-12 sm:w-12"
              :aria-label="t(ui.gallery.previous)"
              @click="go(-1)"
            >
              <AppIcon name="chevron-left" :size="24" />
            </button>

            <img
              :key="current.slug"
              :src="galleryImageUrl(current.slug, '1440')"
              :srcset="gallerySrcSet(current.slug)"
              sizes="(min-width: 1280px) 1080px, 92vw"
              :alt="t(current.alt)"
              :width="current.width"
              :height="current.height"
              class="lightbox-image max-h-full max-w-full rounded-sm object-contain shadow-2xl"
              decoding="async"
            >

            <button
              v-if="items.length > 1"
              type="button"
              class="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-burgundy-deep/70 text-ivory transition hover:border-gold hover:text-gold-light sm:right-2 sm:h-12 sm:w-12"
              :aria-label="t(ui.gallery.next)"
              @click="go(1)"
            >
              <AppIcon name="chevron-right" :size="24" />
            </button>
          </div>

          <div class="mx-auto max-w-3xl shrink-0 pb-1 text-center">
            <p
              class="font-semibold text-gold-light"
              :class="locale === 'am'
                ? 'text-[0.82rem] tracking-normal normal-case'
                : 'text-[0.64rem] uppercase tracking-[0.2em]'"
            >
              {{ categoryLabel }}
            </p>
            <h3 class="mt-1 font-display text-[1.6rem] leading-tight text-ivory sm:text-3xl">
              {{ t(current.title) }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-ivory/70">
              {{ t(current.caption) }}
            </p>
            <p class="mt-3 text-[11px] leading-relaxed text-ivory/55">
              {{ t(ui.gallery.photo) }}:
              <span>{{ current.credit.author }}</span>
              <template v-if="current.credit.licenseUrl">
                ·
                <a
                  :href="current.credit.licenseUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="underline decoration-gold/50 underline-offset-2 hover:text-gold-light"
                >{{ current.credit.license }}</a>
              </template>
              <template v-else>
                · {{ current.credit.license }}
              </template>
              ·
              <a
                :href="current.credit.sourceUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="underline decoration-gold/50 underline-offset-2 hover:text-gold-light"
              >{{ t(ui.gallery.source) }}</a>
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
