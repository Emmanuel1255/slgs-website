import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Sierra Leone Grammar School — our history, mission, vision, and values since 1845.',
}

const values = [
  { icon: '🎓', title: 'Academic Excellence', description: 'We hold ourselves to the highest standards of scholarship, preparing students for university and beyond.' },
  { icon: '🤝', title: 'Integrity', description: 'Honesty and ethical conduct are at the core of everything we do, both inside and outside the classroom.' },
  { icon: '🌍', title: 'Community Service', description: 'We nurture a sense of responsibility to Sierra Leone and the wider world, producing citizens who give back.' },
  { icon: '💡', title: 'Innovation', description: 'We embrace new ideas, technologies, and approaches to education that prepare students for the modern world.' },
]

export default function AboutPage() {
  return (
    <div className="max-w-[1100px] mx-auto px-6 py-16">
      {/* Header */}
      <div className="max-w-[640px] mb-16">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-3">About SLGS</div>
        <h1 className="font-[var(--font-display)] text-[48px] font-bold text-[var(--text-primary)] leading-[1.1] mb-4">
          A Legacy of Excellence
        </h1>
        <p className="text-[17px] text-[var(--text-secondary)] leading-[1.65]">
          Sierra Leone Grammar School is one of West Africa's oldest and most distinguished secondary
          institutions, with a proud history stretching back to 1845.
        </p>
      </div>

      {/* History */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-center border-t border-[var(--border-subtle)] pt-12">
        <div>
          <h2 className="font-[var(--font-display)] text-[30px] font-bold text-[var(--text-primary)] mb-4">Our History</h2>
          <div className="space-y-4 text-[15px] text-[var(--text-secondary)] leading-[1.7]">
            <p>
              Founded in 1845 by the Church Missionary Society, Sierra Leone Grammar School is the oldest
              secondary school in sub-Saharan Africa. From its earliest days, SLGS has been at the forefront
              of education in the region.
            </p>
            <p>
              Over more than 180 years, our alumni have gone on to become presidents, professors, judges,
              doctors, engineers, and leaders in every field imaginable — carrying the SLGS spirit across
              Sierra Leone and around the world.
            </p>
            <p>
              Today, SLGS continues to build on this remarkable heritage, combining a rigorous academic
              curriculum with a vibrant co-curricular programme that develops the whole person.
            </p>
          </div>
        </div>
        <div className="bg-gradient-to-br from-primary-500 to-primary-800 rounded-[var(--radius-xl)] p-10 text-white">
          <div className="text-[60px] font-black font-[var(--font-display)] opacity-20 leading-none">1845</div>
          <div className="mt-4 text-[20px] font-[var(--font-display)] font-bold">
            The oldest secondary school in sub-Saharan Africa
          </div>
          <div className="mt-3 text-[15px] opacity-80 leading-relaxed">
            Over 180 years of shaping the leaders of Sierra Leone and beyond.
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {[
          {
            label: 'Our Mission',
            text: 'To provide a world-class secondary education that empowers students with knowledge, skills, and values to lead fulfilling lives and contribute meaningfully to society.',
          },
          {
            label: 'Our Vision',
            text: 'To be the leading secondary school in West Africa, recognised for academic excellence, character development, and the production of transformational leaders.',
          },
        ].map(({ label, text }) => (
          <div key={label} className="bg-[var(--surface-1)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] p-8">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-3">{label}</div>
            <p className="text-[15px] text-[var(--text-secondary)] leading-[1.7]">{text}</p>
          </div>
        ))}
      </div>

      {/* Values */}
      <div className="border-t border-[var(--border-subtle)] pt-12">
        <h2 className="font-[var(--font-display)] text-[30px] font-bold text-[var(--text-primary)] mb-8">Our Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ icon, title, description }) => (
            <div key={title} className="bg-[var(--surface-1)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] p-6">
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="font-semibold text-[15px] text-[var(--text-primary)] mb-2">{title}</h3>
              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.6]">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
