import Image from 'next/image'
import Link from 'next/link'
import { getImageUrl } from '@/lib/image'
import { Badge } from '@/components/ui/Badge'
import type { NewsPost } from '@/types/directus'

const categoryVariant: Record<string, 'primary' | 'gold' | 'success' | 'neutral'> = {
  Academic: 'primary',
  Sports:   'gold',
  Events:   'success',
  General:  'neutral',
}

export function NewsCard({ post }: { post: NewsPost }) {
  const date = new Date(post.published_date).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })

  return (
    <article className="group flex flex-col bg-[var(--surface-base)] border border-[var(--border-default)] rounded-[var(--radius-xl)] overflow-hidden hover:border-primary-300 hover:shadow-[var(--shadow-lg)] transition-all duration-200">

      {/* Image */}
      <Link href={`/news/${post.slug}`} className="block relative w-full aspect-[16/9] bg-[var(--surface-sunken)] overflow-hidden flex-shrink-0">
        {post.cover_image ? (
          <Image
            src={getImageUrl(post.cover_image, { width: 640, height: 360, fit: 'cover' })}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100">
            <svg className="w-10 h-10 text-primary-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9" />
            </svg>
          </div>
        )}
        {/* Category pill on image */}
        <div className="absolute top-3 left-3">
          <Badge variant={categoryVariant[post.category] ?? 'neutral'}>{post.category}</Badge>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <p className="text-[11px] font-medium text-[var(--text-muted)] mb-2.5 uppercase tracking-[0.08em]">{date}</p>
        <Link href={`/news/${post.slug}`}>
          <h3 className="font-[var(--font-display)] text-[19px] font-bold text-[var(--text-primary)] leading-[1.3] mb-2.5 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {post.title}
          </h3>
        </Link>
        <p className="text-[13.5px] text-[var(--text-secondary)] leading-[1.65] line-clamp-3 flex-1">
          {post.excerpt}
        </p>

        <Link
          href={`/news/${post.slug}`}
          className="inline-flex items-center gap-1.5 mt-4 text-[13px] font-semibold text-primary-500 hover:text-primary-600 transition-colors"
        >
          Read article
          <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </Link>
      </div>
    </article>
  )
}
