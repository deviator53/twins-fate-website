import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { getClient } from '@/lib/payload'
import {
  availabilityLabel,
  bedsLabel,
  formatPrice,
  imageUrl,
  locationLabel,
  typeLabel,
} from '@/lib/format'
import { InquiryForm } from '@/components/InquiryForm'
import { PageBanner } from '@/components/PageBanner'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

async function getProperty(slug: string) {
  const payload = await getClient()
  const res = await payload.find({
    collection: 'properties',
    // Local API skips access control: filter to published so drafts are never public.
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    limit: 1,
    depth: 2,
  })
  return res.docs[0] ?? null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const property = await getProperty(slug)
  if (!property) return { title: 'Property not found' }
  const cover = imageUrl(property.gallery?.[0]?.image, 'hero')
  return {
    title: property.title,
    description: `${property.title} in ${locationLabel(property)}, ${property.state}. ${formatPrice(property)}.`,
    openGraph: cover ? { images: [cover] } : undefined,
  }
}

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params
  const property = await getProperty(slug)
  if (!property) notFound()

  const images = (property.gallery ?? [])
    .map((g) => ({ full: imageUrl(g.image, 'hero'), thumb: imageUrl(g.image, 'thumbnail'), id: g.id }))
    .filter((i) => i.full)

  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP
  const waText = encodeURIComponent(`Hello, I am interested in "${property.title}".`)
  const beds = bedsLabel(property)

  return (
    <>
      <PageBanner
        eyebrow={property.listingType === 'rent' ? 'FOR RENT' : 'FOR SALE'}
        title={property.title}
        subtitle={[property.address, locationLabel(property), property.state].filter(Boolean).join(', ')}
      />

      <div className="container section">
        <div className="property-layout">
          <div>
            {images.length > 0 ? (
              <div className="gallery">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={images[0].full!} alt={property.title} className="gallery-main" />
                {images.length > 1 && (
                  <div className="gallery-thumbs">
                    {images.slice(1).map((img) => (
                      <a key={img.id ?? img.full} href={img.full!} target="_blank" rel="noreferrer">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img.thumb ?? img.full!} alt="" loading="lazy" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="media-placeholder tall">Photos coming soon</div>
            )}

            <ul className="facts">
              <li>
                <strong>{typeLabel[property.propertyType]}</strong>
                <span>Type</span>
              </li>
              {beds && (
                <li>
                  <strong>{beds.replace(/ Beds?$/, '')}</strong>
                  <span>Bedrooms</span>
                </li>
              )}
              {property.bathrooms != null && (
                <li>
                  <strong>{property.bathrooms}</strong>
                  <span>Bathrooms</span>
                </li>
              )}
              {property.toilets != null && (
                <li>
                  <strong>{property.toilets}</strong>
                  <span>Toilets</span>
                </li>
              )}
              {property.parking != null && (
                <li>
                  <strong>{property.parking}</strong>
                  <span>Parking</span>
                </li>
              )}
              {property.areaSqm != null && (
                <li>
                  <strong>{property.areaSqm}</strong>
                  <span>sqm</span>
                </li>
              )}
            </ul>

            <h2>About this property</h2>
            <div className="prose">
              <RichText data={property.description} />
            </div>

            {property.features && property.features.length > 0 && (
              <>
                <h2>Features</h2>
                <ul className="features">
                  {property.features.map((f) => (
                    <li key={f.id ?? f.label}>{f.label}</li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="sidebar">
            <p className="pcard-price big">{formatPrice(property)}</p>
            <p className="muted small">{availabilityLabel[property.availability]}</p>
            {whatsapp && (
              <a
                className="btn btn-whatsapp"
                href={`https://wa.me/${whatsapp}?text=${waText}`}
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
            )}
            <InquiryForm
              heading="Enquire about this property"
              propertyId={property.id}
              defaultMessage={`I am interested in "${property.title}".`}
            />
          </aside>
        </div>
      </div>
    </>
  )
}
