interface FeaturePanelProps {
  index: string
  title: string
  description: string
  cta?: string
}

export default function FeaturePanel({ index, title, description, cta }: FeaturePanelProps) {
  return (
    <article className="group rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-slate-300/80">
      <div className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-900">{index}</span>
        <span>{title}</span>
      </div>
      <p className="mt-5 text-base leading-7 text-slate-600">{description}</p>
      {cta ? (
        <p className="mt-6 inline-flex items-center text-sm font-semibold text-slate-900 transition group-hover:text-slate-950">
          {cta}
          <span aria-hidden="true" className="ml-2 text-slate-400 transition group-hover:text-slate-600">→</span>
        </p>
      ) : null}
    </article>
  )
}
