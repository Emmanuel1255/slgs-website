import { HeroBanner } from '@/components/home/HeroBanner'
import { StatsSection } from '@/components/home/StatsSection'
import { PrincipalMessage } from '@/components/home/PrincipalMessage'
import { LatestNews } from '@/components/home/LatestNews'
import { UpcomingEvents } from '@/components/home/UpcomingEvents'
import { getLatestNewsPosts, getUpcomingEvents, getSiteSettings } from '@/lib/directus'

export const revalidate = 3600

export default async function HomePage() {
  const [settings, posts, events] = await Promise.all([
    getSiteSettings(),
    getLatestNewsPosts(3),
    getUpcomingEvents(3),
  ])

  return (
    <>
      <HeroBanner />
      <StatsSection />
      <PrincipalMessage settings={settings} />
      <LatestNews posts={posts} />
      <UpcomingEvents events={events} />
    </>
  )
}
