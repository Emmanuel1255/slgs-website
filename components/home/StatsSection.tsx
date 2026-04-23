const stats = [
  { value: '1845',  label: 'Year Founded',    description: "One of West Africa's oldest secondary schools" },
  { value: '92%',   label: 'WAEC Pass Rate',  description: 'Top performance in the last decade (2025)' },
  { value: '10,000+',label: 'Alumni Worldwide', description: 'Leaders in law, medicine, business & beyond' },
  { value: '50+',   label: 'Teaching Staff',  description: 'Qualified, experienced educators' },
]

export function StatsSection() {
  return (
    <section className="py-20 bg-[var(--bg-muted)] border-y border-[var(--border-default)]">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Label */}
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)] mb-10 text-center">
          By the numbers
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border-default)] rounded-[var(--radius-xl)] overflow-hidden border border-[var(--border-default)]">
          {stats.map(({ value, label, description }) => (
            <div key={label} className="bg-[var(--bg-base)] px-8 py-10 flex flex-col gap-2">
              <div className="font-[var(--font-display)] text-[52px] font-black text-[var(--text-primary)] leading-none tracking-tight">
                {value}
              </div>
              <div className="text-[14px] font-semibold text-[var(--text-primary)]">{label}</div>
              <div className="text-[12.5px] text-[var(--text-muted)] leading-[1.5]">{description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
