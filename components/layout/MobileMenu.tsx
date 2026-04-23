'use client'

import { useEffect } from 'react'
import Link from 'next/link'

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
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 z-50 w-72 bg-[var(--bg-base)] shadow-[var(--shadow-xl)] flex flex-col">
        <div className="flex items-center justify-between px-6 h-[60px] border-b border-[var(--border-subtle)]">
          <span className="font-[var(--font-display)] font-bold text-primary-500 text-lg">SLGS</span>
          <button
            onClick={onClose}
            className="p-2 rounded-[var(--radius-md)] text-[var(--text-muted)] hover:bg-[var(--surface-3)] transition-colors"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col p-4 gap-1 flex-1 overflow-y-auto">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className="px-4 py-3 rounded-[var(--radius-md)] text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-3)] hover:text-primary-500 transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-[var(--border-subtle)]">
          <Link
            href="/admissions"
            onClick={onClose}
            className="block w-full text-center bg-primary-500 text-white font-semibold text-sm py-3 rounded-[var(--radius-md)] hover:bg-primary-600 transition-colors"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </>
  )
}
