import { Link as RouterLink } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

const detailedCapabilities = [
  {
    id: 'extraction',
    title: 'Botanical Solvent & Aqueous Extraction',
    tag: 'EXTRACTION & SEPARATION',
    desc: 'Our extraction suite is equipped to process a wide variety of plant matrices including leaves, roots, barks, seeds, and resinous exudates. Utilizing controlled temperature, eco-friendly food-grade solvents, and purified water extraction, we isolate active target phytochemicals while retaining molecular stability.',
    points: [
      'Hydro-alcoholic extraction for polar & non-polar active compounds',
      'Gentle vacuum evaporation preventing thermal degradation',
      'High-yield solvent recovery systems minimizing environmental footprint',
      'Custom extract ratios (4:1, 10:1, 20:1, and standardized phytochemical %)'
    ],
    img: '/images/hero_botanical_extraction.png'
  },
  {
    id: 'formulation',
    title: 'High-Potency Phytochemical Standardization',
    tag: 'STANDARDIZATION & PURIFICATION',
    desc: 'We specialize in yielding standardized herbal extracts with guaranteed marker compound concentrations across every batch. Through column chromatography and selective crystallization, active marker fractions are isolated to meet tight customer specifications.',
    points: [
      'Standardized alkaloids, flavonoids, polyphenols, and saponins',
      'HPLC analytical testing for active marker concentration validation',
      'De-bittering and organoleptic refinement for beverage and supplement use',
      'Heavy metal and pesticide screening compliance'
    ],
    img: '/images/quality_assurance_testing.png'
  },
  {
    id: 'spray-drying',
    title: 'Spray Drying & Micro-Encapsulation',
    tag: 'DRYING & PARTICLE ENGINEERING',
    desc: 'Transforming liquid botanical extracts into free-flowing, non-hygroscopic, water-soluble dry powders. Our commercial spray drying towers control particle size distribution, moisture levels, and bulk density for seamless capsule filling or tablet compression.',
    points: [
      'Continuous cleanroom spray drying towers',
      'Controlled particle sizing (40 to 100 mesh options)',
      'Water-dispersible and instantized powder solutions',
      'Moisture content controlled below strict standard limits'
    ],
    img: '/images/manufacturing_facility.png'
  },
  {
    id: 'custom-rnd',
    title: 'Contract R&D & Custom Blends',
    tag: 'R&D & FORMULATION',
    desc: 'Partnering with B2B formulation teams to develop proprietary herbal ingredient blends. Our research team assists in optimizing ingredient solubility, taste masking, bioavailability, and batch stability.',
    points: [
      'Custom synergistic multi-herb premixes',
      'Bioavailability enhancing formulation technologies',
      'Accelerated stability testing under ambient & stress conditions',
      'Technical dossier support for regulatory filings'
    ],
    img: '/images/science_rnd_lab.png'
  }
]

export default function Capabilities() {
  return (
    <div className="bg-[#FAF8F5] text-[#161E1A]">
      {/* Header */}
      <section className="bg-[#071912] text-white py-16 lg:py-24 border-b border-[#162A20]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2219] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-mono tracking-widest uppercase">
              TECHNICAL CAPABILITIES
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-tight">
              Industrial extraction, R&D & <span className="italic text-[#C5A059]">particle science.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#A3B8A5] font-light leading-relaxed font-sans">
              Comprehensive capabilities spanning raw botanical processing, standardized phytochemical extraction, spray drying, particle size optimization, and analytical quality validation.
            </p>
          </div>
        </div>
      </section>

      {/* Capability List */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
          {detailedCapabilities.map((cap, idx) => (
            <div
              key={cap.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Text */}
              <div className={`lg:col-span-7 space-y-6 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
                  {cap.tag}
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#071912] font-normal leading-tight">
                  {cap.title}
                </h2>
                <p className="text-sm text-[#56655C] leading-relaxed font-sans font-light">
                  {cap.desc}
                </p>

                <div className="space-y-3 pt-2">
                  {cap.points.map((pt, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                      <span className="text-xs text-[#071912] font-medium">{pt}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <RouterLink
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-[#071912] hover:bg-[#0B2219] text-white px-6 py-3 rounded text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Request Specification Sheet</span>
                    <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                  </RouterLink>
                </div>
              </div>

              {/* Image */}
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="relative rounded-sm overflow-hidden border border-[#D5E0D8] bg-white shadow-xl group">
                  <img
                    src={cap.img}
                    alt={cap.title}
                    className="w-full h-[400px] object-cover img-zoom"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Callout */}
      <section className="py-16 bg-[#0B2219] text-white border-t border-[#162A20]">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal">
            Need a custom extraction or particle specification?
          </h2>
          <p className="text-sm text-[#A3B8A5] font-light">
            Our technical team will analyze your target ingredient profile and provide benchtop trial samples.
          </p>
          <div>
            <RouterLink
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#C5A059] hover:bg-[#D4AF37] text-[#071912] font-semibold text-xs tracking-wider uppercase px-7 py-3.5 rounded-sm transition-colors"
            >
              <span>Consult Our R&D Team</span>
              <ArrowRight className="w-4 h-4" />
            </RouterLink>
          </div>
        </div>
      </section>
    </div>
  )
}
