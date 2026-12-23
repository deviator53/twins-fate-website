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

  const heroImg = imageUrl(settings.heroImage, 'hero')
  const devImg = imageUrl(settings.developmentImage, 'hero')

  return (
    <>
      {/* HERO */}
      <section className="hero-frame hero-home">
        <HeroCarousel />
        <div className="hero-content">
          <p className="eyebrow eyebrow-on-sky">TWINS-FATE CONCEPT LIMITED</p>
          <h1>
            Find a place to
            <br />
            build your future.
          </h1>
          <p className="hero-sub">
            Discover quality homes, land and development opportunities designed for modern living
            and long-term value.
          </p>
          <Link href="/properties" className="btn btn-primary">
            Explore properties
          </Link>

          <form action="/properties" className="search-card">
            <h2>Find your perfect property</h2>
            <p className="muted small">Search homes, land and commercial opportunities.</p>
            <div className="search-fields">
              <label className="field">
                <span>Location</span>
                <select name="city" defaultValue="">
                  <option value="">All locations</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Property type</span>
                <select name="segment" defaultValue="">
                  <option value="">All types</option>
                  {Object.entries(SEGMENTS).map(([value, s]) => (
                    <option key={value} value={value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Budget</span>
                <select name="budget" defaultValue="">
                  {BUDGETS.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className="btn btn-sky">
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section container">
        <div className="section-head">
          <div>
            <p className="eyebrow">NEW LISTINGS</p>
            <h2>Featured properties</h2>
          </div>
          <Link href="/properties" className="link-arrow">
            View all →
          </Link>
        </div>
        {featured.docs.length === 0 ? (
          <p className="muted">
            No featured properties yet. Tick “Featured” on a published property in the admin panel.
          </p>
        ) : (
          <div className="grid grid-3">
            {featured.docs.map((p) => (
              <PropertyCard key={p.id} property={p} variant="featured" />
            ))}
          </div>
        )}
      </section>

      {/* AVAILABLE PROPERTIES (tabs) */}
      <section className="band band-sky">
        <div className="container section">
          <p className="eyebrow">PROPERTY LIST</p>
          <h2>Explore available properties</h2>
          <div className="tabs">
            <Link href="/" className={`tab ${showDevelopments ? '' : 'tab-active'}`}>
              Buy property
            </Link>
            <Link
              href="/?tab=development"
              className={`tab ${showDevelopments ? 'tab-active' : ''}`}
            >
              New development
            </Link>
          </div>
          {list.docs.length === 0 ? (
            <p className="muted">Nothing here yet. Check back soon.</p>
          ) : (
            <div className="grid grid-4">
              {list.docs.map((p) => (
                <PropertyCard key={p.id} property={p} variant="list" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* DEVELOPMENT */}
      <section className="band band-navy">
        <div className="container split">
          <div>
            <p className="eyebrow eyebrow-light">PROPERTY DEVELOPMENT</p>
            <h2>
              Building communities with
              <br />
              purpose.
            </h2>
            <p className="on-navy">
              Twins-Fate Concept Limited combines property development, investment and real estate
              services to create spaces people can live, work and grow in.
            </p>
            <Link href="/properties?development=1" className="btn btn-sky">
              Our developments
            </Link>
          </div>
          <div className="split-media">
            {devImg ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={devImg} alt="Our developments" />
            ) : (
              <div className="media-placeholder">Add a photo in Admin → Site Settings</div>
            )}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section container why">
        <div>
          <p className="eyebrow">WHY TWINS-FATE</p>
          <h2>
            Property decisions with a long-
            <br />
            term view.
          </h2>
          <p className="muted">
            From residential homes to development opportunities, our approach is centered on
            thoughtful property selection, transparent communication and sustainable value.
          </p>
        </div>
        <div>
          <div className="stats">
            {settings.stats.map((s) => (
              <div key={s.id ?? s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div className="segments">
            <div>
              <strong>Residential</strong>
              <span>Homes and apartments for modern living</span>
            </div>
            <div>
              <strong>Land &amp; Development</strong>
              <span>Strategic land and development opportunities</span>
            </div>
            <div>
              <strong>Commercial</strong>
              <span>Spaces for business, retail and investment</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
