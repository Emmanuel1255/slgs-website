import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getGalleryAlbums, getGalleryPhotos } from '@/lib/directus'
import { PhotoLightbox } from '@/components/gallery/PhotoLightbox'

export const revalidate = 3600

type Props = { params: Promise<{ albumId: string }> }

export async function generateStaticParams() {
  const albums = await getGalleryAlbums()
  return albums.map((a) => ({ albumId: String(a.id) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { albumId } = await params
  const albums = await getGalleryAlbums()
  const album = albums.find((a) => String(a.id) === albumId)
  if (!album) return {}
  return {
    title: album.name,
    description: album.description ?? `Photos from ${album.name}`,
  }
}

export default async function AlbumPage({ params }: Props) {
  const { albumId } = await params
  const albums = await getGalleryAlbums()
  const album = albums.find((a) => String(a.id) === albumId)
  if (!album) notFound()

  const photos = await getGalleryPhotos(albumId)

  return (
    <div className="max-w-[1100px] mx-auto px-6 py-16">
      {/* Back */}
      <Link
        href="/gallery"
        className="inline-flex items-center gap-2 text-[13px] text-[var(--text-muted)] hover:text-primary-500 transition-colors mb-8"
      >
        ← Back to Gallery
      </Link>

      {/* Header */}
      <div className="mb-10">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-3">
          {album.year ?? 'Photo Album'}
        </div>
        <h1 className="font-[var(--font-display)] text-[38px] md:text-[48px] font-bold text-[var(--text-primary)] leading-[1.1] mb-4">
          {album.name}
        </h1>
        {album.description && (
          <p className="text-[17px] text-[var(--text-secondary)] max-w-[600px] leading-[1.65]">
            {album.description}
          </p>
        )}
        <p className="mt-3 text-[13px] text-[var(--text-muted)]">{photos.length} photo{photos.length !== 1 ? 's' : ''}</p>
      </div>

      <PhotoLightbox photos={photos} />
    </div>
  )
}
