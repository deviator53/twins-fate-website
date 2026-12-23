import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { getClient } from '@/lib/payload'
import { categoryLabel, formatDate, imageUrl } from '@/lib/format'
import { PageBanner } from '@/components/PageBanner'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

async function getPost(slug: string) {
  const payload = await getClient()
  const res = await payload.find({
    collection: 'posts',
    // Local API skips access control: filter to published so drafts are never public.
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    limit: 1,
    depth: 2,
  })
  return res.docs[0] ?? null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: 'Article not found' }
  const hero = imageUrl(post.heroImage, 'hero')
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: hero ? [hero] : undefined },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const hero = imageUrl(post.heroImage, 'hero')
  const author = typeof post.author === 'object' && post.author ? post.author.name : null

  return (
    <>
      <PageBanner
        eyebrow={post.category ? categoryLabel[post.category].toUpperCase() : 'BLOG'}
        title={post.title}
        subtitle={[formatDate(post.publishedAt), author ? `By ${author}` : null].filter(Boolean).join(' · ')}
      />
      <article className="container narrow section">
        {hero && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={hero} alt={post.title} className="post-hero" />
        )}
        <div className="prose">
          <RichText data={post.content} />
        </div>
        <p style={{ marginTop: '2rem' }}>
          <Link href="/blog" className="link-arrow">
            ← All articles
          </Link>
        </p>
      </article>
    </>
  )
}
