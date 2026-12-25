<script setup lang="ts">
import 'leaflet/dist/leaflet.css'
import { church } from '~/data'

withDefaults(defineProps<{
  title: string
  markerLabel: string
  height?: string
}>(), {
  height: '380px',
})

const center: [number, number] = [church.coordinates.lat, church.coordinates.lng]
</script>

<template>
  <div class="church-map w-full overflow-hidden rounded-sm" :style="{ height }">
    <ClientOnly>
      <LMap
        :aria-label="title"
        :zoom="14"
        :center="center"
        :use-global-leaflet="false"
        :scroll-wheel-zoom="false"
        class="h-full w-full"
      >
        <LTileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          layer-type="base"
          name="OpenStreetMap"
          attribution="&amp;copy; <a href=&quot;https://www.openstreetmap.org/copyright&quot;>OpenStreetMap contributors</a>"
        />
        <LMarker :lat-lng="center">
          <LPopup>{{ markerLabel }}</LPopup>
        </LMarker>
      </LMap>
      <template #fallback>
        <div class="flex h-full items-center justify-center bg-ivory-soft text-sm text-cocoa-soft" role="status">
          {{ title }}
        </div>
      </template>
    </ClientOnly>
  </div>
</template>
