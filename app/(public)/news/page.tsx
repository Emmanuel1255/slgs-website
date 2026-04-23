import type { Metadata } from 'next'
import { getNewsPosts } from '@/lib/directus'
import { NewsGrid } from '@/components/news/NewsGrid'

export const revalidate = 1800

export const metadata: Metadata = {
  title: 'News',
  description: 'Latest news, announcements, and updates from Sierra Leone Grammar School.',
}

export default async function NewsPage() {
  const posts = await getNewsPosts(12)

  return (
    <div className="max-w-[1100px] mx-auto px-6 py-16">
      <div className="mb-12">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-3">News & Updates</div>
        <h1 className="font-[var(--font-display)] text-[48px] font-bold text-[var(--text-primary)] leading-[1.1] mb-4">
          Latest News
        </h1>
        <p className="text-[17px] text-[var(--text-secondary)] max-w-[520px] leading-[1.65]">
          Stay up to date with announcements, achievements, and stories from SLGS.
        </p>
      </div>
      <NewsGrid posts={posts} />
    </div>
  )
}
