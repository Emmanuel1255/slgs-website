import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getEventBySlug, getAllEventSlugs } from '@/lib/directus'
import { ArticleRenderer } from '@/components/news/ArticleRenderer'
import { Badge } from '@/components/ui/Badge'
import { getImageUrl } from '@/lib/image'

export const revalidate = 0

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const slugs = await getAllEventSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const event = await getEventBySlug(slug)
  if (!event) return {}
  return {
    title: event.title,
    description: event.description?.replace(/<[^>]+>/g, '').slice(0, 160),
    openGraph: { title: event.title, type: 'article' },
  }
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params
  const event = await getEventBySlug(slug)
  if (!event) notFound()

  const start = new Date(event.start_date)
  const end = event.end_date ? new Date(event.end_date) : null
  const now = new Date()
  const isPast = start < now

  const formatDate = (d: Date) =>
    d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  const formatTime = (d: Date) =>
    d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

  return (
    <article className="max-w-[800px] mx-auto px-6 py-16">
      {/* Back */}
      <Link
        href="/events"
        className="inline-flex items-center gap-2 text-[13px] text-[var(--text-muted)] hover:text-primary-500 transition-colors mb-8"
      >
        ← Back to Events
      </Link>

      {/* Status badge */}
      <div className="mb-4">
        <Badge variant={isPast ? 'neutral' : 'primary'}>{isPast ? 'Past Event' : 'Upcoming'}</Badge>
      </div>

      {/* Title */}
      <h1 className="font-[var(--font-display)] text-[38px] md:text-[48px] font-bold text-[var(--text-primary)] leading-[1.1] mb-6">
        {event.title}
      </h1>

      {/* Meta */}
      <div className="flex flex-col gap-3 mb-8 p-5 rounded-[var(--radius-xl)] bg-[var(--surface-raised)] border border-[var(--border-subtle)]">
        {/* Date */}
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary-500">
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <p className="text-[14px] font-semibold text-[var(--text-primary)]">{formatDate(start)}</p>
            {end && end.toDateString() !== start.toDateString() && (
              <p className="text-[13px] text-[var(--text-muted)]">to {formatDate(end)}</p>
            )}
            <p className="text-[13px] text-[var(--text-muted)]">
              {formatTime(start)}{end ? ` – ${formatTime(end)}` : ''}
            </p>
          </div>
        </div>

        {/* Location */}
        {event.location && (
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary-500">
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-[14px] text-[var(--text-secondary)]">{event.location}</p>
          </div>
        )}
      </div>

      {/* Cover image */}
      {event.cover_image && (
        <div className="relative w-full h-[400px] rounded-[var(--radius-xl)] overflow-hidden mb-10">
          <Image
            src={getImageUrl(event.cover_image, { width: 1200, height: 600, fit: 'cover' })}
            alt={event.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Body */}
      {event.description && <ArticleRenderer html={event.description} />}

      {/* Footer */}
      <div className="mt-12 pt-8 border-t border-[var(--border-subtle)]">
        <Link href="/events" className="text-[13px] font-semibold text-primary-500 hover:underline">
          ← Back to all events
        </Link>
      </div>
    </article>
  )
}
