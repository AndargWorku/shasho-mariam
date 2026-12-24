export type Locale = 'en' | 'am'

export interface Localized<T = string> {
  en: T
  am: T
}

export interface NavItem {
  key: string
  to: string
  label: Localized
}

export interface ChurchInfo {
  name: Localized
  fullName: Localized
  amharicName: string
  englishName: string
  denomination: Localized
  address: Localized
  addressNote: Localized
  coordinates: { lat: number; lng: number }
  mapUrl: string
  listingUrl: string
  directionsUrl: string
}

export interface SeoContent {
  title: Localized
  description: Localized
}

export interface HeroContent {
  eyebrow: Localized
  title: Localized
  lead: Localized
  image?: string
  imageAlt?: Localized
  imageCredit?: Localized
}

export interface Pillar {
  icon: string
  title: Localized
  text: Localized
}

export interface HomeContent {
  seo: SeoContent
  hero: {
    eyebrow: Localized
    title: Localized
    welcome: Localized
    location: Localized
    imageAlt: Localized
    imageCredit: Localized
  }
  welcome: {
    eyebrow: Localized
    title: Localized
    paragraphs: Localized<string[]>
    imageAlt: Localized
    imageAltSecondary: Localized
    imageCredit: Localized
    quote: Localized
    quoteSource: Localized
  }
  pillars: {
    eyebrow: Localized
    title: Localized
    lead: Localized
    items: Pillar[]
  }
  explore: {
    eyebrow: Localized
    title: Localized
    lead: Localized
    items: Record<string, { icon: string; text: Localized }>
  }
  feasts: {
    eyebrow: Localized
    title: Localized
    lead: Localized
  }
  visit: {
    eyebrow: Localized
    title: Localized
    text: Localized
    addressLabel: Localized
    timesLabel: Localized
    timesValue: Localized
    note: Localized
  }
}

export interface TimelineItem {
  period: Localized
  title: Localized
  text: Localized
}

export interface AboutContent {
  seo: SeoContent
  hero: HeroContent
  intro: {
    eyebrow: Localized
    title: Localized
    paragraphs: Localized<string[]>
    image: string
    imageAlt: Localized
    imageCredit: Localized
  }
  history: {
    eyebrow: Localized
    title: Localized
    paragraphs: Localized<string[]>
    heritageLabel: Localized
    heritageTitle: Localized
    heritageNote: Localized
    timeline: TimelineItem[]
  }
  mission: {
    eyebrow: Localized
    title: Localized
    lead: Localized
    items: Pillar[]
    valuesTitle: Localized
    values: Array<{ title: Localized; text: Localized }>
  }
  mary: {
    eyebrow: Localized
    title: Localized
    paragraphs: Localized<string[]>
    image: string
    imageAlt: Localized
    imageCredit: Localized
  }
}

export interface ServiceItem {
  id: string
  icon: string
  title: Localized
  summary: Localized
  description: Localized
  schedule: Localized | null
}

export interface ServicesContent {
  seo: SeoContent
  hero: HeroContent
  intro: {
    eyebrow: Localized
    title: Localized
    paragraphs: Localized<string[]>
  }
  scheduleNote: Localized
  items: ServiceItem[]
  expect: {
    eyebrow: Localized
    title: Localized
    lead: Localized
    tips: Array<{ title: Localized; text: Localized }>
    note: Localized
    image: string
    imageAlt: Localized
    imageCredit: Localized
  }
  sacraments: {
    title: Localized
    text: Localized
  }
}

export interface EventItem {
  id: string
  image: string
  imageAlt: Localized
  imageCredit: Localized
  title: Localized
  amharicName: string
  when: Localized
  summary: Localized
  description: Localized
  customs: Localized<string[]>
}

export interface EventsContent {
  seo: SeoContent
  hero: HeroContent
  dateNote: Localized
  intro: {
    eyebrow: Localized
    title: Localized
    paragraphs: Localized<string[]>
  }
  cardsNote: Localized
  items: EventItem[]
}

