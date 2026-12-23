import Link from 'next/link'
import type { Metadata } from 'next'
import { getClient } from '@/lib/payload'
import { categoryLabel, formatDate, imageUrl } from '@/lib/format'
import { PageBanner } from '@/components/PageBanner'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Blog' }

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page: pageParam } = await searchParams
  const page = Math.max(1, Number(pageParam) || 1)

  const payload = await getClient()
  const result = await payload.find({
    collection: 'posts',
    where: { _status: { equals: 'published' } },
    sort: '-publishedAt',
    limit: 9,
    page,
    depth: 1,
  })

  return (
    <>
      <PageBanner
        eyebrow="INSIGHTS"
        title="Blog"
        subtitle="Market news, buying guides and tips for renters and investors."
      />
      <div className="container section">
        {result.docs.length === 0 ? (
          <p>No articles yet. Check back soon.</p>
        ) : (
          <div className="grid grid-3">
            {result.docs.map((post) => {
              const img = imageUrl(post.heroImage, 'card')
              return (
                <Link key={post.id} href={`/blog/${post.slug}`} className="pcard pcard-list">
                  <div className="pcard-media">
                    {img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img} alt={post.title} loading="lazy" />
                    ) : (
                      <div className="pcard-placeholder">Twins-Fate</div>
                    )}
                  </div>
                  <div className="pcard-body">
                    <p className="pcard-location">
                      {post.category ? categoryLabel[post.category] : ''} · {formatDate(post.publishedAt)}
                    </p>
                    <h3>{post.title}</h3>
                    <p className="muted small">{post.excerpt}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        )}

        {result.totalPages > 1 && (
          <nav className="pagination" aria-label="Pagination">
            {result.hasPrevPage && <Link href={`/blog?page=${page - 1}`}>← Newer</Link>}
            <span>
              Page {result.page} of {result.totalPages}
            </span>
            {result.hasNextPage && <Link href={`/blog?page=${page + 1}`}>Older →</Link>}
          </nav>
        )}
      </div>
    </>
  )
}
