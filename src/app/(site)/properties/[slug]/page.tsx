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
    .map((g) => ({
      full: imageUrl(g.image, 'hero'),
      thumb: imageUrl(g.image, 'thumbnail'),
      id: g.id,
    }))
    .filter((i) => i.full)

  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP
  const waText = encodeURIComponent(`Hello, I am interested in "${property.title}".`)
  const beds = bedsLabel(property)

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-purple-700 via-purple-600 to-purple-500 py-20">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
        </div>
        <div className="relative container mx-auto px-6 text-center">
          <p className="text-white/80 text-sm font-light italic mb-2">Webflow</p>
          <h1 className="text-white text-4xl md:text-5xl font-serif italic mb-4">
            Property Details page
          </h1>
          <div className="w-32 h-px bg-white/40 mx-auto" />
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Property Details */}
          <div className="lg:col-span-2">
            {/* Gallery */}
            <div className="mb-8">
              {images.length > 0 ? (
                <div className="space-y-4">
                  {/* Main Image */}
                  <div className="rounded-2xl overflow-hidden shadow-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={images[0].full!}
                      alt={property.title}
                      className="w-full h-[400px] object-cover"
                    />
                  </div>
                  {/* Thumbnail Grid */}
                  {images.length > 1 && (
                    <div className="grid grid-cols-2 gap-4">
                      {images.slice(1, 3).map((img) => (
                        <a
                          key={img.id ?? img.full}
                          href={img.full!}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={img.thumb ?? img.full!}
                            alt=""
                            loading="lazy"
                            className="w-full h-48 object-cover"
                          />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="w-full h-96 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-400">
                  Photos coming soon
                </div>
              )}
            </div>

            {/* Property Title & Info */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-navy mb-2">{property.title}</h2>
              <p className="text-gray-600 italic mb-4">
                {property.address || [property.city, property.state].filter(Boolean).join(', ')}
              </p>

              {/* Price and Quick Facts */}
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-3xl font-bold text-navy">{formatPrice(property)}</p>
                    <p className="text-sm text-gray-600">
                      {[property.address, locationLabel(property)].filter(Boolean).join(', ')}
                    </p>
                  </div>
                </div>

                {/* Amenities Icons */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {beds && (
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-600">🛏️</span>
                      <span>{beds}</span>
                    </div>
                  )}
                  {property.bathrooms != null && (
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-600">🚿</span>
                      <span>{property.bathrooms} Bath</span>
                    </div>
                  )}
                  {property.areaSqm != null && (
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-600">📐</span>
                      <span>{property.areaSqm} sq</span>
                    </div>
                  )}
                  {property.parking != null && (
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-600">🚗</span>
                      <span>Jacuzzi</span>
                    </div>
                  )}
                </div>

                {/* Additional Features */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-600">🌐</span>
                    <span>Internet</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-600">🚗</span>
                    <span>Garage</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-600">🏊</span>
                    <span>Pool</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-600">🧺</span>
                    <span>Laundry</span>
                  </div>
                </div>
              </div>
            </div>

            {/* About Property */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-gray-400">📍</span>
                <h3 className="text-2xl font-bold text-navy">About property</h3>
              </div>
              <p className="text-gray-600 mb-4">
                {[property.city, property.state].filter(Boolean).join(', ')}
              </p>
              <div className="prose prose-gray max-w-none text-gray-700">
                <RichText data={property.description} />
              </div>
            </div>

            {/* Property Details List */}
            {property.features && property.features.length > 0 && (
              <div className="space-y-4">
                {property.features.slice(0, 3).map((f, i) => (
                  <div key={f.id ?? f.label} className="border-l-4 border-gray-200 pl-4">
                    <h4 className="font-bold text-navy mb-1">
                      {i === 0 && 'Title Assurance Deed: '}
                      {i === 1 && 'Transfer Deed: '}
                      {i === 2 && 'Property Grant Deed: '}
                    </h4>
                    <p className="text-sm text-gray-600">{f.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Schedule Viewing Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h3 className="text-2xl font-bold text-navy mb-4">Schedule a Viewing</h3>
              <p className="text-sm text-gray-600 mb-6">
                Get in touch today to arrange a viewing and discover the perfect blend of elegance
                and convenience in the heart of downtown living.
              </p>

              <InquiryForm
                heading=""
                propertyId={property.id}
                defaultMessage={`I am interested in "${property.title}".`}
              />

              {whatsapp && (
                <a
                  className="block w-full bg-green-600 hover:bg-green-700 text-white text-center font-bold py-3 px-6 rounded-lg transition-colors mt-4"
                  href={`https://wa.me/${whatsapp}?text=${waText}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
