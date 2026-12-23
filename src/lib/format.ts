import type { Media, Property } from '@/payload-types'

export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'Twins-Fate Concept Limited'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

const naira = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
})

export const formatPrice = (p: Pick<Property, 'price' | 'listingType' | 'rentPeriod'>): string => {
  const base = naira.format(p.price)
  if (p.listingType === 'rent') return `${base} / ${p.rentPeriod === 'month' ? 'month' : 'year'}`
  return base
}

export const formatDate = (iso?: string | null): string =>
  iso
    ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : ''

/** Returns a usable image URL from a populated upload field, or null. */
export const imageUrl = (
  media: number | Media | null | undefined,
  size: 'thumbnail' | 'card' | 'hero' = 'card',
): string | null => {
  if (!media || typeof media === 'number') return null
  return media.sizes?.[size]?.url || media.url || null
}

/** "Gwarinpa, Abuja" */
export const locationLabel = (p: Pick<Property, 'area' | 'city'>): string =>
  [p.area, p.city].filter(Boolean).join(', ')

/** "3–4 Beds" or "4 Beds" */
export const bedsLabel = (p: Pick<Property, 'bedrooms' | 'bedroomsMax'>): string | null => {
  if (p.bedrooms == null) return null
  const range = p.bedroomsMax != null && p.bedroomsMax > p.bedrooms ? `${p.bedrooms}–${p.bedroomsMax}` : `${p.bedrooms}`
  return `${range} ${p.bedroomsMax != null && p.bedroomsMax > 1 || p.bedrooms !== 1 ? 'Beds' : 'Bed'}`
}

/** Small facts shown on cards: beds, baths, parking, or size for land. */
export const metaItems = (p: Property): string[] => {
  const items: string[] = []
  const beds = bedsLabel(p)
  if (beds) items.push(beds)
  if (p.bathrooms != null) items.push(`${p.bathrooms} ${p.bathrooms === 1 ? 'Bath' : 'Baths'}`)
  if (p.parking != null) items.push(`${p.parking} Parking`)
  if (items.length === 0 && p.areaSqm != null) items.push(`${p.areaSqm} sqm`)
  return items
}

export const availabilityLabel: Record<string, string> = {
  available: 'Available',
  'under-offer': 'Under offer',
  closed: 'Sold / Let',
}

export const typeLabel: Record<string, string> = {
  house: 'House',
  apartment: 'Apartment',
  duplex: 'Duplex',
  land: 'Land',
  commercial: 'Commercial',
}

export const categoryLabel: Record<string, string> = {
  'market-news': 'Market News',
  'buying-guide': 'Buying Guide',
  'renting-tips': 'Renting Tips',
  investment: 'Investment',
}
