<script setup lang="ts">
import type { Localized } from '~/types/content'
import { gallery } from '~/data/gallery'

const { t } = useLocale()

const pageCopy = {
  eyebrow: { en: 'Credits', am: 'ክሬዲቶች' },
  title: { en: 'Photo credits & licences', am: 'የፎቶ ክሬዲቶችና ፈቃዶች' },
  lead: {
    en: 'We are grateful to the photographers and institutions whose work helps tell the story of the Ethiopian Orthodox Tewahedo Church. Every image is used under the licence shown below.',
    am: 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያንን ታሪክ ለመናገር የሚረዳንን የፎቶግራፎችና ተቋማትን ሥራ እናመሰግናለን። ምስል ሁሉ ከዚህ በታች በተጠቀሰው ፈቃድ መሠረት ይጠቀማል።',
  },
  noteTitle: { en: 'About these images', am: 'ስለ እነዚህ ምስሎች' },
  noteText: {
    en: 'Photographs on this website are representative images of the wider Ethiopian Orthodox Tewahedo heritage. They are not photographs of Shasho Mariam Church itself unless noted. Images have been resized and converted to WebP for the web; no other changes were made.',
    am: 'በዚህ ድረ ገጽ ላይ ያሉ ፎቶግራፎች የኢትዮጵያ ኦርቶዶክስ ተዋሕዶን ሰፊ ቅርስ የሚወክሉ ናቸው። ካልተጠቀሰ በቀር የሻሾ ቅድስት ማርያም ቤተክርስቲያን ራሷ ፎቶግራፎች አይደሉም። ምስሎቹ ለድረ ገጹ እንዲመጥኑ ተቀይረው ወደ WebP ተቀይረዋል፤ ከዚህ በቀር ሌላ ለውጥ አልተደረገም።',
  },
  galleryTitle: { en: 'Gallery photographs', am: 'የምስሎች ስብስብ ፎቶግራፎች' },
  otherTitle: { en: 'Hero & portrait photographs', am: 'የገጽ ራስጌና የምስል ፎቶግራፎች' },
  authorLabel: { en: 'Photographer', am: 'ፎቶግራፈር' },
  licenceLabel: { en: 'Licence', am: 'ፈቃድ' },
  sourceLabel: { en: 'Source', am: 'ምንጭ' },
  sourceLink: { en: 'View original', am: 'ዋናውን ይመልከቱ' },
  fontsTitle: { en: 'Typefaces', am: 'የፊደል ቤተሰቦች' },
  fontsText: {
    en: 'This site uses Cormorant Garamond, Inter, Noto Sans Ethiopic and Noto Serif Ethiopic, self-hosted from Google Fonts under the SIL Open Font License 1.1.',
    am: 'ይህ ድረ ገጽ Cormorant Garamond፣ Inter፣ Noto Sans Ethiopic እና Noto Serif Ethiopic የተባሉትን የፊደል ቤተሰቦች ይጠቀማል፤ ከGoogle Fonts በSIL Open Font License 1.1 መሠረት በራሳችን አስቀምጠናቸዋል።',
  },
  oflLink: { en: 'Read the licence', am: 'ፈቃዱን ያንብቡ' },
  back: { en: 'Back to gallery', am: 'ወደ ምስሎች ተመለስ' },
} satisfies Record<string, Localized>

interface ExtraImage {
  slug: string
  title: Localized
  author: string
  license: string
  licenseUrl: string
  sourceUrl: string
}

const extraImages: ExtraImage[] = [
  {
    slug: 'timkat-dance',
    title: { en: 'Home hero — Celebrating Timkat in Ethiopia', am: 'የመነሻ ገጽ ራስጌ — ጥምቀትን በኢትዮጵያ ማክበር' },
    author: 'Jean Rebiffé',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Celebrating_Timkat_in_Ethiopia.jpg',
  },
  {
    slug: 'timkat-procession',
    title: { en: 'Home welcome — Priests carrying Tabots', am: 'የመነሻ ገጽ እንኳን ደህና መጡ — ካህናት ታቦታትን ሲይዙ' },
    author: 'Jean Rebiffé',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:01_-_priests_carring_Tabots.jpg',
  },
  {
    slug: 'monk',
    title: { en: 'Home welcome — Ethiopian Orthodox Monk', am: 'የመነሻ ገጽ እንኳን ደህና መጡ — የኢትዮጵያ ኦርቶዶክስ መነኩሴ' },
    author: 'Rod Waddington',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ethiopian_Orthodox_Monk_(7555821582).jpg',
  },
]

