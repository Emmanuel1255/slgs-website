import Image from 'next/image'
import { getImageUrl } from '@/lib/image'
import type { StaffMember } from '@/types/directus'

export function StaffCard({ member }: { member: StaffMember }) {
  return (
    <div className="flex flex-col rounded-[var(--radius-xl)] overflow-hidden bg-[var(--surface-raised)] border border-[var(--border-subtle)] hover:shadow-[var(--shadow-brand-md)] transition-shadow duration-200">
      {/* Photo */}
      <div className="relative w-full h-[220px] bg-[var(--surface-sunken)]">
        {member.photo ? (
          <Image
            src={getImageUrl(member.photo, { width: 400, height: 440, fit: 'cover' })}
            alt={member.full_name}
            fill
            className="object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg className="w-16 h-16 text-[var(--text-muted)]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col gap-1 flex-1">
        <p className="font-[var(--font-display)] text-[17px] font-bold text-[var(--text-primary)] leading-tight">
          {member.full_name}
        </p>
        {member.title && (
          <p className="text-[13px] font-semibold text-primary-500">{member.title}</p>
        )}
        <p className="text-[13px] text-[var(--text-muted)]">{member.position}</p>
        {member.bio && (
          <p className="mt-2 text-[13px] text-[var(--text-secondary)] leading-[1.6] line-clamp-3">{member.bio}</p>
        )}
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="mt-3 text-[12px] text-primary-500 hover:underline truncate"
          >
            {member.email}
          </a>
        )}
      </div>
    </div>
  )
}
