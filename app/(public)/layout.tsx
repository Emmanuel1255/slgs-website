import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { TopBanner } from '@/components/layout/TopBanner'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBanner />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}
