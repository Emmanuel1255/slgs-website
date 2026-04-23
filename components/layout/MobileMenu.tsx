'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/',           label: 'Home' },
  { href: '/about',      label: 'About' },
  { href: '/academics',  label: 'Academics' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/news',       label: 'News' },
  { href: '/events',     label: 'Events' },
  { href: '/staff',      label: 'Staff' },
  { href: '/gallery',    label: 'Gallery' },
  { href: '/alumni',     label: 'Alumni' },
  { href: '/contact',    label: 'Contact' },
]

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname()

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 z-50 w-[280px] bg-[var(--bg-base)] border-l border-[var(--border-default)] shadow-[var(--shadow-xl)] flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-5 h-[64px] border-b border-[var(--border-default)]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-[var(--radius-sm)] bg-primary-500 flex items-center justify-center">
              <span className="text-white font-bold text-[10px]">SL</span>
            </div>
            <span className="font-[var(--font-display)] font-bold text-[14px] text-[var(--text-primary)]">SLGS</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-muted)] transition-colors"
            aria-label="Close menu"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Nav */}
        <nav className="flex flex-col p-3 gap-0.5 flex-1 overflow-y-auto">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href + '/'))
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={[
                  'flex items-center gap-3 px-4 py-2.5 rounded-[var(--radius-md)] text-[14px] font-medium transition-colors',
                  active
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                {active && <span className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />}
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Footer CTA */}
        <div className="p-4 border-t border-[var(--border-default)]">
          <Link
            href="/admissions"
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold text-[13.5px] py-3 rounded-[var(--radius-md)] transition-colors shadow-[var(--shadow-brand-sm)]"
          >
            Apply Now
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </Link>
        </div>
      </div>
    </>
  )
}
