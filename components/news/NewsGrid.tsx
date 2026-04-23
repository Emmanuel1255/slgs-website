import { NewsCard } from './NewsCard'
import type { NewsPost } from '@/types/directus'

export function NewsGrid({ posts }: { posts: NewsPost[] }) {
  if (posts.length === 0) {
    return (
      <div className="py-20 text-center text-[var(--text-muted)]">
        No news articles published yet. Check back soon.
      </div>
    )
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <NewsCard key={post.id} post={post} />
      ))}
    </div>
  )
}
