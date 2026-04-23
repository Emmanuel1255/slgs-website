import Link from 'next/link'
import { NewsCard } from '@/components/news/NewsCard'
import type { NewsPost } from '@/types/directus'

export function LatestNews({ posts }: { posts: NewsPost[] }) {
  return (
    <section className="py-16 border-t border-[var(--border-subtle)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-2">
              Latest News
            </div>
            <h2 className="font-[var(--font-display)] text-[38px] font-bold text-[var(--text-primary)] leading-[1.2]">
              News & Updates
            </h2>
          </div>
          <Link
            href="/news"
            className="text-[13px] font-semibold text-primary-500 hover:underline hidden sm:block"
          >
            View all news →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>

        <div className="mt-6 sm:hidden">
          <Link href="/news" className="text-[13px] font-semibold text-primary-500 hover:underline">
            View all news →
          </Link>
        </div>
      </div>
    </section>
  )
}
