<script setup lang="ts">
withDefaults(defineProps<{
  tone?: 'gold' | 'burgundy' | 'ivory'
}>(), {
  tone: 'gold',
})
</script>

<template>
  <div
    class="flex items-center justify-center gap-3"
    :class="{
      'text-gold': tone === 'gold',
      'text-burgundy': tone === 'burgundy',
      'text-gold-light': tone === 'ivory',
    }"
    aria-hidden="true"
  >
    <span class="h-px w-12 bg-current opacity-40 sm:w-16" />
    <span class="h-1.5 w-1.5 rotate-45 border border-current opacity-70" />
    <AppIcon name="cross" :size="18" />
    <span class="h-1.5 w-1.5 rotate-45 border border-current opacity-70" />
    <span class="h-px w-12 bg-current opacity-40 sm:w-16" />
  </div>
</template>
