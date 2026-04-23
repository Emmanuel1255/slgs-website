'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const slides = [
  {
    src: '/hero/campus-1.png',
    alt: 'Sierra Leone Grammar School campus',
  },
  {
    src: '/hero/campus-2.png',
    alt: 'Students at SLGS',
  },
  {
    src: '/hero/campus-3.png',
    alt: 'SLGS graduation ceremony',
  },
]

export function HeroBanner() {
  const [active, setActive] = useState(0)
  const [loaded, setLoaded] = useState<boolean[]>(slides.map(() => false))

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  function markLoaded(i: number) {
    setLoaded((prev) => {
      const next = [...prev]
      next[i] = true
      return next
    })
  }

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">

      {/* ── Background images ── */}
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: active === i ? 1 : 0 }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              className="object-cover object-center"
              onLoad={() => markLoaded(i)}
            />
          </div>
        ))}

        {/* Fallback gradient shown until first image loads */}
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: loaded[active] ? 0 : 1,
            background: 'linear-gradient(135deg, #1a0840 0%, #4c1d95 50%, #2e1065 100%)',
          }}
        />

        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Bottom vignette */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }}
        />
      </div>

      {/* ── Content ── */}
      <div className="relative max-w-[1200px] mx-auto px-6 py-28 w-full">
        <div className="max-w-[680px]">

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-8">
            <span className="flex items-center gap-1.5 bg-white/10 border border-white/25 text-white text-[11px] font-semibold tracking-[0.1em] uppercase px-3.5 py-1.5 rounded-full backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Freetown, Sierra Leone · Est. 1845
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-[var(--font-display)] font-black leading-[1.02] tracking-[-0.03em] text-white mb-6"
            style={{ fontSize: 'clamp(44px, 7vw, 76px)' }}
          >
            Shaping{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-primary-300">Leaders</span>
              <svg className="absolute -bottom-1 left-0 w-full" height="6" viewBox="0 0 200 6" fill="none" preserveAspectRatio="none">
                <path d="M0 5 Q50 0 100 4 Q150 8 200 3" stroke="rgba(155,102,255,0.7)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              </svg>
            </span>
            {' '}Since{' '}
            <br className="hidden sm:block" />
            <span className="text-white/60">1845</span>
          </h1>

          {/* Sub */}
          <p className="text-[18px] text-white/80 leading-[1.7] max-w-[520px] mb-10">
            Sierra Leone Grammar School has been shaping scholars, leaders, and community builders
            for over 180 years. A tradition of excellence, a future of possibility.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-14">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold text-[15px] px-6 py-3.5 rounded-[var(--radius-lg)] transition-all shadow-[var(--shadow-brand-lg)] hover:-translate-y-0.5"
            >
              Apply for Admission
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-[15px] px-6 py-3.5 rounded-[var(--radius-lg)] transition-all border border-white/30 backdrop-blur-sm"
            >
              Our Story
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-x-10 gap-y-5">
            {[
              { value: '180+', label: 'Years of Excellence' },
              { value: '92%',  label: 'WAEC Pass Rate' },
              { value: '10k+', label: 'Alumni Worldwide' },
              { value: '50+',  label: 'Expert Educators' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="font-[var(--font-display)] text-[26px] font-black text-white leading-none tracking-tight">{value}</div>
                <div className="text-[12px] text-white/60 mt-0.5 font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Slide indicators ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2" aria-hidden="true">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={[
              'rounded-full transition-all duration-300',
              active === i
                ? 'w-6 h-1.5 bg-white'
                : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70',
            ].join(' ')}
          />
        ))}
      </div>

    </section>
  )
}
