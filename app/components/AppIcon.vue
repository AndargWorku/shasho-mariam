<script setup lang="ts">
import type { Component } from 'vue'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookHeart,
  BookOpen,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Church,
  Circle,
  Clock,
  Compass,
  Copy,
  Cross,
  ExternalLink,
  Globe,
  GraduationCap,
  HeartHandshake,
  Images,
  Info,
  Landmark,
  Languages,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  Music,
  Navigation,
  Phone,
  Quote,
  Sunrise,
  X,
} from 'lucide-vue-next'

withDefaults(defineProps<{
  name: string
  size?: number | string
  strokeWidth?: number
}>(), {
  size: 24,
  strokeWidth: 1.75,
})

const icons: Record<string, Component> = {
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'arrow-up': ArrowUp,
  'arrow-up-right': ArrowUpRight,
  'book-heart': BookHeart,
  'book-open': BookOpen,
  'calendar-days': CalendarDays,
  'check': Check,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  'church': Church,
  'clock': Clock,
  'compass': Compass,
  'copy': Copy,
  'cross': Cross,
  'external-link': ExternalLink,
  'globe': Globe,
  'graduation-cap': GraduationCap,
  'heart-handshake': HeartHandshake,
  'images': Images,
  'info': Info,
  'landmark': Landmark,
  'languages': Languages,
  'mail': Mail,
  'map-pin': MapPin,
  'maximize-2': Maximize2,
  'menu': Menu,
  'music': Music,
  'navigation': Navigation,
  'phone': Phone,
  'quote': Quote,
  'sunrise': Sunrise,
  'x': X,
}
</script>

<template>
  <component
    :is="icons[name] ?? Circle"
    :size="size"
    :stroke-width="strokeWidth"
    aria-hidden="true"
  />
</template>
