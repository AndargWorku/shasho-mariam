<script setup lang="ts">
import { gallery } from '~/data/gallery'
import { ui } from '~/data/ui'

const { locale, t } = useLocale()

usePageSeo({
  title: gallery.seo.title,
  description: gallery.seo.description,
  path: '/gallery',
})

const activeCategory = ref('all')
const filteredItems = computed(() => (
  activeCategory.value === 'all'
    ? gallery.items
    : gallery.items.filter(item => item.category === activeCategory.value)
))
const lightboxIndex = ref<number | null>(null)

watch(activeCategory, () => {
  lightboxIndex.value = null
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="gallery.hero.eyebrow"
      :title="gallery.hero.title"
      :lead="gallery.hero.lead"
      :image="gallery.hero.image"
      :image-alt="gallery.hero.imageAlt"
      :image-credit="gallery.hero.imageCredit"
    />

    <section class="bg-ivory py-16 lg:py-24">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <div class="reveal">
          <InfoNote :text="gallery.note" icon="images" />
          <div class="mt-5 flex justify-end">
            <NuxtLink to="/credits" class="link-arrow">
              {{ t(gallery.creditsCta) }}
              <AppIcon name="arrow-right" :size="15" />
            </NuxtLink>
          </div>
        </div>

        <div class="mt-8 flex flex-wrap justify-center gap-2" role="group" :aria-label="t(ui.viewGallery)">
          <button
            v-for="category in gallery.categories"
            :key="category.id"
            type="button"
            class="rounded-full border px-4 py-2 text-xs font-semibold transition"
            :class="[
              activeCategory === category.id
                ? 'border-burgundy bg-burgundy text-ivory shadow-card'
                : 'border-gold/45 bg-ivory-soft text-cocoa-soft hover:border-burgundy hover:text-burgundy',
              locale === 'am' ? 'text-[0.82rem] tracking-normal' : 'uppercase tracking-[0.12em]',
            ]"
            :aria-pressed="activeCategory === category.id"
            @click="activeCategory = category.id"
          >
            {{ t(category.label) }}
          </button>
        </div>

        <div class="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          <figure
            v-for="(item, index) in filteredItems"
            :key="item.slug"
            class="mb-6 break-inside-avoid"
          >
            <button
              type="button"
              class="group relative block w-full overflow-hidden rounded-sm bg-ivory-soft text-left shadow-card"
              :aria-label="`${t(ui.gallery.openImage)}: ${t(item.title)}`"
              @click="lightboxIndex = index"
            >
              <img
                :src="galleryImageUrl(item.slug, '720')"
                :srcset="gallerySrcSet(item.slug)"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                :alt="t(item.alt)"
                :width="item.width"
                :height="item.height"
                class="h-auto w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              >
              <span
                class="absolute inset-0 bg-gradient-to-t from-burgundy-deep/65 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                aria-hidden="true"
              />
              <span
                class="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border border-ivory/45 bg-burgundy-deep/65 text-ivory opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                aria-hidden="true"
              >
                <AppIcon name="maximize-2" :size="16" />
              </span>
            </button>
            <figcaption class="mt-2.5 px-1">
              <div class="flex items-baseline justify-between gap-3">
                <h3 class="font-display text-xl leading-tight font-semibold text-cocoa">
                  {{ t(item.title) }}
                </h3>
                <span class="shrink-0 text-[10px] text-cocoa-muted">{{ item.credit.author }}</span>
              </div>
              <p class="mt-1 text-xs leading-relaxed text-cocoa-soft">
                {{ t(item.caption) }}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <GalleryLightbox v-model="lightboxIndex" :items="filteredItems" />

    <CtaBand
      :eyebrow="ui.cta.eyebrow"
      :title="ui.cta.title"
      :text="ui.cta.text"
      :primary-label="ui.planVisit"
      primary-to="/visit"
      :secondary-label="ui.contactUs"
      secondary-to="/contact"
    />
  </div>
</template>
