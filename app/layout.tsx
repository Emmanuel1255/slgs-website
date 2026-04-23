import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Sierra Leone Grammar School',
    template: '%s | SLGS',
  },
  description:
    'Sierra Leone Grammar School — a premier institution shaping leaders, scholars, and community builders since 1845.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://slgs.edu.sl'),
  openGraph: {
    siteName: 'Sierra Leone Grammar School',
    locale: 'en_SL',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
