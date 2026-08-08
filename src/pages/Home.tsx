import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  FlaskConical,
  Layers,
  Microscope,
  Factory,
  Globe2,
  CheckCircle2,
  Sparkles,
  ChevronRight
} from 'lucide-react'

// Capabilities dataset
const capabilitiesData = [
  {
    num: '01',
    title: 'Botanical Extraction',
    subtitle: 'High-yield, targeted phytochemical isolation',
    desc: 'Utilizing eco-friendly solvent extraction, liquid-liquid separation, and thermal concentration to isolate active botanical molecules with high precision and standardized phytochemical ratios.',
    highlights: ['Solvent & aqueous extraction', 'Phytochemical enrichment', 'Standardized active ratios']
  },
  {
    num: '02',
    title: 'High-Potency Extract Development',
    subtitle: 'Standardized active compounds for clinical formulations',
    desc: 'Optimizing bioactive yield and molecular integrity through gentle low-temperature concentration and crystallization, delivering extract fractions tailored for pharmaceutical and dietary supplement formulations.',
    highlights: ['Bioactive yield optimization', 'Controlled thermal processing', 'Standardized marker assays']
  },
  {
    num: '03',
    title: 'Custom Formulation R&D',
    subtitle: 'Bespoke ingredient matrices and synergetic blends',
    desc: 'Collaborating with global B2B clients to design customized botanical dry powders, liquid extracts, and water-soluble formulations optimized for bioavailability, stability, and sensory profiles.',
    highlights: ['Bioavailability enhancement', 'Synergistic botanical ratios', 'Custom solubility engineering']
  },
  {
    num: '04',
    title: 'Manufacturing & Industrial Scale',
    subtitle: 'Seamless transition from benchtop trial to multi-ton batch output',
    desc: 'Equipped with industrial-grade stainless steel reactors, pilot-scale facilities, and high-efficiency spray dryers capable of scalable commercial supply without compromising batch consistency.',
    highlights: ['Multi-ton reactor capacity', 'Commercial spray drying', 'Batch-to-batch homogeneity']
  },
  {
    num: '05',
    title: 'Quality & Scientific Validation',
    subtitle: 'Analytical testing and rigorous batch verification',
    desc: 'Employing advanced chromatography (HPLC, HPTLC) and spectrophotometry to verify botanical identity, chemical fingerprint, heavy metal limits, pesticide residue, and microbial safety.',
    highlights: ['HPLC chemical fingerprinting', 'Microbial & heavy metal screening', 'Comprehensive COA per batch']
  }
]

// Process value chain dataset
const processSteps = [
  { step: '01', name: 'Source', title: 'Traceable Botanicals', text: 'Rigorous selection of raw plant matrices from audited sustainable agricultural partners.' },
  { step: '02', name: 'Extract', title: 'Targeted Isolation', text: 'Advanced extraction protocols to yield high concentrations of bioactive compounds.' },
  { step: '03', name: 'Develop', title: 'R&D & Formulation', text: 'Customized blending, particle sizing, and spray-drying tailored to client specifications.' },
  { step: '04', name: 'Validate', title: 'Analytical Testing', text: 'HPLC chemical verification and stringent safety validation for global regulatory compliance.' },
  { step: '05', name: 'Manufacture', title: 'Industrial Batching', text: 'Commercial scale production under cleanroom protocols and strict environmental controls.' },
  { step: '06', name: 'Deliver', title: 'Global Logistics', text: 'Secure export packaging and temperature-controlled global supply chain execution.' }
]

// Why Choose Us Pillars
const whyUsPillars = [
  { title: 'Research-Driven R&D', text: 'Rooted in botanical science and chemical analytics to ensure every extract delivers consistent active marker levels.' },
  { title: 'Integrated Value Chain', text: 'End-to-end control from raw botanical selection through extraction, drying, testing, and final export shipment.' },
  { title: 'Purity & Traceability', text: 'Full batch documentation and chemical fingerprinting to guarantee safety, zero adulteration, and full chain of custody.' },
  { title: 'Scalable Commercial Output', text: 'Infrastructure designed for seamless scale-up from pilot lab trials to multi-ton international trade demands.' },
  { title: 'Customized Formulations', text: 'Tailored extract ratios, particle mesh sizes, and solubility characteristics designed for specific client products.' },
  { title: 'Global Supply Reliability', text: 'Professional export management ensuring compliance with international trade standards and logistics security.' }
]

