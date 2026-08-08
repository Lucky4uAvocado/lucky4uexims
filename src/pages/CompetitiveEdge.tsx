import Container from '../components/ui/Container'

const advantages = [
  'R&D-Driven Innovation',
  'Custom Herbal Formulations',
  'Scalable Manufacturing',
  'Global Reach',
  'Scientific Validation',
  'Quality & Purity',
  'End-to-End Support',
  'Confidential & Secure IP',
  'Future-Ready Innovation',
  'Scalable & Sustainable Solutions',
]

export default function CompetitiveEdge() {
  return (
    <Container>
      <div className="space-y-12 py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-600">Competitive Edge</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Why Lucky 4U is the preferred partner for premium herbal science.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Our edge lies in combining scientific rigor with manufacturing strength, helping brands bring dependable, research-backed botanical solutions to market.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item) => (
            <div key={item} className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm">
              <p className="text-base font-semibold text-slate-950">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </Container>
  )
}
