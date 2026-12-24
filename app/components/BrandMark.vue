<script setup lang="ts">
withDefaults(defineProps<{
  size?: number
  tone?: 'color' | 'light'
}>(), {
  size: 40,
  tone: 'color',
})
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="32"
      cy="32"
      r="30"
      :fill="tone === 'light' ? 'none' : '#701C2C'"
      :stroke="tone === 'light' ? '#E4CC8C' : '#C9A44C'"
      stroke-width="1.5"
    />
    <circle
      cx="32"
      cy="32"
      r="24.5"
      :stroke="tone === 'light' ? '#E4CC8C' : '#C9A44C'"
      stroke-width="0.9"
      stroke-opacity="0.55"
    />
    <path
      d="M32 12v40M18 27h28"
      :stroke="tone === 'light' ? '#FFF9ED' : '#E4CC8C'"
      stroke-width="2.4"
      stroke-linecap="round"
    />
    <path
      d="M32 20l4.5 7.5L44 32l-7.5 4.5L32 44l-4.5-7.5L20 32l7.5-4.5z"
      :fill="tone === 'light' ? 'none' : '#F3E8CB'"
      :stroke="tone === 'light' ? '#E4CC8C' : '#C9A44C'"
      stroke-width="1.2"
    />
    <circle cx="32" cy="8.5" r="1.4" :fill="tone === 'light' ? '#E4CC8C' : '#C9A44C'" />
    <circle cx="32" cy="55.5" r="1.4" :fill="tone === 'light' ? '#E4CC8C' : '#C9A44C'" />
    <circle cx="13.5" cy="27" r="1.4" :fill="tone === 'light' ? '#E4CC8C' : '#C9A44C'" />
    <circle cx="50.5" cy="27" r="1.4" :fill="tone === 'light' ? '#E4CC8C' : '#C9A44C'" />
  </svg>
</template>
