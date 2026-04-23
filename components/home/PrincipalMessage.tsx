import Image from 'next/image'
import { getImageUrl } from '@/lib/image'
import type { SiteSettings } from '@/types/directus'

export function PrincipalMessage({ settings }: { settings: SiteSettings }) {
  return (
    <section className="py-16 border-t border-[var(--border-subtle)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Photo */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-[var(--radius-xl)] overflow-hidden bg-[var(--surface-3)]">
              {settings.principal_photo ? (
                <Image
                  src={getImageUrl(settings.principal_photo, { width: 600, height: 750, fit: 'cover' })}
                  alt={`${settings.principal_name}, Principal`}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-[80px] opacity-20">👤</span>
                </div>
              )}
            </div>
            {/* Name card overlay */}
            <div className="absolute bottom-6 left-6 right-6 bg-[var(--bg-base)]/90 backdrop-blur-sm rounded-[var(--radius-lg)] p-4 border border-[var(--border-subtle)]">
              <div className="font-[var(--font-display)] font-bold text-[17px] text-[var(--text-primary)]">
                {settings.principal_name}
              </div>
              <div className="text-[13px] text-primary-500 font-medium mt-0.5">Principal, SLGS</div>
            </div>
          </div>

          {/* Message */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-3">
              Principal's Message
            </div>
            <h2 className="font-[var(--font-display)] text-[38px] font-bold text-[var(--text-primary)] leading-[1.2] mb-6">
              A Word from Our Principal
            </h2>
            <div
              className="text-[15px] text-[var(--text-secondary)] leading-[1.7] space-y-4 [&>p]:text-[var(--text-secondary)]"
              dangerouslySetInnerHTML={{ __html: settings.principal_message }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
