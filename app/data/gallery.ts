import type { GalleryContent } from '../types/content'
import json from './gallery.json'

export const gallery: GalleryContent = json

export function findGalleryItem(slug: string) {
  return gallery.items.find(item => item.slug === slug)
}
