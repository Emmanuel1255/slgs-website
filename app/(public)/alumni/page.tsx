import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Alumni',
  description: 'Sierra Leone Grammar School Alumni Network — stay connected with your school.',
}

export default function AlumniPage() {
  return (
    <div className="max-w-[1100px] mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-3">Old Boys & Old Girls</div>
        <h1 className="font-[var(--font-display)] text-[48px] font-bold text-[var(--text-primary)] leading-[1.1] mb-4">
          Alumni Network
        </h1>
        <p className="text-[17px] text-[var(--text-secondary)] max-w-[580px] leading-[1.65]">
          Once a Grammarian, always a Grammarian. Our alumni community spans decades and continents —
          a testament to the enduring legacy of Sierra Leone Grammar School.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* About alumni network */}
        <div className="space-y-6">
          <div>
            <h2 className="font-[var(--font-display)] text-[28px] font-bold text-[var(--text-primary)] mb-4">
              Stay Connected
            </h2>
            <p className="text-[16px] text-[var(--text-secondary)] leading-[1.75] mb-4">
              The SLGS Alumni Association brings together former students to celebrate shared experiences,
              support current students, and uphold the values that have defined Grammar School since 1845.
            </p>
            <p className="text-[16px] text-[var(--text-secondary)] leading-[1.75]">
              Whether you graduated last year or decades ago, we invite you to reconnect with your school,
              mentors, and fellow alumni from around the world.
            </p>
          </div>

          <div>
            <h3 className="font-[var(--font-display)] text-[20px] font-bold text-[var(--text-primary)] mb-3">
              How Alumni Can Help
            </h3>
            <ul className="space-y-2">
              {[
                'Mentoring current students in your field',
                'Sponsoring scholarships and bursaries',
                'Donating to the school development fund',
                'Participating in career talks and workshops',
                'Attending Old Boys/Old Girls Day and reunions',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[15px] text-[var(--text-secondary)]">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Notable alumni */}
        <div>
          <h2 className="font-[var(--font-display)] text-[28px] font-bold text-[var(--text-primary)] mb-6">
            Notable Grammarians
          </h2>
          <div className="space-y-4">
            {[
              { name: 'Sir Milton Margai', year: '1920s', role: 'First Prime Minister of Sierra Leone' },
              { name: 'Sir Albert Margai', year: '1930s', role: 'Second Prime Minister of Sierra Leone' },
              { name: 'Sorie Ibrahim Koroma', year: '1950s', role: 'Vice President of Sierra Leone' },
              { name: 'Alhaji Dr. Siaka Stevens', year: '1930s', role: 'First Executive President of Sierra Leone' },
            ].map((alumnus) => (
              <div
                key={alumnus.name}
                className="flex gap-4 p-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-raised)]"
              >
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-[14px] font-bold text-primary-600">
                    {alumnus.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-[var(--text-primary)]">{alumnus.name}</p>
                  <p className="text-[12px] text-[var(--text-muted)]">{alumnus.role}</p>
                  <p className="text-[11px] text-primary-500 mt-0.5">Class of {alumnus.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-[var(--radius-2xl)] bg-gradient-to-br from-primary-700 to-primary-900 p-10 text-center text-white">
        <h2 className="font-[var(--font-display)] text-[30px] font-bold mb-3">
          Get in Touch
        </h2>
        <p className="text-[16px] text-white/80 max-w-[480px] mx-auto mb-7 leading-[1.65]">
          Reconnect with the school, register for reunions, or explore how you can support the next generation of Grammarians.
        </p>
        <Link
          href="/contact?type=alumni"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[var(--radius-full)] bg-white text-primary-700 font-bold text-[15px] hover:bg-white/90 transition-colors"
        >
          Contact the Alumni Office
        </Link>
      </div>
    </div>
  )
}
