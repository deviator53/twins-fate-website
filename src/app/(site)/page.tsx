import Link from 'next/link'
import { getClient } from '@/lib/payload'
import { getCities, getSettings } from '@/lib/settings'
import { imageUrl } from '@/lib/format'
import { BUDGETS, SEGMENTS, first, type SearchParams } from '@/lib/search'
import { PropertyCard } from '@/components/PropertyCard'
import { HeroCarousel } from '@/components/HeroCarousel'

export const dynamic = 'force-dynamic'

export default async function HomePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams
  const showDevelopments = first(sp.tab) === 'development'

  const payload = await getClient()
  const [settings, cities, featured, list] = await Promise.all([
    getSettings(),
    getCities(),
    payload.find({
      collection: 'properties',
      where: {
        _status: { equals: 'published' },
        featured: { equals: true },
        availability: { equals: 'available' },
      },
      sort: '-createdAt',
      limit: 3,
      depth: 1,
    }),
    payload.find({
      collection: 'properties',
      where: showDevelopments
        ? { _status: { equals: 'published' }, newDevelopment: { equals: true } }
        : {
            _status: { equals: 'published' },
            newDevelopment: { not_equals: true },
            listingType: { equals: 'sale' },
          },
      sort: '-createdAt',
      limit: 4,
      depth: 1,
    }),
  ])

  const devImg = imageUrl(settings.developmentImage, 'hero')

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden m-0 text-white bg-gradient-to-br from-[#3cbcf2] via-[#66cffb] to-[#96dfff] min-h-[680px]">
        <HeroCarousel />
        <div className="relative z-10 pt-[9.6rem] px-14 pb-14 max-w-[800px] max-md:pt-48 max-md:px-7">
          <p className="text-[0.72rem] font-bold tracking-wider text-blue mb-2.5 uppercase">
            TWINS-FATE CONCEPT LIMITED
          </p>
          <h1 className="text-white mb-4 text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold leading-tight tracking-tight">
            Find a place to
            <br />
            build your future.
          </h1>
          <p className="text-[1.05rem] text-blue max-w-[470px] mb-6">
            Discover quality homes, land and development opportunities designed for modern living
            and long-term value.
          </p>
          <Link
            href="/properties"
            className="inline-block bg-blue hover:bg-blue-dark text-white text-xs font-bold tracking-wider uppercase px-7 py-4 rounded-lg transition-all hover:-translate-y-0.5"
          >
            Explore properties
          </Link>

          <form
            action="/properties"
            className="bg-white text-navy rounded-2xl p-7 mt-10 w-full max-w-[660px] shadow-2xl"
          >
            <h2 className="text-[1.05rem] mb-1 font-bold">Find your perfect property</h2>
            <p className="text-muted text-sm mb-4">
              Search homes, land and commercial opportunities.
            </p>
            <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1.05fr)_minmax(0,1.05fr)_auto] gap-2.5 items-stretch max-md:grid-cols-1">
              <label className="bg-sky-bg rounded-lg p-2.5 grid gap-0.5">
                <span className="text-[0.6rem] font-bold tracking-wider uppercase text-blue">
                  Location
                </span>
                <select
                  name="city"
                  defaultValue=""
                  className="border-0 bg-transparent p-0 font-bold text-sm outline-offset-4 text-ellipsis"
                >
                  <option value="">All locations</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="bg-sky-bg rounded-lg p-2.5 grid gap-0.5">
                <span className="text-[0.6rem] font-bold tracking-wider uppercase text-blue">
                  Property type
                </span>
                <select
                  name="segment"
                  defaultValue=""
                  className="border-0 bg-transparent p-0 font-bold text-sm outline-offset-4 text-ellipsis"
                >
                  <option value="">All types</option>
                  {Object.entries(SEGMENTS).map(([value, s]) => (
                    <option key={value} value={value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="bg-sky-bg rounded-lg p-2.5 grid gap-0.5">
                <span className="text-[0.6rem] font-bold tracking-wider uppercase text-blue">
                  Budget
                </span>
                <select
                  name="budget"
                  defaultValue=""
                  className="border-0 bg-transparent p-0 font-bold text-sm outline-offset-4 text-ellipsis"
                >
                  {BUDGETS.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="bg-sky hover:bg-sky-dark text-white text-xs font-bold tracking-wider uppercase px-5 rounded-lg transition-all hover:-translate-y-0.5"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FEATURED */}
      <section className="py-14 container mx-auto px-6">
        <div className="flex justify-between items-end mb-5 gap-4">
          <div>
            <p className="text-[0.72rem] font-bold tracking-wider text-blue mb-2.5 uppercase">
              NEW LISTINGS
            </p>
            <h2 className="m-0 text-[clamp(1.6rem,3vw,2.1rem)] font-bold leading-tight tracking-tight">
              Featured properties
            </h2>
          </div>
          <Link href="/properties" className="text-blue font-semibold text-sm hover:underline">
            View all →
          </Link>
        </div>
        {featured.docs.length === 0 ? (
          <p className="text-muted">
            No featured properties yet. Tick "Featured" on a published property in the admin panel.
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
            {featured.docs.map((p) => (
              <PropertyCard key={p.id} property={p} variant="featured" />
            ))}
          </div>
        )}
      </section>

      {/* AVAILABLE PROPERTIES (tabs) */}
      <section className="w-full bg-sky-bg">
        <div className="container mx-auto px-6 py-14">
          <p className="text-[0.72rem] font-bold tracking-wider text-blue mb-2.5 uppercase">
            PROPERTY LIST
          </p>
          <h2 className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold leading-tight tracking-tight">
            Explore available properties
          </h2>
          <div className="flex gap-2.5 my-2 mb-6 flex-wrap">
            <Link
              href="/"
              className={`bg-white text-navy text-[0.68rem] font-bold tracking-wider uppercase px-5 py-3 rounded-full ${
                !showDevelopments ? 'bg-blue text-white' : ''
              }`}
            >
              Buy property
            </Link>
            <Link
              href="/?tab=development"
              className={`bg-white text-navy text-[0.68rem] font-bold tracking-wider uppercase px-5 py-3 rounded-full ${
                showDevelopments ? 'bg-blue text-white' : ''
              }`}
            >
              New development
            </Link>
          </div>
          {list.docs.length === 0 ? (
            <p className="text-muted">Nothing here yet. Check back soon.</p>
          ) : (
            <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
              {list.docs.map((p) => (
                <PropertyCard key={p.id} property={p} variant="list" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* DEVELOPMENT */}
      <section className="w-full bg-navy text-white py-16">
        <div className="container mx-auto px-6 grid grid-cols-2 gap-12 items-center max-lg:grid-cols-1">
          <div>
            <p className="text-[0.72rem] font-bold tracking-wider text-sky mb-2.5 uppercase">
              PROPERTY DEVELOPMENT
            </p>
            <h2 className="text-white mb-4 text-[clamp(1.8rem,3.4vw,2.4rem)] font-bold leading-tight tracking-tight">
              Building communities with
              <br />
              purpose.
            </h2>
            <p className="text-[#c4d0df] max-w-[470px] mb-6">
              Twins-Fate Concept Limited combines property development, investment and real estate
              services to create spaces people can live, work and grow in.
            </p>
            <Link
              href="/properties?development=1"
              className="inline-block bg-sky hover:bg-sky-dark text-white text-xs font-bold tracking-wider uppercase px-7 py-4 rounded-lg transition-all hover:-translate-y-0.5"
            >
              Our developments
            </Link>
          </div>
          <div>
            {devImg ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={devImg}
                alt="Our developments"
                className="w-full aspect-[16/10] object-cover rounded-2xl"
              />
            ) : (
              <div className="w-full aspect-[16/10] rounded-2xl grid place-items-center text-[#7d90a6] text-sm text-center p-4 bg-white/[0.07] border border-dashed border-white/25">
                Add a photo in Admin → Site Settings
              </div>
            )}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-14 container mx-auto px-6">
        <div className="grid grid-cols-2 gap-12 items-center max-lg:grid-cols-1">
          <div>
            <p className="text-[0.72rem] font-bold tracking-wider text-blue mb-2.5 uppercase">
              WHY TWINS-FATE
            </p>
            <h2 className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold leading-tight tracking-tight">
              Property decisions with a long-
              <br />
              term view.
            </h2>
            <p className="text-muted">
              From residential homes to development opportunities, our approach is centered on
              thoughtful property selection, transparent communication and sustainable value.
            </p>
          </div>
          <div>
            <div className="grid grid-cols-4 gap-4 mb-6 max-md:grid-cols-2">
              {settings.stats.map((s) => (
                <div key={s.id ?? s.label}>
                  <strong className="block text-[1.7rem] font-extrabold text-blue leading-tight">
                    {s.value}
                  </strong>
                  <span className="text-[0.7rem] text-muted">{s.label}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3.5 max-md:grid-cols-1">
              <div className="bg-card rounded-xl p-4 pb-5">
                <strong className="block text-sm mb-0.5">Residential</strong>
                <span className="text-[0.72rem] text-muted leading-relaxed block">
                  Homes and apartments for modern living
                </span>
              </div>
              <div className="bg-card rounded-xl p-4 pb-5">
                <strong className="block text-sm mb-0.5">Land &amp; Development</strong>
                <span className="text-[0.72rem] text-muted leading-relaxed block">
                  Strategic land and development opportunities
                </span>
              </div>
              <div className="bg-card rounded-xl p-4 pb-5">
                <strong className="block text-sm mb-0.5">Commercial</strong>
                <span className="text-[0.72rem] text-muted leading-relaxed block">
                  Spaces for business, retail and investment
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
