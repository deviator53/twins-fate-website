import Link from 'next/link'
import type { Metadata } from 'next'
import { getClient } from '@/lib/payload'
import { getCities } from '@/lib/settings'
import { BUDGETS, SEGMENTS, buildPropertyWhere, first, type SearchParams } from '@/lib/search'
import { PropertyCard } from '@/components/PropertyCard'
import { PageBanner } from '@/components/PageBanner'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Properties' }

export default async function PropertiesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams
  const page = Math.max(1, Number(first(sp.page)) || 1)
  const development = first(sp.development)

  const payload = await getClient()
  const [cities, result] = await Promise.all([
    getCities(),
    payload.find({
      collection: 'properties',
      where: { and: buildPropertyWhere(sp) },
      sort: '-createdAt',
      limit: 12,
      page,
      depth: 1,
    }),
  ])

  // Keep the current filters when moving between pages.
  const pageHref = (n: number) => {
    const params = new URLSearchParams()
    for (const [key, value] of Object.entries(sp)) {
      const v = first(value)
      if (v && key !== 'page') params.set(key, v)
    }
    params.set('page', String(n))
    return `/properties?${params.toString()}`
  }

  return (
    <>
      <PageBanner
        eyebrow={development ? 'OUR DEVELOPMENTS' : 'PROPERTY LIST'}
        title={development ? 'New developments' : 'Explore available properties'}
        subtitle="Search homes, land and commercial opportunities."
      />

      <div className="container section">
        <form method="get" className="filters">
          {development && <input type="hidden" name="development" value="1" />}
          <input name="q" defaultValue={first(sp.q)} placeholder="Keyword or area" />
          <select name="city" defaultValue={first(sp.city)}>
            <option value="">All locations</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select name="segment" defaultValue={first(sp.segment)}>
            <option value="">All types</option>
            {Object.entries(SEGMENTS).map(([value, s]) => (
              <option key={value} value={value}>
                {s.label}
              </option>
            ))}
          </select>
          <select name="listingType" defaultValue={first(sp.listingType)}>
            <option value="">Buy or rent</option>
            <option value="sale">For Sale</option>
            <option value="rent">For Rent</option>
          </select>
          <select name="bedrooms" defaultValue={first(sp.bedrooms)}>
            <option value="">Any beds</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}+ beds
              </option>
            ))}
          </select>
          <select name="budget" defaultValue={first(sp.budget)}>
            {BUDGETS.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary">
            Filter
          </button>
          <Link href={development ? '/properties?development=1' : '/properties'} className="btn btn-ghost">
            Reset
          </Link>
        </form>

        <p className="muted">
          {result.totalDocs} {result.totalDocs === 1 ? 'property' : 'properties'} found
        </p>

        {result.docs.length === 0 ? (
          <p>No properties match your search. Try changing the filters.</p>
        ) : (
          <div className="grid grid-4">
            {result.docs.map((p) => (
              <PropertyCard key={p.id} property={p} variant="list" />
            ))}
          </div>
        )}

        {result.totalPages > 1 && (
          <nav className="pagination" aria-label="Pagination">
            {result.hasPrevPage && <Link href={pageHref(page - 1)}>← Previous</Link>}
            <span>
              Page {result.page} of {result.totalPages}
            </span>
            {result.hasNextPage && <Link href={pageHref(page + 1)}>Next →</Link>}
          </nav>
        )}
      </div>
    </>
  )
}
