import { EventCard } from './EventCard'
import type { Event } from '@/types/directus'

export function EventsList({ events }: { events: Event[] }) {
  const now = new Date()
  const upcoming = events.filter((e) => new Date(e.start_date) >= now)
  const past     = events.filter((e) => new Date(e.start_date) < now)

  if (events.length === 0) {
    return <p className="py-20 text-center text-[var(--text-muted)]">No events at the moment. Check back soon.</p>
  }

  return (
    <div className="space-y-12">
      {upcoming.length > 0 && (
        <div>
          <h2 className="font-[var(--font-display)] text-[24px] font-bold text-[var(--text-primary)] mb-5">
            Upcoming Events
          </h2>
          <div className="flex flex-col gap-4">
            {upcoming.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        </div>
      )}
      {past.length > 0 && (
        <div>
          <h2 className="font-[var(--font-display)] text-[24px] font-bold text-[var(--text-muted)] mb-5">
            Past Events
          </h2>
          <div className="flex flex-col gap-4 opacity-70">
            {past.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        </div>
      )}
    </div>
  )
}
