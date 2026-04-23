'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MobileMenu } from './MobileMenu'

const navLinks = [
  { href: '/about',      label: 'About' },
  { href: '/academics',  label: 'Academics' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/news',       label: 'News' },
  { href: '/events',     label: 'Events' },
  { href: '/contact',    label: 'Contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    const dark = stored === 'dark'
    setIsDark(dark)
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  function toggleTheme() {
    const next = !isDark
    setIsDark(next)
    document.documentElement.dataset.theme = next ? 'dark' : 'light'
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <>
      <header
        className={[
          'fixed left-0 right-0 z-40 transition-all duration-300',
          scrolled
            ? 'top-0 bg-[var(--bg-base)]/80 backdrop-blur-xl border-b border-[var(--border-subtle)] shadow-[var(--shadow-sm)]'
            : 'top-9 bg-transparent',
        ].join(' ')}
      >
        <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[64px]">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-[var(--radius-sm)] bg-primary-500 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-600 transition-colors">
              <span className="text-white font-bold text-[11px] tracking-wide font-[var(--font-body)]">SL</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-[var(--font-display)] font-bold text-[15px] text-[var(--text-primary)] tracking-tight">SLGS</span>
              <span className="text-[9px] font-medium text-[var(--text-muted)] uppercase tracking-[0.12em]">Est. 1845</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label }) => {
              const active = pathname === href || pathname.startsWith(href + '/')
              return (
                <Link
                  key={href}
                  href={href}
                  className={[
                    'relative px-3.5 py-2 text-[13.5px] font-medium rounded-[var(--radius-sm)] transition-colors duration-150',
                    active
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)]',
                  ].join(' ')}
                >
                  {label}
                  {active && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-500" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition-colors"
            >
              {isDark ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>

            {/* Apply Now — desktop */}
            <Link
              href="/admissions"
              className="hidden md:inline-flex items-center gap-1.5 bg-primary-500 hover:bg-primary-600 text-white text-[13px] font-semibold px-4 py-2 rounded-[var(--radius-md)] transition-colors shadow-[var(--shadow-brand-sm)]"
            >
              Apply Now
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </Link>

            {/* Hamburger — mobile */}
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition-colors"
              aria-label="Open menu"
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Spacer so content doesn't hide under fixed banner + nav */}
      <div className="h-[64px]" aria-hidden="true" />

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
