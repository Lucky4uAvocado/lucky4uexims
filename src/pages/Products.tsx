import { Link } from 'react-router-dom'
import Container from '../components/ui/Container'

const categories = [
  {
    title: 'Herbal Extracts',
    details: 'Premium botanical concentrates focused on purity, consistency, and industrial compatibility.',
  },
  {
    title: 'High-Potency Extract Development',
    details: 'Extracts developed to improve solubility, bioavailability, and measured performance.',
  },
  {
    title: 'Custom Formulations',
    details: 'Solution categories tailored for nutraceutical and wellness brands requiring exclusive blends.',
  },
  {
    title: 'Nutraceutical Solutions',
    details: 'Research-backed offerings designed to complement modern health applications and product pipelines.',
  },
]

export default function Products() {
  return (
    <Container>
      <div className="space-y-12 py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-600">Products</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Solution categories for botanical extracts and nutraceutical innovation.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Our product focus is built around effective herbal extract development, custom formulations, and nutraceutical capabilities rather than specific SKU inventories.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {categories.map((item) => (
            <div key={item.title} className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold tracking-tight text-slate-950">{item.title}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">{item.details}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[2rem] border border-slate-200/80 bg-slate-900 px-8 py-10 text-center shadow-sm lg:px-14">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Discuss Your Requirements</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">
            Connect with our team to review how your project can benefit from our herbal extraction and nutraceutical research services.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex rounded-full bg-slate-950 px-8 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </Container>
  )
}