export interface TeachingSection {
  heading: Localized
  body: Localized<string[]>
}

export interface TeachingArticle {
  slug: string
  category: Localized
  readingTime: number
  title: Localized
  excerpt: Localized
  pullQuote: Localized
  sections: TeachingSection[]
}

export interface TeachingsContent {
  seo: SeoContent
  hero: HeroContent
  disclaimer: {
    eyebrow: Localized
    text: Localized
  }
  articlesNote: Localized
  articles: TeachingArticle[]
}

export interface GalleryItem {
  slug: string
  category: string
  title: Localized
  caption: Localized
  alt: Localized
  width: number
  height: number
  credit: {
    author: string
    license: string
    licenseUrl: string | null
    sourceUrl: string
  }
}

export interface GalleryContent {
  seo: SeoContent
  hero: HeroContent
  note: Localized
  creditsCta: Localized
  categories: Array<{ id: string; label: Localized }>
  items: GalleryItem[]
}

export interface VisitCard {
  id: string
  icon: string
  title: Localized
  value: Localized
  note: Localized | null
  actionLabel: Localized | null
  actionHref: string | null
}

export interface VisitContent {
  seo: SeoContent
  hero: HeroContent
  cards: VisitCard[]
  map: {
    eyebrow: Localized
    title: Localized
    paragraphs: Localized<string[]>
    coordinatesLabel: Localized
    copyLabel: Localized
    copiedLabel: Localized
    openMapLabel: Localized
    directionsLabel: Localized
    listingNote: Localized
    mapTitle: Localized
    osmLabel: Localized
  }
  travelling: {
    eyebrow: Localized
    title: Localized
    paragraphs: Localized<string[]>
    landmarksTitle: Localized
    landmarksText: Localized
  }
  etiquette: {
    eyebrow: Localized
    title: Localized
    lead: Localized
    tips: Array<{ title: Localized; text: Localized }>
    note: Localized
  }
}

export interface ContactChannel {
  id: string
  icon: string
  title: Localized
  text: Localized
  status: 'info' | 'location'
  actionLabel: Localized | null
  actionHref: string | null
}

export interface ContactContent {
  seo: SeoContent
  hero: HeroContent
  intro: Localized
  channels: ContactChannel[]
  note: Localized
  faq: {
    eyebrow: Localized
    title: Localized
    items: Array<{ question: Localized; answer: Localized }>
  }
}

export interface UiContent {
  skipToContent: Localized
  primaryNav: Localized
  menu: Localized
  openMenu: Localized
  closeMenu: Localized
  language: Localized
  darkMode: Localized
  lightMode: Localized
  english: string
  amharic: string
  backToTop: Localized
  learnMore: Localized
  readMore: Localized
  readArticle: Localized
  viewAll: Localized
  viewAllEvents: Localized
  viewAllTeachings: Localized
  viewGallery: Localized
  planVisit: Localized
  exploreFaith: Localized
  contactUs: Localized
  getDirections: Localized
  pendingConfirmation: Localized
  allWelcome: Localized
  quickInfo: Localized
  minRead: Localized
  backToTeachings: Localized
  relatedTeachings: Localized
  customsLabel: Localized
  cta: {
    eyebrow: Localized
    title: Localized
    text: Localized
  }
  gallery: {
    openImage: Localized
    viewerLabel: Localized
    close: Localized
    previous: Localized
    next: Localized
    photo: Localized
    licence: Localized
    source: Localized
    creditLabel: Localized
  }
  footer: {
    description: Localized
    explore: Localized
    findUs: Localized
    addressNote: Localized
    contactSummary: Localized
    timesSummary: Localized
    credits: Localized
    rights: Localized
    mapLink: Localized
    poweredBy: Localized
    developerName: string
    developerPhone: string
    developerPhoneHref: string
    developerEmail: string
  }
  notFound: {
    eyebrow: Localized
    title: Localized
    text: Localized
    home: Localized
    otherTitle: Localized
    otherText: Localized
  }
}
