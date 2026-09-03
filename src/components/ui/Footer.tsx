import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react'

const footerLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/capabilities', label: 'Capabilities & Extraction' },
  { href: '/solutions', label: 'Botanical Solutions' },
  { href: '/global-reach', label: 'Global Reach & Supply' },
  { href: '/contact', label: 'Contact & Inquiries' },
]

export default function Footer() {
  return (
    <footer className="bg-[#05110C] text-[#E2E9E3] border-t border-[#12291E] relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Col 1: Company Profile */}
        <div className="space-y-6 lg:col-span-1">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-[#0B2219] border border-[#C5A059]/50 flex items-center justify-center text-[#C5A059] font-serif font-bold text-lg">
              4U
            </div>
            <div>
              <span className="font-serif font-bold text-lg text-white tracking-wide block">
                LUCKY 4U EXIMS
              </span>
              <span className="text-[9px] font-mono tracking-widest text-[#C5A059] uppercase">
                PVT. LTD.
              </span>
            </div>
          </div>
          <p className="text-xs text-[#A3B8A5] leading-relaxed font-sans">
            Research-driven botanical extraction, high-potency herbal ingredients, formulation R&D, and scalable global manufacturing for pharmaceutical, nutraceutical, and wellness industries.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#0B2219] border border-[#1A2E24] text-[11px] text-[#C5A059] font-mono">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Integrated Quality Assurance</span>
          </div>
        </div>

        {/* Col 2: Navigation */}
        <div className="space-y-4">
          <p className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
            Navigation
          </p>
          <ul className="space-y-2.5 text-xs text-[#A3B8A5]">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="hover:text-white transition-colors flex items-center gap-1.5 py-1"
                >
                  <span className="text-[#C5A059] text-[10px]">›</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Contact Info */}
        <div className="space-y-4">
          <p className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
            Headquarters & Facility
          </p>
          <div className="space-y-3 text-xs text-[#A3B8A5]">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                11-23, III Main Road Extension,<br />
                Industrial Estate, Renigunta - Tirupathi Rd,<br />
                Tirupati, Andhra Pradesh 517506
              </p>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
              <a href="tel:+918577262040" className="hover:text-white transition-colors">
                +91 8577262040
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
              <a href="mailto:info@lucky4uexims.com" className="hover:text-white transition-colors">
                info@lucky4uexims.com
              </a>
            </div>
          </div>
        </div>

        {/* Col 4: Corporate Inquiry Box */}
        <div className="bg-[#071912] border border-[#1A2E24] p-6 rounded space-y-4">
          <p className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
            Global Trade & Partnership
          </p>
          <p className="text-xs text-[#A3B8A5] leading-relaxed">
            Connect with our technical supply team for custom formulation development, contract manufacturing, or ingredient inquiries.
          </p>
          <Link
            to="/contact"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#C5A059] hover:bg-[#D4AF37] text-[#071912] font-semibold text-xs tracking-wider uppercase py-3 rounded-sm transition-colors"
          >
            <span>Initiate Inquiry</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-[#12291E] bg-[#040E0A] py-6 px-6 lg:px-8 text-xs text-[#7E9382]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} LUCKY 4U EXIMS PVT. LTD. All rights reserved.</p>
          <div className="flex items-center gap-6 text-[11px]">
            <Link to="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Terms of Supply
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Quality Compliance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