usePageSeo({
  title: pageCopy.title,
  description: pageCopy.lead,
  path: '/credits',
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="pageCopy.eyebrow"
      :title="pageCopy.title"
      :lead="pageCopy.lead"
    />

    <section class="bg-ivory py-16 lg:py-24">
      <div class="mx-auto max-w-6xl px-6 sm:px-8">
        <InfoNote :title="pageCopy.noteTitle" :text="pageCopy.noteText" icon="info" />

        <div class="mt-12">
          <h2 class="font-display text-[2rem] leading-tight font-semibold text-cocoa">
            {{ t(pageCopy.galleryTitle) }}
          </h2>
          <div class="mt-6 grid gap-4 md:grid-cols-2">
            <article
              v-for="item in gallery.items"
              :key="item.slug"
              class="surface-card flex gap-4 p-4"
            >
              <img
                :src="galleryImageUrl(item.slug, '720')"
                :alt="t(item.alt)"
                class="h-24 w-28 shrink-0 rounded-sm object-cover sm:h-28 sm:w-36"
                loading="lazy"
                decoding="async"
              >
              <div class="min-w-0">
                <h3 class="font-display text-xl leading-tight font-semibold text-cocoa">
                  {{ t(item.title) }}
                </h3>
                <dl class="mt-2 space-y-1 text-xs leading-relaxed text-cocoa-soft">
                  <div class="flex flex-wrap gap-x-1.5">
                    <dt class="font-semibold text-cocoa">
                      {{ t(pageCopy.authorLabel) }}:
                    </dt>
                    <dd>{{ item.credit.author }}</dd>
                  </div>
                  <div class="flex flex-wrap gap-x-1.5">
                    <dt class="font-semibold text-cocoa">
                      {{ t(pageCopy.licenceLabel) }}:
                    </dt>
                    <dd>
                      <a
                        v-if="item.credit.licenseUrl"
                        :href="item.credit.licenseUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-burgundy underline decoration-gold/60 underline-offset-2 hover:text-gold-dark"
                      >{{ item.credit.license }}</a>
                      <span v-else>{{ item.credit.license }}</span>
                    </dd>
                  </div>
                  <div class="flex flex-wrap gap-x-1.5">
                    <dt class="font-semibold text-cocoa">
                      {{ t(pageCopy.sourceLabel) }}:
                    </dt>
                    <dd>
                      <a
                        :href="item.credit.sourceUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-1 text-burgundy underline decoration-gold/60 underline-offset-2 hover:text-gold-dark"
                      >
                        {{ t(pageCopy.sourceLink) }}
                        <AppIcon name="external-link" :size="11" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          </div>
        </div>

        <div class="mt-14">
          <h2 class="font-display text-[2rem] leading-tight font-semibold text-cocoa">
            {{ t(pageCopy.otherTitle) }}
          </h2>
          <div class="mt-6 grid gap-4 md:grid-cols-3">
            <article
              v-for="image in extraImages"
              :key="image.slug"
              class="surface-card p-5"
            >
              <h3 class="font-display text-xl leading-tight font-semibold text-cocoa">
                {{ t(image.title) }}
              </h3>
              <dl class="mt-3 space-y-1.5 text-xs leading-relaxed text-cocoa-soft">
                <div class="flex flex-wrap gap-x-1.5">
                  <dt class="font-semibold text-cocoa">{{ t(pageCopy.authorLabel) }}:</dt>
                  <dd>{{ image.author }}</dd>
                </div>
                <div class="flex flex-wrap gap-x-1.5">
                  <dt class="font-semibold text-cocoa">{{ t(pageCopy.licenceLabel) }}:</dt>
                  <dd>
                    <a
                      :href="image.licenseUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-burgundy underline decoration-gold/60 underline-offset-2 hover:text-gold-dark"
                    >{{ image.license }}</a>
                  </dd>
                </div>
                <div class="flex flex-wrap gap-x-1.5">
                  <dt class="font-semibold text-cocoa">{{ t(pageCopy.sourceLabel) }}:</dt>
                  <dd>
                    <a
                      :href="image.sourceUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1 text-burgundy underline decoration-gold/60 underline-offset-2 hover:text-gold-dark"
                    >
                      {{ t(pageCopy.sourceLink) }}
                      <AppIcon name="external-link" :size="11" />
                    </a>
                  </dd>
                </div>
              </dl>
            </article>
          </div>
        </div>

        <div class="mt-14">
          <h2 class="font-display text-[2rem] leading-tight font-semibold text-cocoa">
            {{ t(pageCopy.fontsTitle) }}
          </h2>
          <p class="mt-3 max-w-3xl text-sm leading-relaxed text-cocoa-soft">
            {{ t(pageCopy.fontsText) }}
          </p>
          <a
            href="https://openfontlicense.org/"
            target="_blank"
            rel="noopener noreferrer"
            class="link-arrow mt-4"
          >
            {{ t(pageCopy.oflLink) }}
            <AppIcon name="external-link" :size="13" />
          </a>
        </div>

        <div class="mt-12 border-t border-gold/25 pt-8">
          <NuxtLink to="/gallery" class="link-arrow">
            <AppIcon name="arrow-left" :size="15" />
            {{ t(pageCopy.back) }}
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
