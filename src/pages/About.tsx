import { Link } from 'react-router-dom'
import { ArrowUpRight, ShieldCheck, Microscope, Globe, Building2 } from 'lucide-react'

export default function About() {
  return (
    <div className="bg-[#FAF8F5] text-[#161E1A]">
      {/* Header Banner */}
      <section className="bg-[#071912] text-white py-16 lg:py-24 border-b border-[#162A20]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2219] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-mono tracking-widest uppercase">
              ABOUT LUCKY 4U EXIMS
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-tight">
              Pioneering botanical extraction through <span className="italic text-[#C5A059]">scientific discipline.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#A3B8A5] font-light leading-relaxed font-sans">
              Founded as a key entity of the Lucky 4U Group, Lucky 4U Exims Pvt. Ltd. combines advanced extraction technology, analytical chemistry, and global supply expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Group Narrative */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
                THE LUCKY 4U UMBRELLA
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#071912] font-normal leading-tight">
                Part of a global corporate family built on integrity & scale.
              </h2>
              <p className="text-sm text-[#56655C] leading-relaxed font-sans font-light">
                Lucky 4U Exims operates alongside Lucky 4U Holdings, Lucky 4U Avocado Ltd., and Lucky 4U Traders FZCO. Together, the group spans strategic investments, agri-business, commodity trade, and specialized botanical extract manufacturing.
              </p>
              <p className="text-sm text-[#56655C] leading-relaxed font-sans font-light">
                Our manufacturing facility in Tirupati, Andhra Pradesh, acts as the central research and extraction hub for supplying pharmaceutical, nutraceutical, and personal care brands across global trade corridors.
              </p>

              <div className="p-6 rounded bg-[#F4F0EA] border border-[#E6ECE7] space-y-3">
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-[#C5A059]" />
                  <h3 className="font-serif text-lg font-semibold text-[#071912]">Corporate Heritage</h3>
                </div>
                <p className="text-xs text-[#56655C] leading-relaxed">
                  Leveraging group financial stability, robust international compliance, and deep agricultural sourcing roots to provide reliable supply chains for global buyers.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-sm overflow-hidden border border-[#D5E0D8] bg-white shadow-xl group">
                <img
                  src="/images/positioning_botanical_science.png"
                  alt="Lucky 4U Botanical Science"
                  className="w-full h-[450px] object-cover img-zoom"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Scientific Commitment */}
      <section className="py-20 lg:py-28 bg-[#0B2219] text-white border-y border-[#162A20]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
              OUR GUIDING PRINCIPLES
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal">
              Commitment to quality, purity, and <span className="italic text-[#C5A059]">repeatable science.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded bg-[#071912] border border-[#1A2E24] space-y-4">
              <Microscope className="w-8 h-8 text-[#C5A059]" />
              <h3 className="font-serif text-xl font-semibold text-white">Scientific Precision</h3>
              <p className="text-xs text-[#A3B8A5] leading-relaxed font-sans">
                Every extraction process is optimized around chemical marker preservation and bioactivity verification.
              </p>
            </div>

            <div className="p-8 rounded bg-[#071912] border border-[#1A2E24] space-y-4">
              <ShieldCheck className="w-8 h-8 text-[#C5A059]" />
              <h3 className="font-serif text-xl font-semibold text-white">Uncompromising Quality</h3>
              <p className="text-xs text-[#A3B8A5] leading-relaxed font-sans">
                Zero synthetic adulteration, comprehensive batch certificates of analysis, and complete heavy metal screening.
              </p>
            </div>

            <div className="p-8 rounded bg-[#071912] border border-[#1A2E24] space-y-4">
              <Globe className="w-8 h-8 text-[#C5A059]" />
              <h3 className="font-serif text-xl font-semibold text-white">Global Traceability</h3>
              <p className="text-xs text-[#A3B8A5] leading-relaxed font-sans">
                Sourcing raw medicinal plants through audited agricultural networks with full chain-of-custody documentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Facility & Location Callout */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-white border border-[#E6ECE7] p-8 lg:p-12 rounded shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="text-xs font-mono text-[#C5A059] uppercase tracking-widest">
                CENTRAL MANUFACTURING HUB
              </div>
              <h3 className="font-serif text-3xl text-[#071912]">Industrial Estate Facility, Tirupati</h3>
              <p className="text-sm text-[#56655C] leading-relaxed font-sans">
                Located in Tirupati, Andhra Pradesh, India, our state-of-the-art facility integrates raw material storage, extraction reactors, spray drying cleanrooms, and analytical QC laboratories under one roof.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#071912] hover:bg-[#0B2219] text-white px-6 py-3.5 rounded text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Inquire About Operations</span>
                <ArrowUpRight className="w-4 h-4 text-[#C5A059]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
