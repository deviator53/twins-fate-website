import { cache } from 'react'
import { getClient } from './payload'

type Stat = { value: string; label: string; id?: string | null }

export const DEFAULT_STATS: Stat[] = [
  { value: '4+', label: 'Years of experience' },
  { value: '25+', label: 'Properties delivered' },
  { value: '4', label: 'Core property segments' },
  { value: '100%', label: 'Client-focused process' },
]

/** Site Settings global, cached per request so Header/Footer/page share one query. */
export const getSettings = cache(async () => {
  const payload = await getClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 1 })
  const stats: Stat[] = settings.stats?.length ? settings.stats : DEFAULT_STATS
  return { ...settings, stats }
})

/** Distinct cities of published properties, for the location dropdowns. */
export const getCities = cache(async (): Promise<string[]> => {
  const payload = await getClient()
  const res = await payload.find({
    collection: 'properties',
    where: { _status: { equals: 'published' } },
    select: { city: true },
    pagination: false,
    depth: 0,
  })
  return [...new Set(res.docs.map((d) => d.city).filter(Boolean))].sort()
})
