'use client'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav className="flex items-center justify-center gap-2 mt-10" aria-label="Pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 text-sm font-medium text-[var(--text-muted)] bg-[var(--surface-1)] border border-[var(--border-default)] rounded-[var(--radius-md)] hover:bg-[var(--surface-3)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        aria-label="Previous page"
      >
        ← Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? 'page' : undefined}
          className={[
            'w-10 h-10 text-sm font-semibold rounded-[var(--radius-md)] transition-colors',
            page === currentPage
              ? 'bg-primary-500 text-white'
              : 'text-[var(--text-secondary)] bg-[var(--surface-1)] border border-[var(--border-default)] hover:bg-[var(--surface-3)]',
          ].join(' ')}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 text-sm font-medium text-[var(--text-muted)] bg-[var(--surface-1)] border border-[var(--border-default)] rounded-[var(--radius-md)] hover:bg-[var(--surface-3)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        aria-label="Next page"
      >
        Next →
      </button>
    </nav>
  )
}
