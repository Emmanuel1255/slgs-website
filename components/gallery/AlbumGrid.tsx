import Image from 'next/image'
import Link from 'next/link'
import { getImageUrl } from '@/lib/image'
import type { GalleryAlbum } from '@/types/directus'

export function AlbumGrid({ albums }: { albums: GalleryAlbum[] }) {
  if (albums.length === 0) {
    return <p className="py-20 text-center text-[var(--text-muted)]">No albums yet. Check back soon.</p>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {albums.map((album) => (
        <Link
          key={album.id}
          href={`/gallery/${album.id}`}
          className="group relative rounded-[var(--radius-xl)] overflow-hidden aspect-[4/3] bg-[var(--surface-sunken)] block"
        >
          {album.cover_image ? (
            <Image
              src={getImageUrl(album.cover_image, { width: 600, height: 450, fit: 'cover' })}
              alt={album.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-12 h-12 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="font-[var(--font-display)] text-[16px] font-bold text-white leading-tight">{album.name}</p>
            {album.year && (
              <p className="text-[12px] text-white/70 mt-0.5">{album.year}</p>
            )}
          </div>
        </Link>
      ))}
    </div>
  )
}
