import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Admissions',
  description: 'Apply to Sierra Leone Grammar School. Learn about our admissions requirements, process, and key dates.',
}

const steps = [
  { step: '01', title: 'Check Eligibility', description: 'Applicants must have completed the Basic Education Certificate Examination (BECE) with satisfactory grades in core subjects.' },
  { step: '02', title: 'Obtain Application Form', description: 'Download the application form from this page or collect one from the school\'s administrative office during working hours.' },
  { step: '03', title: 'Submit Application', description: 'Complete the form and submit it with required documents — BECE results, birth certificate, and two passport photographs.' },
  { step: '04', title: 'Entrance Examination', description: 'Shortlisted applicants will be invited to sit an entrance examination in Mathematics and English Language.' },
  { step: '05', title: 'Interview & Offer', description: 'Successful candidates will be invited for a brief interview before receiving a formal offer of admission.' },
]

export default function AdmissionsPage() {
  return (
    <div className="max-w-[1100px] mx-auto px-6 py-16">
      {/* Header */}
      <div className="max-w-[640px] mb-16">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-3">Admissions</div>
        <h1 className="font-[var(--font-display)] text-[48px] font-bold text-[var(--text-primary)] leading-[1.1] mb-4">
          Join the SLGS Family
        </h1>
        <p className="text-[17px] text-[var(--text-secondary)] leading-[1.65]">
          Applications for the 2026/27 academic year are now open. We welcome motivated students
          who are ready to embrace the SLGS tradition of excellence.
        </p>
        <div className="mt-6">
          <Link
            href="/contact?type=admissions"
            className="inline-flex items-center gap-2 bg-primary-500 text-white font-semibold text-[15px] px-7 py-[14px] rounded-[var(--radius-lg)] hover:bg-primary-600 transition-colors"
          >
            Submit an Enquiry →
          </Link>
        </div>
      </div>

      {/* Key dates */}
      <div className="bg-[var(--bg-muted)] border border-[var(--border-subtle)] rounded-[var(--radius-xl)] p-8 mb-16">
        <h2 className="font-[var(--font-display)] text-[24px] font-bold text-[var(--text-primary)] mb-6">Key Dates 2026/27</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Applications Open', date: '1 March 2026' },
            { label: 'Application Deadline', date: '30 April 2026' },
            { label: 'Entrance Examination', date: '15 May 2026' },
            { label: 'Results Announced', date: '1 June 2026' },
          ].map(({ label, date }) => (
            <div key={label}>
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary-500 mb-1">{label}</div>
              <div className="font-[var(--font-display)] text-[20px] font-bold text-[var(--text-primary)]">{date}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Process steps */}
      <div className="mb-16">
        <h2 className="font-[var(--font-display)] text-[30px] font-bold text-[var(--text-primary)] mb-8">How to Apply</h2>
        <div className="flex flex-col gap-6">
          {steps.map(({ step, title, description }) => (
            <div key={step} className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold text-sm">
                {step}
              </div>
              <div className="pt-1">
                <h3 className="font-semibold text-[17px] text-[var(--text-primary)] mb-1">{title}</h3>
                <p className="text-[15px] text-[var(--text-secondary)] leading-[1.6]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Requirements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[var(--border-subtle)] pt-12">
        <div className="bg-[var(--surface-1)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] p-6">
          <h2 className="font-semibold text-[17px] text-[var(--text-primary)] mb-4">Documents Required</h2>
          <ul className="space-y-3">
            {[
              'Completed application form',
              'BECE result slip (original + photocopy)',
              'Birth certificate (original + photocopy)',
              'Two recent passport photographs',
              'School leaving certificate from previous school',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[14px] text-[var(--text-secondary)]">
                <span className="text-primary-500 mt-0.5 flex-shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-[var(--surface-1)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] p-6">
          <h2 className="font-semibold text-[17px] text-[var(--text-primary)] mb-4">Entry Requirements</h2>
          <ul className="space-y-3">
            {[
              'Minimum 5 credits in BECE including English and Mathematics',
              'Credit in at least one Science subject',
              'Pass in the SLGS entrance examination',
              'Satisfactory conduct report from previous school',
              'Age: typically 12–16 years at time of entry',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[14px] text-[var(--text-secondary)]">
                <span className="text-primary-500 mt-0.5 flex-shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