export default function Home() {
  const [activeCapability, setActiveCapability] = useState(0)

  return (
    <div className="bg-[#FAF8F5] text-[#161E1A] overflow-hidden">
      
      {/* SECTION 1 — HERO */}
      <section className="relative bg-[#071912] text-white pt-12 pb-20 lg:pt-20 lg:pb-32 border-b border-[#162A20] overflow-hidden">
        {/* Subtle background luxury pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.04] pointer-events-none"></div>
        <div className="absolute top-1/3 -right-24 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0B2219] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-mono tracking-[0.2em] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>GLOBAL HERBAL INGREDIENTS & EXTRACTS</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-balance text-white tracking-tight">
                Research-Driven <span className="italic font-light text-[#C5A059]">Herbal Ingredients.</span><br />
                Built for Global Markets.
              </h1>

              <p className="text-base sm:text-lg text-[#A3B8A5] max-w-2xl leading-relaxed font-sans font-light">
                Lucky 4U Exims combines botanical extraction, research-driven formulation, rigorous quality systems, and scalable manufacturing to deliver premium herbal ingredients and nutraceutical solutions for global B2B markets.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  to="/capabilities"
                  className="inline-flex items-center justify-center gap-3 bg-[#C5A059] hover:bg-[#D4AF37] text-[#071912] font-semibold text-xs tracking-wider uppercase px-7 py-4 rounded-sm transition-all duration-200 shadow-lg shadow-[#C5A059]/10 group"
                >
                  <span>Explore Capabilities</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-3 bg-[#0B2219] hover:bg-[#123326] text-white border border-[#C5A059]/30 font-semibold text-xs tracking-wider uppercase px-7 py-4 rounded-sm transition-all duration-200 group"
                >
                  <span>Partner With Us</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>

              {/* Hero Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#162A20]">
                <div>
                  <div className="font-serif text-2xl lg:text-3xl text-white font-semibold">100+</div>
                  <div className="text-[11px] font-mono tracking-wider text-[#7E9382] uppercase mt-1">Plant Extracts</div>
                </div>
                <div>
                  <div className="font-serif text-2xl lg:text-3xl text-[#C5A059] font-semibold">HPLC</div>
                  <div className="text-[11px] font-mono tracking-wider text-[#7E9382] uppercase mt-1">Quality Standardized</div>
                </div>
                <div>
                  <div className="font-serif text-2xl lg:text-3xl text-white font-semibold">B2B</div>
                  <div className="text-[11px] font-mono tracking-wider text-[#7E9382] uppercase mt-1">Global Trade</div>
                </div>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-[#C5A059]/30 to-[#0B2219]/60 blur-lg opacity-70 group-hover:opacity-100 transition duration-1000"></div>
                <div className="relative rounded-sm overflow-hidden border border-[#C5A059]/40 bg-[#0B2219]">
                  <img
                    src="/images/hero_botanical_extraction.png"
                    alt="Lucky 4U Exims Botanical Extraction Facility"
                    className="w-full h-[420px] sm:h-[500px] object-cover img-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071912] via-transparent to-transparent opacity-80"></div>
                  
                  {/* Image Badge Overlay */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded bg-[#071912]/90 backdrop-blur-md border border-[#1A2E24] text-white">
                    <div className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase">
                      MANUFACTURING & EXTRACTION FACILITY
                    </div>
                    <div className="text-xs font-serif text-white/90 mt-1">
                      Industrial botanical reactors & analytical R&D infrastructure.
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2 — COMPANY POSITIONING */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Image */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative rounded-sm overflow-hidden border border-[#D5E0D8] shadow-2xl bg-white group">
                <img
                  src="/images/positioning_botanical_science.png"
                  alt="From Botanical Science to Global Supply"
                  className="w-full h-[450px] object-cover img-zoom"
                />
                <div className="p-6 bg-white border-t border-[#E6ECE7]">
                  <div className="text-xs font-mono tracking-widest text-[#C5A059] uppercase">
                    INTEGRATED BOTANICAL CAPABILITY
                  </div>
                  <p className="text-xs text-[#56655C] mt-1 font-sans">
                    Standardized herbal concentrates, high-purity phytochemical isolation, and contract manufacturing.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
                COMPANY POSITIONING
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#071912] font-normal leading-tight">
                From botanical science to <span className="italic text-[#0B2219]">global supply.</span>
              </h2>

              <p className="text-base text-[#56655C] leading-relaxed font-sans font-light">
                Lucky 4U Exims Pvt. Ltd. operates at the intersection of natural plant biology and analytical chemistry. We bridge the gap between agricultural raw botanicals and standardized industrial ingredients required by modern pharmaceutical, nutraceutical, and wellness brand formulations.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-5 rounded bg-[#F4F0EA] border border-[#E6ECE7] space-y-2">
                  <div className="w-8 h-8 rounded bg-[#071912] text-[#C5A059] flex items-center justify-center font-serif text-sm font-bold">
                    01
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#071912]">Botanical R&D</h3>
                  <p className="text-xs text-[#56655C] leading-relaxed">
                    Methodical extraction optimization to preserve biological potency and key phytochemical active markers.
                  </p>
                </div>

                <div className="p-5 rounded bg-[#F4F0EA] border border-[#E6ECE7] space-y-2">
                  <div className="w-8 h-8 rounded bg-[#071912] text-[#C5A059] flex items-center justify-center font-serif text-sm font-bold">
                    02
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#071912]">Scalable Extraction</h3>
                  <p className="text-xs text-[#56655C] leading-relaxed">
                    Industrial processing infrastructure ready for high-tonnage batch requests with absolute consistency.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#071912] hover:text-[#C5A059] transition-colors group"
                >
                  <span>Learn About Our Scientific Philosophy</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3 — CAPABILITIES */}
      <section className="py-20 lg:py-28 bg-[#0B2219] text-white border-y border-[#162A20]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="max-w-3xl space-y-4 mb-16">
            <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
              CORE CAPABILITIES
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight">
              Capabilities built across the <span className="italic text-[#C5A059]">entire value chain.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A3B8A5] leading-relaxed font-sans">
              From raw plant selection to analytical verification and commercial packing, our integrated technical workflow delivers reliable ingredient excellence.
            </p>
          </div>

          {/* Interactive Editorial Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Capability Selector */}
            <div className="lg:col-span-5 space-y-3">
              {capabilitiesData.map((item, index) => {
                const isSelected = activeCapability === index
                return (
                  <button
                    key={item.num}
                    onClick={() => setActiveCapability(index)}
                    className={`w-full text-left p-5 rounded transition-all duration-300 border flex items-center justify-between group ${
                      isSelected
                        ? 'bg-[#071912] border-[#C5A059] shadow-lg text-white'
                        : 'bg-[#071912]/40 border-[#1A2E24] hover:bg-[#071912]/80 text-[#8F9E8B]'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`font-mono text-sm font-bold ${isSelected ? 'text-[#C5A059]' : 'text-[#56655C]'}`}>
                        {item.num}
                      </span>
                      <span className={`font-serif text-lg font-medium ${isSelected ? 'text-white' : 'group-hover:text-white'}`}>
                        {item.title}
                      </span>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-[#C5A059] translate-x-1' : 'text-slate-600'}`} />
                  </button>
                )
              })}
            </div>

            {/* Capability Display Card */}
            <div className="lg:col-span-7 bg-[#071912] border border-[#1A2E24] p-8 lg:p-10 rounded relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-[#1A2E24] font-serif font-bold text-9xl select-none pointer-events-none opacity-40">
                {capabilitiesData[activeCapability].num}
              </div>

              <div className="relative z-10 space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-[#C5A059] uppercase tracking-widest">
                    CAPABILITY {capabilitiesData[activeCapability].num}
                  </div>
                  <h3 className="font-serif text-3xl text-white font-normal">
                    {capabilitiesData[activeCapability].title}
                  </h3>
                  <p className="text-xs text-[#C5A059] font-mono">
                    {capabilitiesData[activeCapability].subtitle}
                  </p>
                </div>

                <p className="text-sm text-[#A3B8A5] leading-relaxed font-sans font-light">
                  {capabilitiesData[activeCapability].desc}
                </p>

                <div className="space-y-3 pt-4 border-t border-[#1A2E24]">
                  <p className="text-xs font-mono text-[#7E9382] uppercase tracking-wider">Technical Highlights</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {capabilitiesData[activeCapability].highlights.map((hl, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs text-[#E2E9E3]">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <Link
                    to="/capabilities"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#C5A059] hover:text-white transition-colors"
                  >
                    <span>View Technical Specifications</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4 — SCIENCE / R&D */}
      <section className="py-20 lg:py-28 bg-[#071912] text-white border-b border-[#162A20]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
                SCIENTIFIC RIGOR & RESEARCH
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight">
                Where botanical knowledge meets <span className="italic text-[#C5A059]">modern science.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#A3B8A5] leading-relaxed font-sans font-light">
                Herbal extract potency relies on precise molecular preservation. Our analytical framework evaluates thermal stability, compound bioavailability, and standardized chemical marker concentration to ensure absolute efficacy for global markets.
              </p>

              {/* R&D Grid */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded bg-[#0B2219] border border-[#1A2E24] space-y-1.5">
                  <FlaskConical className="w-5 h-5 text-[#C5A059]" />
                  <h4 className="font-serif text-base font-medium text-white">Extraction Optimization</h4>
                  <p className="text-xs text-[#7E9382]">Maximizing marker yield while preventing thermal degradation.</p>
                </div>

                <div className="p-4 rounded bg-[#0B2219] border border-[#1A2E24] space-y-1.5">
                  <Microscope className="w-5 h-5 text-[#C5A059]" />
                  <h4 className="font-serif text-base font-medium text-white">Analytical Testing</h4>
                  <p className="text-xs text-[#7E9382]">HPLC & spectrophotometric verification for every lot.</p>
                </div>

                <div className="p-4 rounded bg-[#0B2219] border border-[#1A2E24] space-y-1.5">
                  <Layers className="w-5 h-5 text-[#C5A059]" />
                  <h4 className="font-serif text-base font-medium text-white">Bioavailability</h4>
                  <p className="text-xs text-[#7E9382]">Formulation development targeting cellular absorption rates.</p>
                </div>

                <div className="p-4 rounded bg-[#0B2219] border border-[#1A2E24] space-y-1.5">
                  <Factory className="w-5 h-5 text-[#C5A059]" />
                  <h4 className="font-serif text-base font-medium text-white">Stability Profiling</h4>
                  <p className="text-xs text-[#7E9382]">Accelerated shelf-life and moisture resistance testing.</p>
                </div>
              </div>
            </div>

            {/* Right R&D Image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-sm overflow-hidden border border-[#C5A059]/30 bg-[#0B2219] group shadow-2xl">
                <img
                  src="/images/science_rnd_lab.png"
                  alt="Lucky 4U Exims Analytical Research Laboratory"
                  className="w-full h-[480px] object-cover img-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071912] via-transparent to-transparent opacity-70"></div>
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded bg-[#071912]/90 backdrop-blur-md border border-[#1A2E24] text-white">
                  <div className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase">
                    ANALYTICAL CHEMISTRY & QUALITY CONTROL
                  </div>
                  <div className="text-xs font-serif text-white/90 mt-1">
                    High-performance liquid chromatography and chemical fingerprint verification.
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5 — FROM SOURCE TO SCALE */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5] border-b border-[#E6ECE7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
              THE VALUE CHAIN
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#071912] font-normal">
              An integrated path from <span className="italic text-[#0B2219]">source to scale.</span>
            </h2>
            <p className="text-sm text-[#56655C] leading-relaxed font-sans">
              Our 6-stage operational pipeline guarantees complete traceability, chemical integrity, and commercial delivery.
            </p>
          </div>

          {/* Timeline / Process Step Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((p) => (
              <div
                key={p.step}
                className="p-6 rounded bg-white border border-[#E6ECE7] hover:border-[#C5A059]/50 transition-all duration-300 shadow-sm hover:shadow-md space-y-4 group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-[#C5A059]">{p.step}</span>
                  <span className="text-[10px] font-mono tracking-widest text-[#56655C] uppercase bg-[#FAF8F5] px-2 py-1 rounded border border-[#E6ECE7]">
                    {p.name}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#071912] group-hover:text-[#0B2219] transition-colors">
                  {p.title}
                </h3>
                <p className="text-xs text-[#56655C] leading-relaxed font-sans font-light">
                  {p.text}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 6 — MANUFACTURING */}
      <section className="py-20 lg:py-28 bg-[#0B2219] text-white border-b border-[#162A20]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Image Left */}
            <div className="lg:col-span-6">
              <div className="relative rounded-sm overflow-hidden border border-[#C5A059]/30 bg-[#071912] group shadow-2xl">
                <img
                  src="/images/manufacturing_facility.png"
                  alt="Lucky 4U Exims Industrial Extraction Facility"
                  className="w-full h-[460px] object-cover img-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071912] via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded bg-[#071912]/90 backdrop-blur-md border border-[#1A2E24] text-white">
                  <div className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase">
                    HIGH-TONNAGE STAINLESS STEEL REACTORS
                  </div>
                  <div className="text-xs font-serif text-white/90 mt-1">
                    Cleanroom manufacturing line optimized for continuous commercial batch output.
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
                SCALABLE PRODUCTION
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight">
                Built to move from laboratory scale to <span className="italic text-[#C5A059]">global supply.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#A3B8A5] leading-relaxed font-sans font-light">
                Transitioning a botanical formula from benchtop validation to commercial-scale production requires specialized engineering. Our facility houses heavy-duty extractors, vacuum concentrators, and spray drying towers designed for batch homogeneity.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center text-xs font-bold mt-0.5 shrink-0">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Batch-to-Batch Homogeneity</h4>
                    <p className="text-xs text-[#A3B8A5]">Strict process controls ensure identical physical and chemical specs across every production run.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center text-xs font-bold mt-0.5 shrink-0">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Aqueous & Solvent Processing</h4>
                    <p className="text-xs text-[#A3B8A5]">Flexible technology supporting water, ethanol, and hydro-alcoholic botanical extraction methods.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center text-xs font-bold mt-0.5 shrink-0">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Full Traceability</h4>
                    <p className="text-xs text-[#A3B8A5]">Detailed batch records tracking raw herb farm origins to finished packaged drum containers.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/capabilities"
                  className="inline-flex items-center gap-2 bg-[#C5A059] hover:bg-[#D4AF37] text-[#071912] font-semibold text-xs tracking-wider uppercase px-6 py-3.5 rounded-sm transition-colors"
                >
                  <span>Review Facility Infrastructure</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 7 — QUALITY */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Text */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
                QUALITY ASSURANCE
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#071912] font-normal leading-tight">
                Quality is built into <span className="italic text-[#0B2219]">every stage.</span>
              </h2>

              <p className="text-sm text-[#56655C] leading-relaxed font-sans font-light">
                In international B2B ingredient trade, quality is defined by consistency, transparency, and scientific verification. Every shipment is backed by rigorous internal laboratory testing protocols.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded bg-white border border-[#E6ECE7] space-y-1">
                  <div className="text-xs font-bold text-[#071912] uppercase tracking-wider">Botanical Identity</div>
                  <p className="text-xs text-[#56655C]">Microscopic and chromatographic verification of plant species authenticity.</p>
                </div>

                <div className="p-4 rounded bg-white border border-[#E6ECE7] space-y-1">
                  <div className="text-xs font-bold text-[#071912] uppercase tracking-wider">Heavy Metal Screening</div>
                  <p className="text-xs text-[#56655C]">Inductively Coupled Plasma testing ensuring zero toxic metal contamination.</p>
                </div>

                <div className="p-4 rounded bg-white border border-[#E6ECE7] space-y-1">
                  <div className="text-xs font-bold text-[#071912] uppercase tracking-wider">Pesticide Residue Limits</div>
                  <p className="text-xs text-[#56655C]">Multi-residue screening adhering to stringent global food & pharma safety limits.</p>
                </div>

                <div className="p-4 rounded bg-white border border-[#E6ECE7] space-y-1">
                  <div className="text-xs font-bold text-[#071912] uppercase tracking-wider">Microbial Purity</div>
                  <p className="text-xs text-[#56655C]">Cleanroom microbial assays for pathogen-free ingredient status.</p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-sm overflow-hidden border border-[#D5E0D8] bg-white shadow-xl group">
                <img
                  src="/images/quality_assurance_testing.png"
                  alt="Lucky 4U Exims Quality Control Laboratory"
                  className="w-full h-[440px] object-cover img-zoom"
                />
                <div className="p-5 bg-white border-t border-[#E6ECE7]">
                  <div className="text-xs font-mono tracking-widest text-[#C5A059] uppercase">
                    INTERNAL QC TESTING
                  </div>
                  <p className="text-xs text-[#56655C] mt-1 font-sans">
                    Every batch undergoes multi-point analytical screening before release for export shipment.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 8 — GLOBAL REACH */}
      <section className="py-20 lg:py-28 bg-[#071912] text-white border-y border-[#162A20]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-sm overflow-hidden border border-[#C5A059]/30 bg-[#0B2219] group shadow-2xl">
                <img
                  src="/images/global_export_logistics.png"
                  alt="Global Botanical Export & Logistics"
                  className="w-full h-[450px] object-cover img-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071912] via-transparent to-transparent opacity-70"></div>
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded bg-[#071912]/90 backdrop-blur-md border border-[#1A2E24] text-white">
                  <div className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase">
                    INTERNATIONAL EXPORT CORRIDORS
                  </div>
                  <div className="text-xs font-serif text-white/90 mt-1">
                    Sealed, climate-controlled export packaging for pharmaceutical and dietary supplement ingredients.
                  </div>
                </div>
              </div>
            </div>

            {/* Right Text */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
                GLOBAL REACH & TRADE
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight">
                Connecting botanical expertise with <span className="italic text-[#C5A059]">global markets.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#A3B8A5] leading-relaxed font-sans font-light">
                As part of the Lucky 4U group, Lucky 4U Exims leverages established commercial networks to serve nutraceutical brand manufacturers, dietary supplement formulators, and pharmaceutical distributors worldwide.
              </p>

              <div className="space-y-3 pt-2">
                <div className="p-4 rounded bg-[#0B2219] border border-[#1A2E24] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Globe2 className="w-5 h-5 text-[#C5A059]" />
                    <span className="text-sm font-semibold text-white">Export Distribution Readiness</span>
                  </div>
                  <span className="text-xs font-mono text-[#C5A059]">Air & Sea Freight</span>
                </div>

                <div className="p-4 rounded bg-[#0B2219] border border-[#1A2E24] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
                    <span className="text-sm font-semibold text-white">Custom Packing Solutions</span>
                  </div>
                  <span className="text-xs font-mono text-[#C5A059]">HDPE Drums & Foil Bags</span>
                </div>

                <div className="p-4 rounded bg-[#0B2219] border border-[#1A2E24] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-[#C5A059]" />
                    <span className="text-sm font-semibold text-white">Regulatory Documentation</span>
                  </div>
                  <span className="text-xs font-mono text-[#C5A059]">Complete COA & MSDS</span>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/global-reach"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#C5A059] hover:text-white transition-colors"
                >
                  <span>Explore Export Network</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 9 — WHY LUCKY 4U EXIMS */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
              WHY LUCKY 4U EXIMS
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#071912] font-normal">
              Built on scientific credibility & <span className="italic text-[#0B2219]">operational scale.</span>
            </h2>
            <p className="text-sm text-[#56655C] leading-relaxed font-sans">
              Distinctive corporate differentiators that position Lucky 4U Exims as a trusted long-term B2B partner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyUsPillars.map((item, idx) => (
              <div
                key={idx}
                className="p-8 rounded bg-white border border-[#E6ECE7] hover:border-[#C5A059]/60 transition-all duration-300 shadow-sm space-y-3 group"
              >
                <div className="w-10 h-10 rounded bg-[#071912] text-[#C5A059] flex items-center justify-center font-serif text-base font-bold group-hover:bg-[#C5A059] group-hover:text-[#071912] transition-colors">
                  0{idx + 1}
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#071912]">{item.title}</h3>
                <p className="text-xs text-[#56655C] leading-relaxed font-sans font-light">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 10 — CTA */}
      <section className="py-20 lg:py-24 bg-[#071912] text-white border-t border-[#162A20] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.05] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2219] border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-mono tracking-widest uppercase">
            B2B PARTNERSHIPS & CONTRACT MANUFACTURING
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-tight">
            Let's build the next generation of <span className="italic text-[#C5A059]">botanical solutions.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#A3B8A5] max-w-2xl mx-auto leading-relaxed font-sans font-light">
            Talk to Lucky 4U Exims about your raw extract needs, standardized phytochemical requirements, custom R&D formulations, or contract manufacturing projects.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 bg-[#C5A059] hover:bg-[#D4AF37] text-[#071912] font-semibold text-xs tracking-wider uppercase px-8 py-4 rounded-sm transition-colors shadow-xl shadow-[#C5A059]/10"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/capabilities"
              className="inline-flex items-center justify-center gap-3 bg-[#0B2219] hover:bg-[#123326] text-white border border-[#1A2E24] font-semibold text-xs tracking-wider uppercase px-8 py-4 rounded-sm transition-colors"
            >
              <span>View Technical Capabilities</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
