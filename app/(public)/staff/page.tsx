import type { Metadata } from 'next'
import { getStaff } from '@/lib/directus'
import { StaffCard } from '@/components/staff/StaffCard'

export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Staff',
  description: 'Meet the dedicated staff of Sierra Leone Grammar School.',
}

export default async function StaffPage() {
  const staff = await getStaff()

  const departments = Array.from(new Set(staff.map((s) => s.department).filter(Boolean))) as string[]
  const ungrouped = staff.filter((s) => !s.department)

  return (
    <div className="max-w-[1100px] mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-3">Our People</div>
        <h1 className="font-[var(--font-display)] text-[48px] font-bold text-[var(--text-primary)] leading-[1.1] mb-4">
          Meet Our Staff
        </h1>
        <p className="text-[17px] text-[var(--text-secondary)] max-w-[520px] leading-[1.65]">
          Dedicated educators and administrators committed to academic excellence at SLGS.
        </p>
      </div>

      {staff.length === 0 ? (
        <p className="py-20 text-center text-[var(--text-muted)]">Staff profiles coming soon.</p>
      ) : (
        <div className="space-y-14">
          {departments.map((dept) => (
            <div key={dept}>
              <h2 className="font-[var(--font-display)] text-[22px] font-bold text-[var(--text-primary)] mb-6 pb-3 border-b border-[var(--border-subtle)]">
                {dept}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {staff
                  .filter((s) => s.department === dept)
                  .map((s) => (
                    <StaffCard key={s.id} member={s} />
                  ))}
              </div>
            </div>
          ))}

          {ungrouped.length > 0 && (
            <div>
              {departments.length > 0 && (
                <h2 className="font-[var(--font-display)] text-[22px] font-bold text-[var(--text-primary)] mb-6 pb-3 border-b border-[var(--border-subtle)]">
                  General Staff
                </h2>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {ungrouped.map((s) => (
                  <StaffCard key={s.id} member={s} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
