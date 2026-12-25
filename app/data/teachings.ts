import type { TeachingsContent } from '../types/content'
import json from './teachings.json'

export const teachings: TeachingsContent = json

export function findTeaching(slug: string) {
  return teachings.articles.find(item => item.slug === slug)
}

export function featuredTeachings(limit = 3) {
  return teachings.articles.slice(0, limit)
}
