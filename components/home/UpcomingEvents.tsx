import Link from 'next/link'
import { EventCard } from '@/components/events/EventCard'
import type { Event } from '@/types/directus'

export function UpcomingEvents({ events }: { events: Event[] }) {
  return (
    <section className="py-24 border-t border-[var(--border-default)]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-16 items-start">

          {/* Left — heading */}
          <div className="lg:sticky lg:top-[90px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-500 mb-3">
              What's On
            </p>
            <h2 className="font-[var(--font-display)] font-black leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)] mb-6"
              style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}>
              Upcoming<br />Events
            </h2>
            <p className="text-[15px] text-[var(--text-secondary)] leading-[1.7] max-w-[340px] mb-8">
              Ceremonies, open days, sports competitions, and community gatherings at SLGS.
            </p>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)] hover:text-primary-500 transition-colors group"
            >
              View full calendar
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </Link>
          </div>

          {/* Right — cards */}
          <div>
            {events.length === 0 ? (
              <p className="text-[15px] text-[var(--text-muted)]">No upcoming events right now. Check back soon.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
