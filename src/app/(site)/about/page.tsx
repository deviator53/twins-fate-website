import Link from 'next/link'
import type { Metadata } from 'next'
import { getSettings } from '@/lib/settings'
import { PageBanner } from '@/components/PageBanner'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'About us' }

export default async function AboutPage() {
  const settings = await getSettings()

  return (
    <>
      <PageBanner
        eyebrow="ABOUT US"
        title="Property decisions with a long-term view."
        subtitle="Real estate, property development and investment."
      />
      <section className="container narrow section">
        <div className="prose">
          <p>
            Twins-Fate Concept Limited combines property development, investment and real estate services to
            create spaces people can live, work and grow in.
          </p>
          <p>
            From residential homes to development opportunities, our approach is centered on thoughtful
            property selection, transparent communication and sustainable value.
          </p>
        </div>

        <div className="stats stats-light">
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

        <p style={{ marginTop: '2rem' }}>
          <Link href="/contact" className="btn btn-primary">
            Request a quote
          </Link>
        </p>
      </section>
    </>
  )
}
