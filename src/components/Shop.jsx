import { ArrowUpRight, Package } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { partsCategories, business } from '../data/content'

export default function Shop() {
  return (
    <section id="parts" className="relative bg-ink py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1800px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Parts"
            title="Thousands of Parts in Stock"
            lede="We break every W126 model. Tell us the car and the part — if it is on the shelf it goes out in the post, UK-wide."
          />
          <a
            href="#contact"
            className="reveal label group hidden items-center gap-3 text-silver transition-colors duration-300 hover:text-white lg:inline-flex"
          >
            Ask What We Have
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.75}
            />
          </a>
        </div>

        <div className="mt-14 grid gap-px bg-white/10 sm:mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {partsCategories.map((cat, i) => (
            <a
              key={cat.name}
              href={business.phoneHref}
              className="reveal group relative flex flex-col justify-between bg-ink p-7 transition-colors duration-500 hover:bg-carbon sm:p-9 lg:min-h-[19rem]"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between">
                <Package
                  className="size-5 text-silver transition-colors duration-300 group-hover:text-crimson"
                  strokeWidth={1.5}
                />
                <span className="label text-white/30">{cat.meta}</span>
              </div>

              <div className="mt-16 lg:mt-0">
                <h3 className="display text-base text-white sm:text-lg">{cat.name}</h3>
                <p className="mt-4 max-w-[22ch] text-sm font-light leading-relaxed text-silver">
                  {cat.spec}
                </p>
                <span className="label mt-7 flex items-center gap-2 text-white/50 transition-colors duration-300 group-hover:text-crimson">
                  Enquire
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    strokeWidth={1.75}
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
