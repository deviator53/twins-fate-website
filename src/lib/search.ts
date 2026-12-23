import type { Where } from 'payload'

export type SearchParams = Record<string, string | string[] | undefined>

export const first = (v: string | string[] | undefined): string => (Array.isArray(v) ? v[0] ?? '' : v ?? '')

/** Hero / filter "Property type" options map to groups of propertyType values. */
export const SEGMENTS: Record<string, { label: string; types: string[] }> = {
  residential: { label: 'Residential', types: ['house', 'apartment', 'duplex'] },
  land: { label: 'Land & Development', types: ['land'] },
  commercial: { label: 'Commercial', types: ['commercial'] },
}

/** Budget dropdown: value is "min-max" in naira, either side may be empty. */
export const BUDGETS = [
  { value: '', label: 'Any budget' },
  { value: '0-100000000', label: 'Under ₦100M' },
  { value: '100000000-200000000', label: '₦100M – ₦200M' },
  { value: '200000000-300000000', label: '₦200M – ₦300M' },
  { value: '300000000-', label: '₦300M and above' },
]

/**
 * Builds the Payload `where` clauses for a property search from URL params.
 * Always includes the published filter: the Local API skips access control.
 */
export function buildPropertyWhere(sp: SearchParams): Where[] {
  const and: Where[] = [{ _status: { equals: 'published' } }]

  const q = first(sp.q).trim()
  const city = first(sp.city).trim()
  const listingType = first(sp.listingType)
  const segment = first(sp.segment)
  const propertyType = first(sp.propertyType)
  const bedrooms = Number(first(sp.bedrooms)) || 0
  const development = first(sp.development)

  const [budgetMin, budgetMax] = first(sp.budget)
    .split('-')
    .map((n) => Number(n) || 0)
  const minPrice = Number(first(sp.minPrice)) || budgetMin || 0
  const maxPrice = Number(first(sp.maxPrice)) || budgetMax || 0

  if (listingType) and.push({ listingType: { equals: listingType } })
  if (development) and.push({ newDevelopment: { equals: true } })
  if (city) and.push({ city: { like: city } })
  if (segment && SEGMENTS[segment]) and.push({ propertyType: { in: SEGMENTS[segment].types } })
  if (propertyType) and.push({ propertyType: { equals: propertyType } })
  if (minPrice) and.push({ price: { greater_than_equal: minPrice } })
  if (maxPrice) and.push({ price: { less_than_equal: maxPrice } })
  if (bedrooms) and.push({ bedrooms: { greater_than_equal: bedrooms } })
  if (q) {
    and.push({
      or: [
        { title: { like: q } },
        { area: { like: q } },
        { city: { like: q } },
        { state: { like: q } },
        { address: { like: q } },
      ],
    })
  }
  return and
}
