export function TopBanner() {
  return (
    <div className="bg-primary-500 text-white">
      <div className="max-w-[1200px] mx-auto px-6 h-9 flex items-center justify-between gap-4">
        {/* Email */}
        <a
          href="mailto:info@slgs.edu.sl"
          className="flex items-center gap-1.5 text-[12px] font-medium text-white/90 hover:text-white transition-colors"
        >
          <svg className="w-3.5 h-3.5 flex-shrink-0 opacity-80" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
          </svg>
          info@slgs.edu.sl
        </a>

        {/* Phone */}
        <a
          href="tel:+23276490656"
          className="flex items-center gap-1.5 text-[12px] font-medium text-white/90 hover:text-white transition-colors"
        >
          <svg className="w-3.5 h-3.5 flex-shrink-0 opacity-80" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
          </svg>
          Have any questions? +232 76 490656
        </a>
      </div>
    </div>
  )
}
