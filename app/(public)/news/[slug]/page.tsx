import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getNewsPostBySlug, getAllNewsPostSlugs } from '@/lib/directus'
import { ArticleRenderer } from '@/components/news/ArticleRenderer'
import { Badge } from '@/components/ui/Badge'
import { getImageUrl } from '@/lib/image'

export const revalidate = 0 // on-demand only

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const slugs = await getAllNewsPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getNewsPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: 'article' },
  }
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params
  const post = await getNewsPostBySlug(slug)
  if (!post) notFound()

  const date = new Date(post.published_date).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  })

  return (
    <article className="max-w-[800px] mx-auto px-6 py-16">
      {/* Back */}
      <Link href="/news" className="inline-flex items-center gap-2 text-[13px] text-[var(--text-muted)] hover:text-primary-500 transition-colors mb-8">
        ← Back to News
      </Link>

      {/* Category + date */}
      <div className="flex items-center gap-3 mb-4">
        <Badge variant="primary">{post.category}</Badge>
        <span className="text-[13px] text-[var(--text-muted)]">{date}</span>
      </div>

      {/* Title */}
      <h1 className="font-[var(--font-display)] text-[38px] md:text-[48px] font-bold text-[var(--text-primary)] leading-[1.1] mb-6">
        {post.title}
      </h1>

      {/* Excerpt */}
      <p className="text-[17px] text-[var(--text-secondary)] leading-[1.65] mb-8 border-l-4 border-primary-500 pl-5">
        {post.excerpt}
      </p>

      {/* Cover image */}
      {post.cover_image && (
        <div className="relative w-full h-[400px] rounded-[var(--radius-xl)] overflow-hidden mb-10">
          <Image
            src={getImageUrl(post.cover_image, { width: 1200, height: 600, fit: 'cover' })}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Body */}
      <ArticleRenderer html={post.content} />

      {/* Footer */}
      <div className="mt-12 pt-8 border-t border-[var(--border-subtle)] flex items-center justify-between flex-wrap gap-4">
        <Link href="/news" className="text-[13px] font-semibold text-primary-500 hover:underline">
          ← Back to all news
        </Link>
        <span className="text-[13px] text-[var(--text-muted)]">Published {date}</span>
      </div>
    </article>
  )
}
