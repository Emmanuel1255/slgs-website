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
    const handler = () => setScrolled(window.scrollY > 8)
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
          'sticky top-0 z-30 border-b border-[var(--border-subtle)] backdrop-blur-md transition-all duration-300',
          scrolled ? 'bg-[var(--bg-base)]/95 shadow-[var(--shadow-sm)]' : 'bg-[var(--bg-base)]',
        ].join(' ')}
      >
        <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-between h-[60px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <span className="w-[10px] h-[10px] rounded-full bg-primary-500 flex-shrink-0" />
            <span className="font-[var(--font-display)] font-bold text-lg text-primary-500 leading-none">
              SLGS
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={[
                  'text-[13px] font-medium transition-colors',
                  pathname === href || pathname.startsWith(href + '/')
                    ? 'text-primary-500'
                    : 'text-[var(--text-muted)] hover:text-primary-500',
                ].join(' ')}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-11 h-6 rounded-full bg-[var(--surface-3)] border border-[var(--border-default)] relative cursor-pointer transition-colors"
              aria-label="Toggle dark mode"
            >
              <span
                className={[
                  'absolute top-[3px] left-[3px] w-4 h-4 rounded-full bg-primary-500 transition-transform duration-500',
                  isDark ? 'translate-x-5' : 'translate-x-0',
                ].join(' ')}
              />
            </button>

            {/* Apply Now — desktop */}
            <Link
              href="/admissions"
              className="hidden md:inline-flex bg-primary-500 text-white text-[13px] font-semibold px-[18px] py-2 rounded-[var(--radius-md)] hover:bg-primary-600 transition-colors"
            >
              Apply Now
            </Link>

            {/* Hamburger — mobile */}
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden p-2 rounded-[var(--radius-md)] text-[var(--text-muted)] hover:bg-[var(--surface-3)] transition-colors"
              aria-label="Open menu"
            >
              <span className="block w-5 h-[2px] bg-current mb-1" />
              <span className="block w-5 h-[2px] bg-current mb-1" />
              <span className="block w-5 h-[2px] bg-current" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
