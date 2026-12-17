import { ArrowUpRight } from 'lucide-react'
import Figure from './Figure'
import SectionHeading from './SectionHeading'
import { builds, images } from '../data/content'

export default function Lineup() {
  return (
    <section id="builds" className="relative bg-ink py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1800px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="The Lineup"
            title="Signature Builds"
            lede="Three chassis, three philosophies. Each commission is numbered, documented and delivered with its full engineering file."
          />
          <a
            href="#contact"
            className="reveal label group hidden items-center gap-3 text-silver transition-colors duration-300 hover:text-white lg:inline-flex"
          >
            All Commissions
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.75}
            />
          </a>
        </div>

        <div className="mt-14 grid gap-px bg-white/10 sm:mt-16 lg:mt-20 lg:grid-cols-3">
          {builds.map((build, i) => (
            <article
              key={build.name}
              className="reveal group relative bg-ink"
              style={{ transitionDelay: `${i * 110}ms` }}
            >
              <a href="#contact" className="block focus:outline-none">
                <div className="relative">
                  <Figure
                    src={images.builds[build.image]}
                    alt={`${build.name} — modified Mercedes-Benz ${build.chassis}`}
                    className="aspect-4/5 w-full"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    overlay="bg-gradient-to-t from-ink via-ink/35 to-transparent transition-opacity duration-700 group-hover:opacity-80"
                  />
                  <span className="pointer-events-none absolute left-6 top-6 font-display text-[11px] font-bold tracking-[0.3em] text-white/50">
                    {build.code}
                  </span>
                </div>

                {/* Caption: in flow on small screens, over the image from lg up */}
                <div className="p-6 sm:p-8 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0">
                  <p className="label text-crimson">{build.chassis}</p>
                  <h3 className="display mt-3 text-lg text-white sm:text-xl">
                    {build.name}
                  </h3>
                  <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.16em] text-silver">
                    {build.spec}
                  </p>

                  {/* Revealed on hover from lg up, always shown below it */}
                  <div className="grid grid-rows-[1fr] transition-all duration-700 ease-out lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-within:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-white/70">
                        {build.note}
                      </p>
                      <span className="btn-outline mt-6 px-6 py-3.5 lg:pointer-events-auto">
                        View Specs
                        <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
