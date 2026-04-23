import { HTMLAttributes } from 'react'

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  height?: string | number
  width?: string | number
  rounded?: 'sm' | 'md' | 'lg' | 'full'
}

const roundedMap = {
  sm:   'rounded-[var(--radius-sm)]',
  md:   'rounded-[var(--radius-md)]',
  lg:   'rounded-[var(--radius-lg)]',
  full: 'rounded-full',
}

export function Skeleton({ height, width, rounded = 'md', className = '', style, ...props }: SkeletonProps) {
  return (
    <div
      className={['animate-pulse bg-[var(--surface-3)]', roundedMap[rounded], className].join(' ')}
      style={{ height, width, ...style }}
      {...props}
    />
  )
}
