import Link from 'next/link'
import { EventCard } from '@/components/events/EventCard'
import type { Event } from '@/types/directus'

export function UpcomingEvents({ events }: { events: Event[] }) {
  return (
    <section className="py-16 border-t border-[var(--border-subtle)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-2">
              What's On
            </div>
            <h2 className="font-[var(--font-display)] text-[38px] font-bold text-[var(--text-primary)] leading-[1.2]">
              Upcoming Events
            </h2>
          </div>
          <Link href="/events" className="text-[13px] font-semibold text-primary-500 hover:underline hidden sm:block">
            View all events →
          </Link>
        </div>

        {events.length === 0 ? (
          <p className="text-[var(--text-muted)] text-[15px]">No upcoming events at the moment. Check back soon.</p>
        ) : (
          <div className="flex flex-col gap-4 max-w-[640px]">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
