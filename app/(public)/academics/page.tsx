import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Academics',
  description: 'Explore the SLGS academic programmes — JSS, SSS, WASSCE curriculum, and co-curricular activities.',
}

const subjects = {
  core: ['English Language', 'Mathematics', 'Integrated Science', 'Social Studies'],
  sciences: ['Biology', 'Chemistry', 'Physics', 'Further Mathematics'],
  humanities: ['History', 'Geography', 'Literature in English', 'Government'],
  languages: ['French', 'Arabic', 'Krio Studies'],
  technical: ['ICT / Computer Science', 'Economics', 'Commerce', 'Accounts'],
}

export default function AcademicsPage() {
  return (
    <div className="max-w-[1100px] mx-auto px-6 py-16">
      {/* Header */}
      <div className="max-w-[640px] mb-16">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-3">Academics</div>
        <h1 className="font-[var(--font-display)] text-[48px] font-bold text-[var(--text-primary)] leading-[1.1] mb-4">
          Our Academic Programme
        </h1>
        <p className="text-[17px] text-[var(--text-secondary)] leading-[1.65]">
          SLGS offers a comprehensive secondary education aligned with the West African Senior School
          Certificate (WASSCE) curriculum, preparing students for university and professional life.
        </p>
      </div>

      {/* Programmes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {[
          {
            label: 'Junior Secondary School (JSS)',
            years: 'Forms 1 – 3',
            description: 'A broad foundational curriculum covering core subjects in sciences, humanities, mathematics, and languages. Students develop critical thinking, literacy, and numeracy skills.',
            icon: '📚',
          },
          {
            label: 'Senior Secondary School (SSS)',
            years: 'Forms 4 – 6',
            description: 'Students choose elective streams based on career interests — Sciences, Humanities, Commercial, or Technical. All streams prepare students for WASSCE examinations.',
            icon: '🎓',
          },
        ].map(({ label, years, description, icon }) => (
          <div key={label} className="bg-[var(--surface-1)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] p-8">
            <div className="text-4xl mb-4">{icon}</div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-1">{years}</div>
            <h2 className="font-[var(--font-display)] text-[24px] font-bold text-[var(--text-primary)] mb-3">{label}</h2>
            <p className="text-[15px] text-[var(--text-secondary)] leading-[1.7]">{description}</p>
          </div>
        ))}
      </div>

      {/* Subjects */}
      <div className="border-t border-[var(--border-subtle)] pt-12 mb-16">
        <h2 className="font-[var(--font-display)] text-[30px] font-bold text-[var(--text-primary)] mb-8">Subjects Offered</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(subjects).map(([group, list]) => (
            <div key={group} className="bg-[var(--surface-1)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] p-6">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary-500 mb-3 capitalize">
                {group === 'core' ? 'Core (All Students)' : group}
              </h3>
              <ul className="space-y-2">
                {list.map((s) => (
                  <li key={s} className="text-[14px] text-[var(--text-secondary)] flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary-400 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Academic Calendar */}
      <div className="border-t border-[var(--border-subtle)] pt-12">
        <h2 className="font-[var(--font-display)] text-[30px] font-bold text-[var(--text-primary)] mb-8">Academic Calendar 2025/26</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { term: 'First Term', dates: 'September – December 2025', note: 'End-of-term examinations in November' },
            { term: 'Second Term', dates: 'January – April 2026', note: 'Mock WAEC examinations in March' },
            { term: 'Third Term', dates: 'May – July 2026', note: 'WAEC examinations · Graduation ceremony' },
          ].map(({ term, dates, note }) => (
            <div key={term} className="bg-[var(--bg-muted)] rounded-[var(--radius-lg)] p-6 border border-[var(--border-subtle)]">
              <div className="w-10 h-10 rounded-[var(--radius-md)] bg-primary-500 flex items-center justify-center text-white font-bold text-sm mb-4">
                {term[0]}{term.split(' ')[1][0]}
              </div>
              <h3 className="font-semibold text-[15px] text-[var(--text-primary)] mb-1">{term}</h3>
              <p className="text-[13px] text-primary-500 font-medium mb-2">{dates}</p>
              <p className="text-[13px] text-[var(--text-muted)]">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
