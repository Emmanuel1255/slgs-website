import { HTMLAttributes } from 'react'

type Variant = 'primary' | 'gold' | 'success' | 'warning' | 'error' | 'neutral'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-primary-100 text-primary-700 border border-primary-200 dark:bg-[rgba(127,8,160,0.2)] dark:text-primary-300 dark:border-[rgba(127,8,160,0.4)]',
  gold:    'bg-[#fff8e0] text-[#7a5800] border border-[#f5cc70] dark:bg-[rgba(232,168,0,0.15)] dark:text-[#f0c840] dark:border-[rgba(232,168,0,0.35)]',
  success: 'bg-[var(--success-bg)] text-[var(--success-text)] border border-[var(--success-border)]',
  warning: 'bg-[var(--warning-bg)] text-[var(--warning-text)] border border-[var(--warning-border)]',
  error:   'bg-[var(--error-bg)] text-[var(--error-text)] border border-[var(--error-border)]',
  neutral: 'bg-[var(--surface-3)] text-[var(--text-muted)] border border-[var(--border-default)]',
}

export function Badge({ variant = 'primary', className = '', children, ...props }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-[5px] text-[11px] font-semibold px-[10px] py-[3px] rounded-full tracking-[0.04em]',
        variantStyles[variant],
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </span>
  )
}
