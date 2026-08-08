import type { ReactNode } from 'react'
import Navbar from '../ui/Navbar'
import Footer from '../ui/Footer'

interface PageLayoutProps {
  children: ReactNode
}

export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
