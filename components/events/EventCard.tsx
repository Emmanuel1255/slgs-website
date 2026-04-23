import Link from 'next/link'
import type { Event } from '@/types/directus'

export function EventCard({ event }: { event: Event }) {
  const start = new Date(event.start_date)
  const day   = start.toLocaleDateString('en-GB', { day: '2-digit' })
  const month = start.toLocaleDateString('en-GB', { month: 'short' })
  const year  = start.toLocaleDateString('en-GB', { year: 'numeric' })
  const time  = start.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  const isPast = start < new Date()

  return (
    <article className="flex gap-5 p-5 bg-[var(--surface-1)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] hover:border-primary-500 hover:shadow-[var(--shadow-md)] transition-all duration-250">
      {/* Date block */}
      <div className="flex-shrink-0 w-14 h-14 rounded-[var(--radius-md)] bg-primary-500 flex flex-col items-center justify-center text-white">
        <span className="text-[20px] font-black font-[var(--font-display)] leading-none">{day}</span>
        <span className="text-[10px] font-semibold uppercase tracking-wide">{month}</span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          {isPast && (
            <span className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)] bg-[var(--surface-3)] px-2 py-0.5 rounded-full">
              Past
            </span>
          )}
          <span className="text-[11px] text-[var(--text-muted)]">{year}</span>
        </div>
        <h3 className="font-semibold text-[15px] text-[var(--text-primary)] leading-snug line-clamp-2 mb-1">
          {event.title}
        </h3>
        <div className="flex flex-wrap gap-3 text-[12px] text-[var(--text-muted)]">
          {event.location && <span>📍 {event.location}</span>}
          <span>🕐 {time}</span>
        </div>
      </div>

      {/* Arrow */}
      <Link
        href={`/events/${event.slug}`}
        className="flex-shrink-0 self-center text-primary-500 hover:text-primary-600 text-lg"
        aria-label={`View details for ${event.title}`}
      >
        →
      </Link>
    </article>
  )
}
