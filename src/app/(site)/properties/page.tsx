import Link from 'next/link'
import type { Metadata } from 'next'
import { getClient } from '@/lib/payload'
import { getCities } from '@/lib/settings'
import { BUDGETS, SEGMENTS, buildPropertyWhere, first, type SearchParams } from '@/lib/search'
import { PropertyCard } from '@/components/PropertyCard'
import { PageBanner } from '@/components/PageBanner'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Properties' }

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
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

      <div className="container mx-auto px-6 py-14">
        <form
          method="get"
          className="grid grid-cols-[1.4fr_repeat(5,1fr)_auto_auto] gap-2.5 mb-5 items-stretch max-lg:grid-cols-3 max-md:grid-cols-2"
        >
          {development && <input type="hidden" name="development" value="1" />}
          <input
            name="q"
            defaultValue={first(sp.q)}
            placeholder="Keyword or area"
            className="text-[0.95rem] p-3 border border-line rounded-lg bg-white text-navy"
          />
          <select
            name="city"
            defaultValue={first(sp.city)}
            className="text-[0.95rem] p-3 border border-line rounded-lg bg-white text-navy"
          >
            <option value="">All locations</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            name="segment"
            defaultValue={first(sp.segment)}
            className="text-[0.95rem] p-3 border border-line rounded-lg bg-white text-navy"
          >
            <option value="">All types</option>
            {Object.entries(SEGMENTS).map(([value, s]) => (
              <option key={value} value={value}>
                {s.label}
              </option>
            ))}
          </select>
          <select
            name="listingType"
            defaultValue={first(sp.listingType)}
            className="text-[0.95rem] p-3 border border-line rounded-lg bg-white text-navy"
          >
            <option value="">Buy or rent</option>
            <option value="sale">For Sale</option>
            <option value="rent">For Rent</option>
          </select>
          <select
            name="bedrooms"
            defaultValue={first(sp.bedrooms)}
            className="text-[0.95rem] p-3 border border-line rounded-lg bg-white text-navy"
          >
            <option value="">Any beds</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}+ beds
              </option>
            ))}
          </select>
          <select
            name="budget"
            defaultValue={first(sp.budget)}
            className="text-[0.95rem] p-3 border border-line rounded-lg bg-white text-navy"
          >
            {BUDGETS.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="bg-blue hover:bg-blue-dark text-white text-xs font-bold tracking-wider uppercase px-7 py-3 rounded-lg transition-all hover:-translate-y-0.5"
          >
            Filter
          </button>
          <Link
            href={development ? '/properties?development=1' : '/properties'}
            className="bg-transparent text-navy border border-line hover:bg-sky-bg text-xs font-bold tracking-wider uppercase px-7 py-3 rounded-lg transition-all hover:-translate-y-0.5 text-center"
          >
            Reset
          </Link>
        </form>

        <p className="text-muted">
          {result.totalDocs} {result.totalDocs === 1 ? 'property' : 'properties'} found
        </p>

        {result.docs.length === 0 ? (
          <p>No properties match your search. Try changing the filters.</p>
        ) : (
          <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
            {result.docs.map((p) => (
              <PropertyCard key={p.id} property={p} variant="list" />
            ))}
          </div>
        )}

        {result.totalPages > 1 && (
          <nav className="flex gap-5 justify-center items-center mt-10" aria-label="Pagination">
            {result.hasPrevPage && (
              <Link href={pageHref(page - 1)} className="text-blue font-semibold hover:underline">
                ← Previous
              </Link>
            )}
            <span>
              Page {result.page} of {result.totalPages}
            </span>
            {result.hasNextPage && (
              <Link href={pageHref(page + 1)} className="text-blue font-semibold hover:underline">
                Next →
              </Link>
            )}
          </nav>
        )}
      </div>
    </>
  )
}
