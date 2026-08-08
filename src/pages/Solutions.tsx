import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'

const solutionCategories = [
  {
    title: 'Standardized Botanical Extracts',
    desc: 'High-purity dry extract powders with guaranteed percentage assay markers verified by HPLC.',
    items: [
      { name: 'Ashwagandha Extract', specs: 'Withanolides 2.5% – 10% (HPLC)', form: 'Fine Brown Powder' },
      { name: 'Curcumin Extract (Turmeric)', specs: 'Curcuminoids 95% (HPLC)', form: 'Bright Yellow Powder' },
      { name: 'Boswellia Serrata Extract', specs: 'Boswellic Acids 65% – 85%', form: 'Off-White Powder' },
      { name: 'Bacopa Monnieri Extract', specs: 'Bacosides 20% – 50%', form: 'Light Brown Powder' },
      { name: 'Green Tea Extract', specs: 'EGCG 45% / Polyphenols 90%', form: 'Fine Tan Powder' },
      { name: 'Gymnema Sylvestre Extract', specs: 'Gymnemic Acids 25% – 75%', form: 'Greenish Powder' }
    ]
  },
  {
    title: 'Water-Soluble Herbal Concentrates',
    desc: 'Instantized, highly soluble botanical fractions engineered for functional beverages and liquid drops.',
    items: [
      { name: 'Instant Green Coffee Extract', specs: 'Chlorogenic Acids 50%', form: '100% Water Soluble' },
      { name: 'Instant Ginger Extract', specs: 'Gingerols 5% – 10%', form: 'Clear Dissolving' },
      { name: 'Instant Amla (Emblica) Extract', specs: 'Tannins 30% / Vit C', form: 'Water Dispersible' },
      { name: 'Instant Tulsi (Holy Basil)', specs: 'Ursolic Acid 2.5%', form: 'Clear Solution' }
    ]
  },
  {
    title: 'Phytochemical Active Compounds',
    desc: 'High-purity isolated botanical active markers for pharmaceutical & clinical nutraceutical formulations.',
    items: [
      { name: 'Purified Piperine', specs: '98% Min (HPLC)', form: 'Crystalline Powder' },
      { name: 'Purified Forskolin', specs: '10% – 95% (HPLC)', form: 'Off-White Powder' },
      { name: 'Purified Berberine HCl', specs: '97% Min (Titration)', form: 'Yellow Crystalline' }
    ]
  }
]

export default function Solutions() {
  return (
    <div className="bg-[#FAF8F5] text-[#161E1A]">
      {/* Header */}
      <section className="bg-[#071912] text-white py-16 lg:py-24 border-b border-[#162A20]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2219] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-mono tracking-widest uppercase">
              BOTANICAL SOLUTIONS & INGREDIENTS
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-tight">
              Standardized extracts & <span className="italic text-[#C5A059]">active ingredients.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#A3B8A5] font-light leading-relaxed font-sans">
              Supplying standardized botanical extract powders, water-soluble liquid concentrates, and high-purity isolated phytochemical active markers for global B2B clients.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Matrix */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-20">
          {solutionCategories.map((cat, idx) => (
            <div key={idx} className="space-y-8">
              <div className="border-b border-[#E6ECE7] pb-6 space-y-2">
                <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
                  CATEGORY 0{idx + 1}
                </div>
                <h2 className="font-serif text-3xl text-[#071912] font-normal">{cat.title}</h2>
                <p className="text-sm text-[#56655C] font-sans font-light">{cat.desc}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.items.map((item, i) => (
                  <div
                    key={i}
                    className="p-6 rounded bg-white border border-[#E6ECE7] hover:border-[#C5A059]/50 transition-all duration-200 space-y-3 shadow-sm hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A059] bg-[#FAF8F5] px-2 py-1 rounded border border-[#E6ECE7]">
                        {item.form}
                      </span>
                      <ShieldCheck className="w-4 h-4 text-[#7E9382]" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#071912]">{item.name}</h3>
                    <div className="text-xs text-[#56655C] font-mono">
                      <span className="text-[#071912] font-semibold">Standardization:</span> {item.specs}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Specification Banner */}
      <section className="py-16 bg-[#071912] text-white border-t border-[#162A20]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <h3 className="font-serif text-3xl text-white font-normal">
              Require a custom assay percentage or organic farm origin?
            </h3>
            <p className="text-sm text-[#A3B8A5]">
              We customize extraction parameters, active ratios, mesh size, and solvent profiles to match your precise regulatory dossier.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#C5A059] hover:bg-[#D4AF37] text-[#071912] font-semibold text-xs tracking-wider uppercase px-7 py-4 rounded-sm transition-colors shrink-0"
          >
            <span>Request Custom Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
