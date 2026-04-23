import Link from 'next/link'

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Background gradient */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 60% 40%, var(--primary-100) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1100px] mx-auto px-6">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 bg-[var(--primary-50)] text-primary-500 text-[11px] font-semibold tracking-[0.12em] uppercase px-3 py-1 rounded-full border border-primary-200 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
          Est. 1845 · Freetown, Sierra Leone
        </div>

        <h1
          className="font-[var(--font-display)] text-[48px] md:text-[60px] font-black leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)] max-w-[700px]"
        >
          Excellence in <span className="text-primary-500">Education</span>,<br />
          Leaders for Life
        </h1>

        <p className="mt-5 text-[17px] text-[var(--text-secondary)] max-w-[520px] leading-[1.65]">
          Sierra Leone Grammar School has been shaping scholars, leaders, and community builders
          for over 180 years. Join a tradition of academic excellence.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/admissions"
            className="inline-flex items-center gap-2 bg-primary-500 text-white font-semibold text-[15px] px-7 py-[14px] rounded-[var(--radius-lg)] hover:bg-primary-600 transition-all hover:[box-shadow:var(--shadow-glow)] hover:-translate-y-px"
          >
            Apply Now →
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 bg-transparent text-primary-500 font-semibold text-[15px] px-7 py-[14px] rounded-[var(--radius-lg)] border-2 border-primary-500 hover:bg-primary-500 hover:text-white transition-all"
          >
            Learn More
          </Link>
        </div>

        {/* Quick stats row */}
        <div className="mt-12 flex flex-wrap gap-8">
          {[
            { value: '1845', label: 'Year Founded' },
            { value: '180+', label: 'Years of Excellence' },
            { value: '92%', label: 'WAEC Pass Rate' },
            { value: '10,000+', label: 'Alumni Worldwide' },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="font-[var(--font-display)] text-[30px] font-bold text-primary-500">{value}</div>
              <div className="text-[13px] text-[var(--text-muted)]">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
