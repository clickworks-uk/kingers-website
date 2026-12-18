import { ArrowRight, Package } from 'lucide-react'
import { partsCategories, business } from '../data/content'

export default function Parts() {
  return (
    <section id="parts" className="bg-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 sm:py-24">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="reveal">
            <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-azure-bright">
              Parts
            </p>
            <h2 className="display mt-5 text-[clamp(1.6rem,3.4vw,2.5rem)] text-white">
              Thousands of Parts in Stock
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-sm leading-relaxed text-silver sm:text-base">
              We break every W126 model. Tell us the car and the part — if it is
              on the shelf it goes out in the post, UK-wide.
            </p>
          </div>

          <a href={business.phoneHref} className="btn-outline reveal shrink-0">
            Ask What We Have
            <ArrowRight className="size-3.5" strokeWidth={2} />
          </a>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partsCategories.map((cat, i) => (
            <li
              key={cat.name}
              className="reveal card-hover group/card flex flex-col p-6"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="flex items-start justify-between">
                <Package
                  className="size-6 text-silver transition-colors duration-300 group-hover/card:text-azure-bright"
                  strokeWidth={1.25}
                />
                <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-white/35">
                  {cat.meta}
                </span>
              </div>
              <h3 className="mt-8 font-sans text-sm font-medium text-white">
                {cat.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-silver">
                {cat.spec}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
