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

  return (
    <Link href={`/properties/${property.slug}`} className={`pcard pcard-${variant}`}>
      <div className="pcard-media">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={property.title} loading="lazy" />
        ) : (
          <div className="pcard-placeholder">Photo coming soon</div>
        )}
        {variant === 'featured' && (
          <span className="pill">{property.listingType === 'rent' ? 'FOR RENT' : 'FOR SALE'}</span>
        )}
        {closed && <span className="pill pill-status">{availabilityLabel[property.availability].toUpperCase()}</span>}
      </div>

      <div className="pcard-body">
        <h3>{property.title}</h3>
        <p className="pcard-location">{locationLabel(property)}</p>

        {variant === 'featured' ? (
          <div className="pcard-row">
            <p className="pcard-price">{formatPrice(property)}</p>
            <p className="pcard-meta-right">{meta.slice(0, 2).join('  •  ')}</p>
          </div>
        ) : (
          <>
            <p className="pcard-price">{formatPrice(property)}</p>
            {meta.length > 0 && <p className="pcard-meta">{meta.join('  •  ')}</p>}
          </>
        )}
      </div>
    </Link>
  )
}
