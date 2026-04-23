import Link from 'next/link'
import { NewsCard } from '@/components/news/NewsCard'
import type { NewsPost } from '@/types/directus'

export function LatestNews({ posts }: { posts: NewsPost[] }) {
  if (posts.length === 0) return null

  return (
    <section className="py-24 bg-[var(--bg-subtle)] border-t border-[var(--border-default)]">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Section header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-500 mb-3">
              Latest News
            </p>
            <h2 className="font-[var(--font-display)] font-black leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]"
              style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}>
              News & Updates
            </h2>
          </div>
          <Link
            href="/news"
            className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-muted)] hover:text-primary-500 transition-colors group"
          >
            All news
            <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post) => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Link href="/news" className="text-[13px] font-semibold text-primary-500 hover:underline">
            View all news →
          </Link>
        </div>
      </div>
    </section>
  )
}
