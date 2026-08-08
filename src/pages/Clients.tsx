import Container from '../components/ui/Container'

const regions = [
  'India',
  'United States',
  'Canada',
  'Thailand',
  'Indonesia',
]

export default function Clients() {
  return (
    <Container>
      <div className="space-y-12 py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-600">Clients</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Supporting global partners with premium herbal solutions.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Lucky 4U collaborates with organizations across Asia, North America, and beyond—delivering reliable sourcing, research, and extract capabilities with strong regional insight.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((region) => (
            <div key={region} className="rounded-[2rem] border border-slate-200/80 bg-white p-10 text-center shadow-sm">
              <p className="text-xl font-semibold tracking-tight text-slate-950">{region}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[2rem] border border-slate-200/80 bg-slate-900 px-8 py-10 text-center shadow-sm lg:px-14">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Partner with a global herbal research and manufacturing ally.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">
            Our global reach is grounded in responsible sourcing, manufacturing oversight, and research support tailored to international markets.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-slate-950 px-8 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Contact Our Team
          </a>
        </div>
      </div>
    </Container>
  )
}
