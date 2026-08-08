import Container from '../components/ui/Container'

const services = [
  {
    title: 'Scientific Validation of Herbal Remedies',
    description: 'Our approach combines botanical research and analytical testing to verify the safety, purity, and activity of herbal extracts.',
    image: '/assets/2.png',
  },
  {
    title: 'High-Potency Extract Development',
    description: 'We optimize extraction techniques to create concentrated, bioavailable extracts suitable for nutraceutical and pharmaceutical formulations.',
    image: '/assets/1.png',
  },
  {
    title: 'Custom Formulation Research',
    description: 'Tailored research programs design unique formulations with a focus on intellectual property, stability, and performance.',
    image: '/assets/4.png',
  },
  {
    title: 'Clinical Trials & Quality Assurance',
    description: 'Our quality systems support rigorous testing, documentation, and adherence to global safety expectations throughout development.',
    image: '/assets/3.png',
  },
]

export default function Services() {
  return (
    <Container>
      <div className="space-y-12 py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-600">Services</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Research-driven services for herbal and nutraceutical development.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Our comprehensive service portfolio supports every stage of product development, from scientific validation to scalable manufacturing and quality assurance.
          </p>
        </div>

        <div className="grid gap-8">
          {services.map((service, index) => (
            <div key={service.title} className="grid gap-8 rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-sm lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">Service {index + 1}</p>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{service.title}</h2>
                <p className="text-base leading-8 text-slate-600">{service.description}</p>
              </div>
              <div className="overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-slate-50">
                <img src={service.image} alt={service.title} className="h-full w-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  )
}
