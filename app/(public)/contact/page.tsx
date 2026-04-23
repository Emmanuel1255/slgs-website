import type { Metadata } from 'next'
import { getSiteSettings } from '@/lib/directus'
import { ContactForm } from '@/components/contact/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Sierra Leone Grammar School.',
}

export default async function ContactPage() {
  const settings = await getSiteSettings()

  return (
    <div className="max-w-[1100px] mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-500 mb-3">Get In Touch</div>
        <h1 className="font-[var(--font-display)] text-[48px] font-bold text-[var(--text-primary)] leading-[1.1] mb-4">
          Contact Us
        </h1>
        <p className="text-[17px] text-[var(--text-secondary)] max-w-[520px] leading-[1.65]">
          We'd love to hear from you — whether you have a general enquiry, admissions questions, or are an alumnus getting in touch.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12">
        {/* Form */}
        <div>
          <ContactForm />
        </div>

        {/* Info sidebar */}
        <div className="space-y-8">
          {/* Contact details */}
          <div className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--surface-raised)] p-6 space-y-5">
            <h2 className="font-[var(--font-display)] text-[18px] font-bold text-[var(--text-primary)]">
              Contact Details
            </h2>

            {settings?.address && (
              <div className="flex gap-3">
                <div className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary-500">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-[14px] text-[var(--text-secondary)] leading-[1.6]">{settings.address}</p>
              </div>
            )}

            {settings?.phone && (
              <div className="flex gap-3">
                <div className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary-500">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <a href={`tel:${settings.phone}`} className="text-[14px] text-[var(--text-secondary)] hover:text-primary-500 transition-colors">
                  {settings.phone}
                </a>
              </div>
            )}

            {settings?.email && (
              <div className="flex gap-3">
                <div className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary-500">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <a href={`mailto:${settings.email}`} className="text-[14px] text-[var(--text-secondary)] hover:text-primary-500 transition-colors">
                  {settings.email}
                </a>
              </div>
            )}
          </div>

          {/* Office hours */}
          <div className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--surface-raised)] p-6">
            <h2 className="font-[var(--font-display)] text-[18px] font-bold text-[var(--text-primary)] mb-4">
              Office Hours
            </h2>
            <div className="space-y-2 text-[14px] text-[var(--text-secondary)]">
              <div className="flex justify-between">
                <span>Monday – Friday</span>
                <span className="font-medium text-[var(--text-primary)]">8:00 AM – 4:30 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="font-medium text-[var(--text-primary)]">9:00 AM – 12:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-[var(--text-muted)]">Closed</span>
              </div>
            </div>
          </div>

          {/* Social links */}
          {(settings?.facebook_url || settings?.twitter_url || settings?.instagram_url) && (
            <div className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--surface-raised)] p-6">
              <h2 className="font-[var(--font-display)] text-[18px] font-bold text-[var(--text-primary)] mb-4">
                Follow Us
              </h2>
              <div className="flex gap-3">
                {settings.facebook_url && (
                  <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer"
                    className="text-[var(--text-muted)] hover:text-primary-500 transition-colors"
                    aria-label="Facebook">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                )}
                {settings.twitter_url && (
                  <a href={settings.twitter_url} target="_blank" rel="noopener noreferrer"
                    className="text-[var(--text-muted)] hover:text-primary-500 transition-colors"
                    aria-label="Twitter / X">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                )}
                {settings.instagram_url && (
                  <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer"
                    className="text-[var(--text-muted)] hover:text-primary-500 transition-colors"
                    aria-label="Instagram">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
