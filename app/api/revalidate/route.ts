import { revalidatePath } from 'next/cache'

const pathMap: Record<string, string[]> = {
  news_posts:     ['/news', '/'],
  events:         ['/events', '/'],
  staff:          ['/staff'],
  gallery_albums: ['/gallery'],
  gallery_photos: ['/gallery'],
  site_settings:  ['/'],
}

export async function POST(req: Request) {
  try {
    const { secret, collection } = await req.json()

    if (secret !== process.env.REVALIDATION_SECRET) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const paths = pathMap[collection] ?? []
    await Promise.all(paths.map((path) => revalidatePath(path)))

    return Response.json({ revalidated: paths })
  } catch (err) {
    console.error('[revalidate]', err)
    return Response.json({ error: 'Invalid request' }, { status: 400 })
  }
}
