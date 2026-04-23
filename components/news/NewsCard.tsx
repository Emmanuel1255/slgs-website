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
    day: 'numeric', month: 'long', year: 'numeric',
  })

  return (
    <article className="bg-[var(--surface-1)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] overflow-hidden shadow-[var(--shadow-sm)] hover:-translate-y-[3px] hover:shadow-[var(--shadow-lg)] transition-all duration-250">
      {/* Image */}
      <div className="relative w-full h-[180px] bg-gradient-to-br from-primary-500 to-primary-800 flex items-center justify-center">
        {post.cover_image ? (
          <Image
            src={getImageUrl(post.cover_image, { width: 600, height: 360, fit: 'cover' })}
            alt={post.title}
            fill
            className="object-cover"
          />
        ) : (
          <span className="text-5xl opacity-30">📰</span>
        )}
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="mb-2">
          <Badge variant={categoryVariant[post.category] ?? 'neutral'}>{post.category}</Badge>
        </div>
        <h3 className="font-[var(--font-display)] text-[20px] font-bold text-[var(--text-primary)] leading-[1.3] mb-2 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-[13px] text-[var(--text-secondary)] leading-[1.6] line-clamp-3">
          {post.excerpt}
        </p>
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
        <span className="text-[11px] text-[var(--text-muted)]">{date}</span>
        <Link
          href={`/news/${post.slug}`}
          className="text-[11px] font-semibold text-primary-500 hover:underline"
        >
          Read more →
        </Link>
      </div>
    </article>
  )
}
