import Link from 'next/link'

const quickLinks = [
  { href: '/about',      label: 'About SLGS' },
  { href: '/academics',  label: 'Academics' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/news',       label: 'News' },
  { href: '/events',     label: 'Events' },
  { href: '/staff',      label: 'Staff' },
  { href: '/gallery',    label: 'Gallery' },
  { href: '/alumni',     label: 'Alumni' },
  { href: '/contact',    label: 'Contact Us' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] mt-20">
      <div className="max-w-[1100px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-[10px] h-[10px] rounded-full bg-primary-500" />
              <span className="font-[var(--font-display)] font-bold text-xl text-primary-500">SLGS</span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
              Sierra Leone Grammar School — shaping leaders, scholars, and community builders since 1845.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[var(--surface-3)] border border-[var(--border-default)] flex items-center justify-center text-[var(--text-muted)] hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-colors text-sm"
                aria-label="Facebook"
              >f</a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[var(--surface-3)] border border-[var(--border-default)] flex items-center justify-center text-[var(--text-muted)] hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-colors text-sm"
                aria-label="Twitter / X"
              >𝕏</a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[var(--surface-3)] border border-[var(--border-default)] flex items-center justify-center text-[var(--text-muted)] hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-colors text-sm"
                aria-label="Instagram"
              >▷</a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-primary-500 mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-[var(--text-secondary)] hover:text-primary-500 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-primary-500 mb-4">Contact</h3>
            <address className="not-italic flex flex-col gap-3 text-sm text-[var(--text-secondary)]">
              <p>Freetown, Sierra Leone</p>
              <a href="mailto:admin@slgs.edu.sl" className="hover:text-primary-500 transition-colors">
                admin@slgs.edu.sl
              </a>
              <a href="/contact" className="inline-flex items-center gap-1 text-primary-500 font-medium hover:underline text-sm">
                Send an enquiry →
              </a>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>© {year} Sierra Leone Grammar School. All rights reserved.</p>
          <p>Est. 1845 · Freetown, Sierra Leone</p>
        </div>
      </div>
    </footer>
  )
}
