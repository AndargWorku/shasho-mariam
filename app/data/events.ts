import type { EventsContent } from '../types/content'
import json from './events.json'

export const events: EventsContent = json

export function findEvent(id: string) {
  return events.items.find(item => item.id === id)
}

export function featuredEvents(limit = 4) {
  return events.items.slice(0, limit)
}
