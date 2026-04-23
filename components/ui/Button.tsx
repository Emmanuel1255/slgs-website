import { ButtonHTMLAttributes, AnchorHTMLAttributes, forwardRef } from 'react'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

interface ButtonBaseProps {
  variant?: Variant
  size?: Size
  iconOnly?: boolean
}

type ButtonProps = ButtonBaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type AnchorProps = ButtonBaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

type Props = ButtonProps | AnchorProps

const variantStyles: Record<Variant, string> = {
  primary:   'bg-primary-500 text-white hover:bg-primary-600 hover:[box-shadow:var(--shadow-glow)] hover:-translate-y-px',
  secondary: 'bg-[var(--surface-3)] text-primary-500 border border-[var(--border-default)] hover:bg-[var(--surface-2)] hover:border-primary-500',
  outline:   'bg-transparent text-primary-500 border-2 border-primary-500 hover:bg-primary-500 hover:text-white',
  ghost:     'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-3)] hover:text-[var(--text-primary)]',
  danger:    'bg-[#c0392b] text-white hover:bg-[#a93226]',
}

const sizeStyles: Record<Size, string> = {
  sm: 'px-[14px] py-[6px] text-[11px] rounded-[var(--radius-sm)]',
  md: 'px-5 py-[10px] text-[13px] rounded-[var(--radius-md)]',
  lg: 'px-7 py-[14px] text-[15px] rounded-[var(--radius-lg)]',
}

const base =
  'inline-flex items-center gap-2 font-semibold font-[var(--font-body)] whitespace-nowrap transition-all duration-150 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none'

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, Props>(
  function Button({ variant = 'primary', size = 'md', iconOnly, className = '', ...props }, ref) {
    const classes = [
      base,
      variantStyles[variant],
      iconOnly ? 'p-[10px]' : sizeStyles[size],
      className,
    ].join(' ')

    if ('href' in props && props.href !== undefined) {
      const { href, ...rest } = props as AnchorProps
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...rest}
        />
      )
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      />
    )
  }
)
