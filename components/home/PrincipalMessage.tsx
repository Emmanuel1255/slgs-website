import Image from 'next/image'
import { getImageUrl } from '@/lib/image'
import type { SiteSettings } from '@/types/directus'

export function PrincipalMessage({ settings }: { settings: SiteSettings }) {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — image */}
          <div className="relative">
            {/* Background accent */}
            <div className="absolute -inset-4 bg-primary-50 rounded-[var(--radius-2xl)] -z-10" />
            <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 bg-primary-100 rounded-[var(--radius-2xl)] -z-20" />

            <div className="relative aspect-[3/4] rounded-[var(--radius-xl)] overflow-hidden bg-[var(--surface-raised)] shadow-[var(--shadow-xl)]">
              {settings.principal_photo ? (
                <Image
                  src={getImageUrl(settings.principal_photo, { width: 600, height: 800, fit: 'cover' })}
                  alt={`${settings.principal_name}, Principal`}
                  fill
                  className="object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
                  <svg className="w-24 h-24 text-primary-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                  </svg>
                </div>
              )}
            </div>

            {/* Name card */}
            <div className="absolute bottom-5 left-5 right-5 bg-white/90 dark:bg-[var(--surface-raised)]/90 backdrop-blur-md rounded-[var(--radius-lg)] px-5 py-4 border border-[var(--border-subtle)] shadow-[var(--shadow-lg)]">
              <div className="font-[var(--font-display)] font-bold text-[16px] text-[var(--text-primary)]">
                {settings.principal_name}
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                <span className="text-[12px] font-medium text-primary-500">Principal, SLGS</span>
              </div>
            </div>
          </div>

          {/* Right — message */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-500 mb-4">
              Principal's Message
            </p>
            <h2 className="font-[var(--font-display)] font-black leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] mb-8"
              style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}>
              A Word from Our{' '}
              <span className="italic text-primary-500">Principal</span>
            </h2>

            {/* Pull quote mark */}
            <div className="text-[72px] font-[var(--font-display)] text-primary-200 leading-none mb-3 -mt-4 select-none">
              "
            </div>

            <div
              className="text-[16px] text-[var(--text-secondary)] leading-[1.85] space-y-4 [&>p]:text-[var(--text-secondary)]"
              dangerouslySetInnerHTML={{ __html: settings.principal_message }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
