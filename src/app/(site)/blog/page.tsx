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
      <div className="container mx-auto px-6 py-14">
        {result.docs.length === 0 ? (
          <p className="text-center text-gray-600">No articles yet. Check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {result.docs.map((post) => {
              const img = imageUrl(post.heroImage, 'card')
              return (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="flex flex-col bg-white rounded-card p-3 pb-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3.2] overflow-hidden rounded-xl bg-line mb-4">
                    {img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={img}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-muted text-sm bg-gradient-to-br from-[#dcebf7] to-[#eef5fb]">
                        Twins-Fate
                      </div>
                    )}
                  </div>
                  <div className="px-1.5">
                    <p className="text-muted text-xs mb-2">
                      {post.category ? categoryLabel[post.category] : ''} ·{' '}
                      {formatDate(post.publishedAt)}
                    </p>
                    <h3 className="text-base font-bold mb-2 leading-tight">{post.title}</h3>
                    <p className="text-muted text-sm line-clamp-3">{post.excerpt}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        )}

        {result.totalPages > 1 && (
          <nav className="flex gap-5 justify-center items-center mt-10" aria-label="Pagination">
            {result.hasPrevPage && (
              <Link
                href={`/blog?page=${page - 1}`}
                className="text-blue font-semibold hover:underline"
              >
                ← Newer
              </Link>
            )}
            <span className="text-gray-600">
              Page {result.page} of {result.totalPages}
            </span>
            {result.hasNextPage && (
              <Link
                href={`/blog?page=${page + 1}`}
                className="text-blue font-semibold hover:underline"
              >
                Older →
              </Link>
            )}
          </nav>
        )}
      </div>
    </>
  )
}
