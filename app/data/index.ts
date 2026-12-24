import type {
  AboutContent,
  ChurchInfo,
  ContactContent,
  EventsContent,
  GalleryContent,
  HomeContent,
  NavItem,
  ServicesContent,
  TeachingsContent,
  UiContent,
  VisitContent,
} from '../types/content'

import aboutJson from './about.json'
import churchJson from './church.json'
import contactJson from './contact.json'
import eventsJson from './events.json'
import galleryJson from './gallery.json'
import homeJson from './home.json'
import navigationJson from './navigation.json'
import servicesJson from './services.json'
import teachingsJson from './teachings.json'
import uiJson from './ui.json'
import visitJson from './visit.json'

export const church: ChurchInfo = churchJson
export const navigation: NavItem[] = navigationJson.items
export const home: HomeContent = homeJson
export const about: AboutContent = aboutJson
export const services: ServicesContent = servicesJson
export const events: EventsContent = eventsJson
export const teachings: TeachingsContent = teachingsJson
export const gallery: GalleryContent = galleryJson
export const visit: VisitContent = visitJson
export const contact: ContactContent = contactJson as ContactContent
export const ui: UiContent = uiJson

export function findEvent(id: string) {
  return events.items.find(item => item.id === id)
}

export function findTeaching(slug: string) {
  return teachings.articles.find(item => item.slug === slug)
}

export function findGalleryItem(slug: string) {
  return gallery.items.find(item => item.slug === slug)
}

export function featuredEvents(limit = 4) {
  return events.items.slice(0, limit)
}

export function featuredTeachings(limit = 3) {
  return teachings.articles.slice(0, limit)
}
