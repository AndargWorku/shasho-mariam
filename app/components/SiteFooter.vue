<script setup lang="ts">
import { church } from '~/data/church'
import { navigation } from '~/data/navigation'
import { ui } from '~/data/ui'

const { locale, t } = useLocale()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="dark-surface relative overflow-hidden bg-tibeb text-ivory">
    <div class="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
      <div class="grid gap-12 lg:grid-cols-[1.35fr_0.75fr_1fr] lg:gap-16">
        <div>
          <NuxtLink to="/" class="inline-flex items-center gap-3" :aria-label="t(church.name)">
            <BrandMark :size="46" tone="light" />
            <span class="flex flex-col leading-none">
              <span
                class="font-display text-2xl font-semibold tracking-wide text-ivory"
                :class="locale === 'am' ? 'tracking-normal' : ''"
              >
                {{ locale === 'am' ? 'ሻሾ ቅድስት ማርያም' : 'Shasho Mariam' }}
              </span>
              <span
                class="mt-1.5 text-[0.58rem] font-semibold text-gold-light"
                :class="locale === 'am' ? 'text-[0.7rem] tracking-[0.02em]' : 'uppercase tracking-[0.2em]'"
              >
                {{ locale === 'am' ? 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን' : 'Ethiopian Orthodox Tewahedo Church' }}
              </span>
            </span>
          </NuxtLink>
          <p class="mt-6 max-w-md text-sm leading-relaxed text-ivory/70">
            {{ t(ui.footer.description) }}
          </p>
          <p class="mt-4 max-w-md text-xs leading-relaxed text-ivory/45">
            {{ t(church.addressNote) }}
          </p>
        </div>

        <div>
          <h2 class="font-display text-xl font-semibold text-gold-light">
            {{ t(ui.footer.explore) }}
          </h2>
          <ul class="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
            <li v-for="item in navigation" :key="item.key">
              <NuxtLink
                :to="item.to"
                class="inline-flex text-sm text-ivory/70 transition-colors hover:text-gold-light"
              >
                {{ t(item.label) }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <h2 class="font-display text-xl font-semibold text-gold-light">
            {{ t(ui.footer.findUs) }}
          </h2>
          <address class="mt-5 space-y-3.5 text-sm not-italic">
            <p class="flex gap-3">
              <AppIcon name="map-pin" :size="17" class="mt-0.5 shrink-0 text-gold" />
              <span class="text-ivory/75">
                {{ t(church.address) }}
              </span>
            </p>
            <p class="flex gap-3">
              <AppIcon name="clock" :size="17" class="mt-0.5 shrink-0 text-gold" />
              <span class="text-ivory/75">{{ t(ui.footer.timesSummary) }}</span>
            </p>
            <p class="flex gap-3">
              <AppIcon name="info" :size="17" class="mt-0.5 shrink-0 text-gold" />
              <span class="text-ivory/75">{{ t(ui.footer.contactSummary) }}</span>
            </p>
          </address>
          <div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              :href="church.mapUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="link-arrow link-arrow-light"
            >
              {{ t(ui.footer.mapLink) }}
              <AppIcon name="external-link" :size="13" />
            </a>
            <NuxtLink to="/contact" class="link-arrow link-arrow-light">
              {{ t(ui.contactUs) }}
              <AppIcon name="arrow-right" :size="14" />
            </NuxtLink>
          </div>
        </div>
      </div>

      <div class="mt-12 flex flex-col gap-3 border-t border-gold/20 pt-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} {{ t(ui.footer.rights) }}</p>
        <NuxtLink to="/credits" class="transition-colors hover:text-gold-light">
          {{ t(ui.footer.credits) }}
        </NuxtLink>
      </div>

      <div class="mt-4 flex flex-col gap-2.5 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {{ t(ui.footer.poweredBy) }}
          <span class="font-semibold text-ivory/70">{{ ui.footer.developerName }}</span>
        </p>
        <p class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            :href="ui.footer.developerPhoneHref"
            class="inline-flex items-center gap-1.5 transition-colors hover:text-gold-light"
          >
            <AppIcon name="phone" :size="12" />
            {{ ui.footer.developerPhone }}
          </a>
          <a
            :href="`mailto:${ui.footer.developerEmail}`"
            class="inline-flex items-center gap-1.5 transition-colors hover:text-gold-light"
          >
            <AppIcon name="mail" :size="12" />
            {{ ui.footer.developerEmail }}
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>
