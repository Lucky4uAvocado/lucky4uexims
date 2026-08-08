import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/capabilities', label: 'Capabilities' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/global-reach', label: 'Global Reach' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      <nav
        className={`w-full transition-all duration-300 ${isScrolled
            ? 'bg-[#071912]/95 backdrop-blur-md border-b border-[#1A2E24] shadow-xl py-4'
            : 'bg-[#071912] border-b border-[#12291E] py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-3.5 focus:outline-none">
            <div className="w-10 h-10 rounded-sm bg-[#0B2219] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] font-serif font-bold text-xl tracking-tighter group-hover:border-[#C5A059] transition-colors shadow-inner">
              4U
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-lg text-white tracking-wide">
                  LUCKY 4U
                </span>
                <span className="text-[10px] font-mono tracking-widest text-[#C5A059] bg-[#C5A059]/10 px-1.5 py-0.5 rounded border border-[#C5A059]/30">
                  EXIMS
                </span>
              </div>
              <span className="text-[9px] font-sans tracking-[0.25em] text-[#8F9E8B] uppercase">
                Botanical Science & Extraction
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-xs font-medium tracking-[0.15em] uppercase transition-colors py-1 relative ${isActive ? 'text-[#C5A059]' : 'text-[#E2E9E3]/80 hover:text-white'
                    }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059] rounded-full"></span>
                  )}
                </Link>
              )
            })}
          </div>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#C5A059] hover:bg-[#D4AF37] text-[#071912] font-semibold text-xs tracking-wider uppercase px-5 py-2.5 rounded-sm transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none"
            >
              <span>Partner With Us</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2 hover:text-[#C5A059] focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#071912] border-b border-[#1A2E24] px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`text-sm font-medium tracking-wider uppercase py-2 px-3 rounded ${isActive
                        ? 'bg-[#0B2219] text-[#C5A059] border-l-2 border-[#C5A059]'
                        : 'text-[#E2E9E3]/80 hover:text-white hover:bg-[#0B2219]/50'
                      }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>
            <div className="pt-4 border-t border-[#1A2E24]">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#C5A059] text-[#071912] font-semibold text-xs tracking-wider uppercase py-3 rounded-sm"
              >
                <span>Partner With Us</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
