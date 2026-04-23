'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export function ContactForm() {
  const [state, setState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('submitting')
    setErrorMsg('')

    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      subject: (form.elements.namedItem('subject') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
      type: (form.elements.namedItem('type') as HTMLSelectElement).value,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Server error')
      setState('success')
      form.reset()
    } catch {
      setState('error')
      setErrorMsg('Something went wrong. Please try again or call us directly.')
    }
  }

  if (state === 'success') {
    return (
      <div className="rounded-[var(--radius-xl)] bg-[var(--surface-raised)] border border-[var(--border-subtle)] p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-[var(--font-display)] text-[20px] font-bold text-[var(--text-primary)] mb-2">
          Message Sent!
        </h3>
        <p className="text-[15px] text-[var(--text-secondary)] mb-5">
          Thank you for getting in touch. We'll respond within 2–3 business days.
        </p>
        <Button variant="outline" onClick={() => setState('idle')}>Send Another Message</Button>
      </div>
    )
  }

  const inputClass = `w-full px-4 py-3 rounded-[var(--radius-md)] border border-[var(--border-default)]
    bg-[var(--surface-base)] text-[var(--text-primary)] text-[15px]
    placeholder:text-[var(--text-muted)]
    focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500
    transition-colors`

  const labelClass = 'block text-[13px] font-semibold text-[var(--text-secondary)] mb-1.5'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Enquiry type */}
      <div>
        <label htmlFor="type" className={labelClass}>Enquiry Type</label>
        <select id="type" name="type" required className={inputClass}>
          <option value="general">General Enquiry</option>
          <option value="admissions">Admissions</option>
          <option value="alumni">Alumni</option>
        </select>
      </div>

      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>Full Name *</label>
          <input id="name" name="name" type="text" required placeholder="Your full name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email Address *</label>
          <input id="email" name="email" type="email" required placeholder="your@email.com" className={inputClass} />
        </div>
      </div>

      {/* Phone + Subject */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className={labelClass}>Phone Number</label>
          <input id="phone" name="phone" type="tel" placeholder="+232 76 000 000" className={inputClass} />
        </div>
        <div>
          <label htmlFor="subject" className={labelClass}>Subject *</label>
          <input id="subject" name="subject" type="text" required placeholder="Brief subject" className={inputClass} />
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClass}>Message *</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Write your message here..."
          className={`${inputClass} resize-y min-h-[120px]`}
        />
      </div>

      {state === 'error' && (
        <p className="text-[13px] text-red-500">{errorMsg}</p>
      )}

      <Button type="submit" variant="primary" size="lg" disabled={state === 'submitting'}>
        {state === 'submitting' ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  )
}
