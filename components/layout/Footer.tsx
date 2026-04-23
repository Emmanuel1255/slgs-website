import Link from 'next/link'

const links = {
  school: [
    { href: '/about',      label: 'About SLGS' },
    { href: '/academics',  label: 'Academics' },
    { href: '/admissions', label: 'Admissions' },
    { href: '/staff',      label: 'Our Staff' },
  ],
  community: [
    { href: '/news',     label: 'News' },
    { href: '/events',   label: 'Events' },
    { href: '/gallery',  label: 'Gallery' },
    { href: '/alumni',   label: 'Alumni' },
    { href: '/contact',  label: 'Contact' },
  ],
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--bg-muted)] border-t border-[var(--border-default)] mt-24">
      <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto_1fr] gap-12 mb-14">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-primary-500 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-[12px] tracking-wide">SL</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-[var(--font-display)] font-bold text-[16px] text-[var(--text-primary)]">SLGS</span>
                <span className="text-[9px] font-medium text-[var(--text-muted)] uppercase tracking-[0.12em]">Est. 1845</span>
              </div>
            </Link>
            <p className="text-[13.5px] text-[var(--text-muted)] leading-[1.7] max-w-[240px] mb-6">
              Shaping scholars, leaders, and community builders since 1845.
            </p>
            {/* Socials */}
            <div className="flex gap-2">
              {[
                { label: 'Facebook', icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                )},
                { label: 'Twitter', icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                )},
                { label: 'Instagram', icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                )},
              ].map(({ label, icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center text-[var(--text-muted)] bg-[var(--surface-base)] border border-[var(--border-default)] hover:border-primary-400 hover:text-primary-500 hover:bg-primary-50 transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* School links */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-4">The School</p>
            <ul className="flex flex-col gap-2.5">
              {links.school.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-[13.5px] text-[var(--text-secondary)] hover:text-primary-500 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community links */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-4">Community</p>
            <ul className="flex flex-col gap-2.5">
              {links.community.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-[13.5px] text-[var(--text-secondary)] hover:text-primary-500 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:text-right">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-4">Get In Touch</p>
            <div className="flex flex-col gap-2.5 text-[13.5px] text-[var(--text-secondary)]">
              <p>Freetown, Sierra Leone</p>
              <a href="mailto:admin@slgs.edu.sl" className="hover:text-primary-500 transition-colors">
                admin@slgs.edu.sl
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-primary-500 font-semibold hover:underline md:justify-end mt-1"
              >
                Send an enquiry
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-[var(--border-default)] flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[var(--text-muted)]">
          <p>© {year} Sierra Leone Grammar School. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-[var(--text-muted)]" />
            Freetown, Sierra Leone · Est. 1845
          </p>
        </div>
      </div>
    </footer>
  )
}
