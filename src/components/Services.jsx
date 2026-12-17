import { Gauge, Wind, Armchair, ArrowUpRight } from 'lucide-react'
import Figure from './Figure'
import { services, images } from '../data/content'

const icons = [Gauge, Wind, Armchair]

export default function Services() {
  return (
    <section id="bespoke" className="relative bg-carbon">
      {/* Section intro */}
      <div className="mx-auto max-w-[1800px] px-6 py-24 sm:px-10 sm:py-28 lg:py-32">
        <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">Engineering & Bespoke</p>
            <h2 className="display mt-5 text-[clamp(1.6rem,4.6vw,3.25rem)] text-balance">
              Built to Order,
              <span className="block text-silver">Not to Catalogue</span>
            </h2>
          </div>
          <p className="max-w-md text-pretty text-sm font-light leading-relaxed text-silver sm:text-base lg:col-span-5">
            Three disciplines under one roof — powertrain, composite and trim.
            Nothing is outsourced, and nothing leaves the workshop until it has
            been signed off on the ramp.
          </p>
        </div>
      </div>

      {/* Alternating 50/50 rows */}
      <div className="flex flex-col">
        {services.map((service, i) => {
          const Icon = icons[i % icons.length]
          const flipped = i % 2 === 1

          return (
            <article
              key={service.title}
              className="group grid border-t border-white/10 lg:grid-cols-2"
            >
              <Figure
                src={images.services[service.image]}
                alt={service.title}
                className={`aspect-16/11 w-full lg:aspect-auto lg:min-h-[32rem] ${
                  flipped ? 'lg:order-2' : ''
                }`}
                tone={service.image === 'interior' ? 'heavy' : 'default'}
                sizes="(min-width: 1024px) 50vw, 100vw"
                overlay="bg-gradient-to-t from-ink/70 via-ink/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-ink/10 lg:to-ink/60"
              />

              <div
                className={`reveal flex flex-col justify-center bg-carbon px-6 py-14 sm:px-10 sm:py-16 lg:px-16 xl:px-24 ${
                  flipped ? 'lg:order-1' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  <Icon className="size-5 text-crimson" strokeWidth={1.5} />
                  <span className="label text-silver">{service.index} / 03</span>
                </div>

                <h3 className="display mt-7 text-[clamp(1.3rem,3vw,2.1rem)] text-balance">
                  {service.title}
                </h3>

                <p className="mt-6 max-w-md text-pretty text-base font-light italic leading-relaxed text-white/80">
                  {service.lede}
                </p>

                <p className="mt-5 max-w-md text-pretty text-sm font-light leading-relaxed text-silver">
                  {service.body}
                </p>

                <ul className="mt-9 grid max-w-md grid-cols-1 gap-px bg-white/10 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="bg-carbon px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-silver transition-colors duration-300 hover:text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="label mt-10 inline-flex items-center gap-3 self-start border-b border-white/25 pb-2 text-white transition-colors duration-300 hover:border-crimson hover:text-crimson"
                >
                  Discuss This Service
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
