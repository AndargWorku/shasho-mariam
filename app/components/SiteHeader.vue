<script setup lang="ts">
import { church } from '~/data/church'
import { navigation } from '~/data/navigation'
import { ui } from '~/data/ui'

const { locale, t, setLocale } = useLocale()
const { isDark, toggleTheme } = useTheme()
const route = useRoute()

const mobileOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
const mobilePanel = ref<HTMLElement | null>(null)

function isActive(to: string) {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(`${to}/`)
}

async function openMenu() {
  mobileOpen.value = true
  document.documentElement.classList.add('overflow-hidden')
  await nextTick()
  closeButton.value?.focus()
}

function closeMenu(restoreFocus = true) {
  if (!mobileOpen.value) return
  mobileOpen.value = false
  document.documentElement.classList.remove('overflow-hidden')
  if (restoreFocus) {
    nextTick(() => menuButton.value?.focus())
  }
}

function toggleMenu() {
  if (mobileOpen.value) closeMenu()
  else openMenu()
}

function onPanelKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeMenu()
    return
  }
  if (event.key !== 'Tab') return

  const root = mobilePanel.value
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

watch(() => route.fullPath, () => {
  closeMenu(false)
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('overflow-hidden')
})
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-gold/30 bg-ivory/97">
    <div class="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
      <NuxtLink
        to="/"
        class="flex min-w-0 shrink items-center gap-2.5 sm:gap-3"
        :aria-label="t(church.name)"
      >
        <BrandMark :size="42" :tone="isDark ? 'light' : 'color'" class="shrink-0" />
        <span class="flex min-w-0 flex-col leading-none">
          <span
            class="truncate font-display text-[1.45rem] font-semibold tracking-wide text-burgundy sm:text-[1.6rem]"
            :class="locale === 'am' ? 'tracking-normal' : ''"
          >
            {{ locale === 'am' ? 'ሻሾ ቅድስት ማርያም' : 'Shasho Mariam' }}
          </span>
          <span
            class="mt-1 hidden text-[0.56rem] font-semibold text-gold-dark sm:block"
            :class="locale === 'am'
              ? 'text-[0.68rem] tracking-[0.02em]'
              : 'uppercase tracking-[0.2em]'"
          >
            {{ locale === 'am' ? 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን' : 'Ethiopian Orthodox Tewahedo Church' }}
          </span>
        </span>
      </NuxtLink>

      <nav class="hidden items-center gap-0.5 xl:flex" :aria-label="t(ui.primaryNav)">
        <NuxtLink
          v-for="item in navigation"
          :key="item.key"
          :to="item.to"
          class="relative px-2.5 py-2.5 font-semibold transition-colors"
          :class="[
            isActive(item.to) ? 'text-burgundy' : 'text-cocoa-soft hover:text-burgundy',
            locale === 'am'
              ? 'text-[0.84rem] tracking-normal normal-case'
              : 'text-[0.7rem] uppercase tracking-[0.13em] 2xl:text-[0.74rem]',
          ]"
          :aria-current="isActive(item.to) ? 'page' : undefined"
        >
          {{ t(item.label) }}
          <span
            v-if="isActive(item.to)"
            class="absolute inset-x-2.5 -bottom-px h-0.5 bg-gold"
            aria-hidden="true"
          />
        </NuxtLink>
      </nav>

      <div class="flex shrink-0 items-center gap-2">
        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/45 bg-ivory text-burgundy transition-colors hover:bg-gold-pale/50"
          :aria-label="t(isDark ? ui.lightMode : ui.darkMode)"
          :title="t(isDark ? ui.lightMode : ui.darkMode)"
          @click="toggleTheme"
        >
          <AppIcon :name="isDark ? 'sun' : 'moon'" :size="18" />
        </button>
        <div
          class="flex items-center rounded-sm border border-gold/45 bg-ivory p-0.5"
          role="group"
          :aria-label="t(ui.language)"
        >
          <button
            type="button"
            class="rounded-sm px-2 py-1.5 text-[0.63rem] font-semibold tracking-[0.1em] transition-colors"
            :class="locale === 'en' ? 'bg-burgundy text-ivory' : 'text-cocoa-soft hover:text-burgundy'"
            :aria-pressed="locale === 'en'"
            :lang="'en'"
            @click="setLocale('en')"
          >
            EN
          </button>
          <button
            type="button"
            class="rounded-sm px-2 py-1.5 text-[0.72rem] font-semibold transition-colors"
            :class="locale === 'am' ? 'bg-burgundy text-ivory' : 'text-cocoa-soft hover:text-burgundy'"
            :aria-pressed="locale === 'am'"
            lang="am"
            @click="setLocale('am')"
          >
            አማ
          </button>
        </div>

        <button
          ref="menuButton"
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/45 text-burgundy transition-colors hover:bg-gold-pale/50 xl:hidden"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-menu"
          :aria-label="mobileOpen ? t(ui.closeMenu) : t(ui.openMenu)"
          @click="toggleMenu"
        >
          <AppIcon :name="mobileOpen ? 'x' : 'menu'" :size="22" />
        </button>
      </div>
    </div>
  </header>

  <Teleport to="body">
    <Transition name="mobile-menu">
      <div
        v-if="mobileOpen"
        id="mobile-menu"
        ref="mobilePanel"
        class="dark-surface fixed inset-0 z-[70] flex h-dvh flex-col overflow-y-auto bg-tibeb text-ivory xl:hidden"
        role="dialog"
        aria-modal="true"
        :aria-label="t(ui.menu)"
        @keydown="onPanelKeydown"
      >
        <div class="flex h-[4.75rem] shrink-0 items-center justify-between border-b border-gold/25 px-5 sm:px-8">
          <NuxtLink to="/" class="flex items-center gap-3" @click="closeMenu(false)">
            <BrandMark :size="40" tone="light" />
            <span class="font-display text-xl font-semibold text-ivory">
              {{ locale === 'am' ? 'ሻሾ ቅድስት ማርያም' : 'Shasho Mariam' }}
            </span>
          </NuxtLink>
          <button
            ref="closeButton"
            type="button"
            class="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/40 text-ivory transition hover:bg-ivory/10"
            :aria-label="t(ui.closeMenu)"
            @click="closeMenu()"
          >
            <AppIcon name="x" :size="22" />
          </button>
        </div>

        <nav class="flex-1 px-6 py-6 sm:px-8" :aria-label="t(ui.primaryNav)">
          <ul class="flex flex-col">
            <li v-for="(item, index) in navigation" :key="item.key" class="border-b border-gold/15">
              <NuxtLink
                :to="item.to"
                class="flex items-baseline justify-between gap-4 py-4 font-display text-[1.7rem] leading-tight transition-colors"
                :class="isActive(item.to) ? 'text-gold-light' : 'text-ivory hover:text-gold-light'"
                :aria-current="isActive(item.to) ? 'page' : undefined"
                @click="closeMenu(false)"
              >
                <span>{{ t(item.label) }}</span>
                <span class="font-body text-[0.65rem] font-semibold tracking-[0.2em] text-gold/60">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="shrink-0 border-t border-gold/25 bg-burgundy-deep/60 px-6 py-6 sm:px-8">
          <div class="flex items-center justify-between gap-4">
            <p class="flex min-w-0 items-start gap-2.5 text-sm text-ivory/75">
              <AppIcon name="map-pin" :size="17" class="mt-0.5 shrink-0 text-gold" />
              <span class="min-w-0 break-words">{{ t(church.address) }}</span>
            </p>
            <div
              class="flex items-center rounded-sm border border-gold/45 p-0.5"
              role="group"
              :aria-label="t(ui.language)"
            >
              <button
                type="button"
                class="rounded-sm px-2.5 py-1.5 text-[0.65rem] font-semibold tracking-[0.1em] transition-colors"
                :class="locale === 'en' ? 'bg-gold text-burgundy-deep' : 'text-ivory/75 hover:text-ivory'"
                :aria-pressed="locale === 'en'"
                lang="en"
                @click="setLocale('en')"
              >
                EN
              </button>
              <button
                type="button"
                class="rounded-sm px-2.5 py-1.5 text-[0.75rem] font-semibold transition-colors"
                :class="locale === 'am' ? 'bg-gold text-burgundy-deep' : 'text-ivory/75 hover:text-ivory'"
                :aria-pressed="locale === 'am'"
                lang="am"
                @click="setLocale('am')"
              >
                አማ
              </button>
            </div>
          </div>
          <NuxtLink to="/visit" class="btn btn-gold mt-5 w-full" @click="closeMenu(false)">
            {{ t(ui.planVisit) }}
            <AppIcon name="arrow-right" :size="16" />
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
