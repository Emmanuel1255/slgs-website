import { HTMLAttributes } from 'react'

type Variant = 'primary' | 'gold' | 'success' | 'warning' | 'error' | 'neutral'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-primary-50 text-primary-600 border border-primary-200',
  gold:    'bg-amber-50 text-amber-700 border border-amber-200',
  success: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  warning: 'bg-yellow-50 text-yellow-700 border border-yellow-200',
  error:   'bg-rose-50 text-rose-600 border border-rose-200',
  neutral: 'bg-[var(--surface-sunken)] text-[var(--text-muted)] border border-[var(--border-default)]',
}

export function Badge({ variant = 'primary', className = '', children, ...props }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full tracking-[0.03em]',
        variantStyles[variant],
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </span>
  )
}
