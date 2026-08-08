import { Link } from 'react-router-dom'
import { Box, FileText, ArrowRight } from 'lucide-react'

const exportRegions = [
  { region: 'North America', focus: 'Nutraceutical dietary supplements, functional ingredients, organic extracts' },
  { region: 'Europe', focus: 'Pharmaceutical standardized extracts, herbal tea cut botanicals, wellness blends' },
  { region: 'Middle East & Africa', focus: 'Traditional herbal formulations, cosmetic botanical oils, health beverages' },
  { region: 'Asia-Pacific', focus: 'Active pharmaceutical ingredients (APIs), botanical extracts, bulk export' }
]

export default function GlobalReach() {
  return (
    <div className="bg-[#FAF8F5] text-[#161E1A]">
      {/* Header */}
      <section className="bg-[#071912] text-white py-16 lg:py-24 border-b border-[#162A20]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2219] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-mono tracking-widest uppercase">
              GLOBAL TRADE & EXPORT NETWORK
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-tight">
              Export-ready botanical supply for <span className="italic text-[#C5A059]">international buyers.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#A3B8A5] font-light leading-relaxed font-sans">
              Connecting Tirupati manufacturing excellence with global healthcare, dietary supplement, and personal care markets.
            </p>
          </div>
        </div>
      </section>

      {/* Global Supply Infrastructure */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
                EXPORT ARCHITECTURE
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#071912] font-normal leading-tight">
                Streamlined logistics & international trade compliance.
              </h2>
              <p className="text-sm text-[#56655C] leading-relaxed font-sans font-light">
                Exporting botanical extracts across international borders requires meticulous attention to packaging integrity, shipping stability, customs clearance documentation, and sanitary compliance.
              </p>
              
              <div className="space-y-4 pt-2">
                <div className="p-4 rounded bg-white border border-[#E6ECE7] flex items-center gap-4">
                  <Box className="w-6 h-6 text-[#C5A059] shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#071912]">Secure Climate Packaging</h4>
                    <p className="text-xs text-[#56655C]">Heavy-duty HDPE drums (25kg/50kg) with double food-grade polyethylene inner liners & aluminum foil vacuum bags.</p>
                  </div>
                </div>

                <div className="p-4 rounded bg-white border border-[#E6ECE7] flex items-center gap-4">
                  <FileText className="w-6 h-6 text-[#C5A059] shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#071912]">Comprehensive Export Documentation</h4>
                    <p className="text-xs text-[#56655C]">Full Batch Certificate of Analysis (COA), Safety Data Sheets (MSDS), Certificate of Origin, and Phytosanitary Certification.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-sm overflow-hidden border border-[#D5E0D8] bg-white shadow-xl group">
                <img
                  src="/images/global_export_logistics.png"
                  alt="Lucky 4U Exims Global Logistics"
                  className="w-full h-[450px] object-cover img-zoom"
                />
              </div>
            </div>
          </div>

          {/* Regional Corridors */}
          <div className="space-y-8 pt-8">
            <div className="border-b border-[#E6ECE7] pb-6">
              <div className="text-xs font-mono text-[#C5A059] uppercase tracking-widest">
                MARKET COVERAGE
              </div>
              <h3 className="font-serif text-3xl text-[#071912]">Key International Supply Corridors</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {exportRegions.map((r, i) => (
                <div
                  key={i}
                  className="p-6 rounded bg-white border border-[#E6ECE7] space-y-3 shadow-sm hover:border-[#C5A059]/50 transition-all"
                >
                  <div className="w-8 h-8 rounded bg-[#071912] text-[#C5A059] flex items-center justify-center font-mono text-xs font-bold">
                    0{i + 1}
                  </div>
                  <h4 className="font-serif text-xl font-semibold text-[#071912]">{r.region}</h4>
                  <p className="text-xs text-[#56655C] leading-relaxed font-sans font-light">
                    {r.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0B2219] text-white border-t border-[#162A20]">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal">
            Planning an international ingredient procurement order?
          </h2>
          <p className="text-sm text-[#A3B8A5]">
            Contact our export logistics division for CIF/FOB pricing, container loading schedules, or sample dispatch.
          </p>
          <div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#C5A059] hover:bg-[#D4AF37] text-[#071912] font-semibold text-xs tracking-wider uppercase px-7 py-3.5 rounded-sm transition-colors"
            >
              <span>Connect With Export Desk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
