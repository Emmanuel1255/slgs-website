import Link from 'next/link'
import type { Event } from '@/types/directus'

export function EventCard({ event }: { event: Event }) {
  const start  = new Date(event.start_date)
  const day    = start.toLocaleDateString('en-GB', { day: '2-digit' })
  const month  = start.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase()
  const year   = start.getFullYear()
  const time   = start.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  const isPast = start < new Date()

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex items-center gap-5 p-5 bg-[var(--surface-base)] border border-[var(--border-default)] rounded-[var(--radius-xl)] hover:border-primary-300 hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Date block */}
      <div className={[
        'flex-shrink-0 w-[56px] flex flex-col items-center justify-center rounded-[var(--radius-md)] py-2.5 border',
        isPast
          ? 'bg-[var(--surface-sunken)] border-[var(--border-default)] text-[var(--text-muted)]'
          : 'bg-primary-500 border-primary-600 text-white',
      ].join(' ')}>
        <span className="text-[22px] font-black font-[var(--font-display)] leading-none">{day}</span>
        <span className="text-[9px] font-bold tracking-widest mt-0.5">{month}</span>
        <span className="text-[9px] font-medium opacity-70 mt-0.5">{year}</span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="text-[15px] font-semibold text-[var(--text-primary)] leading-snug line-clamp-2 group-hover:text-primary-600 transition-colors mb-1.5">
          {event.title}
        </h3>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[var(--text-muted)]">
          {event.location && (
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              {event.location}
            </span>
          )}
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"/><path strokeLinecap="round" d="M12 6v6l4 2"/>
            </svg>
            {time}
          </span>
          {isPast && (
            <span className="px-1.5 py-0.5 bg-[var(--surface-sunken)] text-[var(--text-muted)] rounded text-[10px] font-medium">Past</span>
          )}
        </div>
      </div>

      {/* Arrow */}
      <svg
        className="flex-shrink-0 w-4 h-4 text-[var(--text-muted)] group-hover:text-primary-500 group-hover:translate-x-0.5 transition-all"
        fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
      </svg>
    </Link>
  )
}
