import { createDirectus, rest, staticToken, readItems, readSingleton } from '@directus/sdk'
import type { NewsPost, Event, StaffMember, GalleryAlbum, GalleryPhoto, SiteSettings } from '@/types/directus'

const directus = createDirectus(process.env.DIRECTUS_URL!)
  .with(staticToken(process.env.DIRECTUS_TOKEN!))
  .with(rest())

export default directus

export async function getNewsPosts(limit = 10, offset = 0) {
  return directus.request<NewsPost[]>(
    readItems('news_posts', {
      filter: { status: { _eq: 'published' } },
      sort: ['-published_date'],
      limit,
      offset,
      fields: ['id', 'title', 'slug', 'excerpt', 'cover_image', 'published_date', 'category'],
    })
  )
}

export async function getNewsPostBySlug(slug: string) {
  const results = await directus.request<NewsPost[]>(
    readItems('news_posts', {
      filter: { slug: { _eq: slug }, status: { _eq: 'published' } },
      limit: 1,
      fields: ['*', 'author.first_name', 'author.last_name'],
    })
  )
  return results[0] ?? null
}

export async function getLatestNewsPosts(limit = 3) {
  return directus.request<NewsPost[]>(
    readItems('news_posts', {
      filter: { status: { _eq: 'published' } },
      sort: ['-published_date'],
      limit,
      fields: ['id', 'title', 'slug', 'excerpt', 'cover_image', 'published_date', 'category'],
    })
  )
}

export async function getEvents() {
  return directus.request<Event[]>(
    readItems('events', {
      filter: { status: { _eq: 'published' } },
      sort: ['start_date'],
      fields: ['id', 'title', 'slug', 'cover_image', 'location', 'start_date', 'end_date'],
    })
  )
}

export async function getUpcomingEvents(limit = 3) {
  return directus.request<Event[]>(
    readItems('events', {
      filter: {
        status: { _eq: 'published' },
        start_date: { _gte: new Date().toISOString() },
      },
      sort: ['start_date'],
      limit,
      fields: ['id', 'title', 'slug', 'location', 'start_date', 'end_date'],
    })
  )
}

export async function getEventBySlug(slug: string) {
  const results = await directus.request<Event[]>(
    readItems('events', {
      filter: { slug: { _eq: slug }, status: { _eq: 'published' } },
      limit: 1,
    })
  )
  return results[0] ?? null
}

export async function getStaff() {
  return directus.request<StaffMember[]>(
    readItems('staff', {
      filter: { status: { _eq: 'active' } },
      sort: ['sort_order'],
      fields: ['id', 'full_name', 'title', 'position', 'department', 'photo', 'email'],
    })
  )
}

export async function getGalleryAlbums() {
  return directus.request<GalleryAlbum[]>(
    readItems('gallery_albums', {
      filter: { status: { _eq: 'published' } },
      sort: ['-year'],
      fields: ['id', 'name', 'description', 'cover_image', 'year'],
    })
  )
}

export async function getGalleryPhotos(albumId: string) {
  return directus.request<GalleryPhoto[]>(
    readItems('gallery_photos', {
      filter: { album: { _eq: albumId } },
      sort: ['sort_order'],
      fields: ['id', 'title', 'image', 'sort_order'],
    })
  )
}

export async function getSiteSettings() {
  return directus.request<SiteSettings>(readSingleton('site_settings'))
}

export async function getAllNewsPostSlugs() {
  const posts = await directus.request<Pick<NewsPost, 'slug'>[]>(
    readItems('news_posts', {
      filter: { status: { _eq: 'published' } },
      fields: ['slug'],
    })
  )
  return posts.map((p) => p.slug)
}

export async function getAllEventSlugs() {
  const events = await directus.request<Pick<Event, 'slug'>[]>(
    readItems('events', {
      filter: { status: { _eq: 'published' } },
      fields: ['slug'],
    })
  )
  return events.map((e) => e.slug)
}
