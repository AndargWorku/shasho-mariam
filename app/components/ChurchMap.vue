<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  markerLabel: string
  height?: string
}>(), {
  height: '380px',
})
</script>

<template>
  <div class="church-map w-full overflow-hidden rounded-sm bg-ivory-soft" :style="{ height }">
    <LazyChurchMapInner
      hydrate-on-visible
      :title="title"
      :marker-label="markerLabel"
    />
    <noscript>
      <p class="flex h-full items-center justify-center bg-ivory-soft text-sm text-cocoa-soft">{{ title }}</p>
    </noscript>
  </div>
</template>
