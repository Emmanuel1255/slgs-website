import type { Metadata } from 'next'
import { getEvents } from '@/lib/directus'
import { EventsList } from '@/components/events/EventsList'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Events',
  description: 'Upcoming and past events at Sierra Leone Grammar School.',
}

export default async function EventsPage() {
  const events = await getEvents()
  return (
    <div className="max-w-[1100px] mx-auto px-6 py-16">
      <div className="mb-12">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-3">What's On</div>
        <h1 className="font-[var(--font-display)] text-[48px] font-bold text-[var(--text-primary)] leading-[1.1] mb-4">
          Events
        </h1>
        <p className="text-[17px] text-[var(--text-secondary)] max-w-[520px] leading-[1.65]">
          School events, ceremonies, open days, and community gatherings at SLGS.
        </p>
      </div>
      <div className="max-w-[700px]">
        <EventsList events={events} />
      </div>
    </div>
  )
}
