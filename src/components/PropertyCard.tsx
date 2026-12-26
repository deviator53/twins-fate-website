import Link from 'next/link'
import type { Property } from '@/payload-types'
import { availabilityLabel, formatPrice, imageUrl, locationLabel, metaItems } from '@/lib/format'

/**
 * variant="featured": the 3-up cards on the homepage (price left, beds/baths right).
 * variant="list":     the 4-up cards and search results (meta row under a divider).
 */
export function PropertyCard({
  property,
  variant = 'list',
}: {
  property: Property
  variant?: 'featured' | 'list'
}) {
  const cover = imageUrl(property.gallery?.[0]?.image, 'card')
  const meta = metaItems(property)
  const closed = property.availability !== 'available'

  if (variant === 'featured') {
    return (
      <Link
        href={`/properties/${property.slug}`}
        className="flex flex-col bg-card rounded-card p-3.5 pb-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
      >
        <div className="relative aspect-[16/10.5] overflow-hidden rounded-xl bg-line">
          {cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cover}
              alt={property.title}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-muted text-sm bg-gradient-to-br from-[#dcebf7] to-[#eef5fb]">
              Photo coming soon
            </div>
          )}
          <span className="absolute top-3.5 left-3.5 bg-blue text-white text-[0.58rem] font-bold tracking-wider px-3.5 py-1.5 rounded-full">
            {property.listingType === 'rent' ? 'FOR RENT' : 'FOR SALE'}
          </span>
          {closed && (
            <span className="absolute top-3.5 right-3.5 bg-navy text-white text-[0.58rem] font-bold tracking-wider px-3.5 py-1.5 rounded-full">
              {availabilityLabel[property.availability].toUpperCase()}
            </span>
          )}
        </div>

        <div className="pt-4 px-2">
          <h3 className="text-base font-bold mb-0.5 leading-tight">{property.title}</h3>
          <p className="text-muted text-[0.8rem] mb-3">{locationLabel(property)}</p>
          <div className="flex justify-between items-baseline gap-2">
            <p className="text-blue font-bold text-[0.95rem] m-0">{formatPrice(property)}</p>
            <p className="text-muted text-[0.72rem] m-0 whitespace-nowrap">
              {meta.slice(0, 2).join('  •  ')}
            </p>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={`/properties/${property.slug}`}
      className="flex flex-col bg-white rounded-card p-3 pb-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3.2] overflow-hidden rounded-xl bg-line">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            alt={property.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-muted text-sm bg-gradient-to-br from-[#dcebf7] to-[#eef5fb]">
            Photo coming soon
          </div>
        )}
        {closed && (
          <span className="absolute top-3.5 right-3.5 bg-navy text-white text-[0.58rem] font-bold tracking-wider px-3.5 py-1.5 rounded-full">
            {availabilityLabel[property.availability].toUpperCase()}
          </span>
        )}
      </div>

      <div className="pt-4 px-1.5">
        <h3 className="text-base font-bold mb-0.5 leading-tight">{property.title}</h3>
        <p className="text-muted text-[0.8rem] mb-3">{locationLabel(property)}</p>
        <p className="text-blue font-bold text-[0.95rem] pb-3 border-b border-line m-0">
          {formatPrice(property)}
        </p>
        {meta.length > 0 && (
          <p className="text-muted text-[0.7rem] mt-3 mb-0">{meta.join('  •  ')}</p>
        )}
      </div>
    </Link>
  )
}
