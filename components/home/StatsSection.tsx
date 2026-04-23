const stats = [
  { value: '1845', label: 'Year Founded', description: 'One of West Africa\'s oldest secondary schools' },
  { value: '92%', label: 'WAEC Pass Rate', description: 'Best performance in a decade (2025)' },
  { value: '10,000+', label: 'Alumni Worldwide', description: 'Leaders in business, law, medicine & more' },
  { value: '50+', label: 'Teaching Staff', description: 'Qualified, experienced educators' },
]

export function StatsSection() {
  return (
    <section className="py-16 bg-[var(--bg-muted)] border-y border-[var(--border-subtle)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ value, label, description }) => (
            <div key={label} className="text-center">
              <div className="font-[var(--font-display)] text-[48px] font-black text-primary-500 leading-none">
                {value}
              </div>
              <div className="mt-2 text-[15px] font-semibold text-[var(--text-primary)]">{label}</div>
              <div className="mt-1 text-[13px] text-[var(--text-muted)] leading-snug">{description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
