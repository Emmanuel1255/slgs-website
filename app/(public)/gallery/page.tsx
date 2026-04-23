import type { Metadata } from 'next'
import { getGalleryAlbums } from '@/lib/directus'
import { AlbumGrid } from '@/components/gallery/AlbumGrid'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos from events, ceremonies, and school life at Sierra Leone Grammar School.',
}

export default async function GalleryPage() {
  const albums = await getGalleryAlbums()

  return (
    <div className="max-w-[1100px] mx-auto px-6 py-16">
      <div className="mb-12">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-3">Photo Gallery</div>
        <h1 className="font-[var(--font-display)] text-[48px] font-bold text-[var(--text-primary)] leading-[1.1] mb-4">
          Gallery
        </h1>
        <p className="text-[17px] text-[var(--text-secondary)] max-w-[520px] leading-[1.65]">
          Moments from school life, ceremonies, sports days, and community events.
        </p>
      </div>
      <AlbumGrid albums={albums} />
    </div>
  )
}
