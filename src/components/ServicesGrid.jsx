import { ArrowRight, Wrench, Cog, Package, RefreshCw, Sun, Handshake } from 'lucide-react'
import { services } from '../data/content'

const icons = {
  wrench: Wrench,
  engine: Cog,
  box: Package,
  restore: RefreshCw,
  sunroof: Sun,
  handshake: Handshake,
}

export default function ServicesGrid() {
  return (
    <section id="services" className="border-y border-steel/60 bg-navy">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-14">
        <div className="reveal lg:col-span-4">
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-azure-bright">
            Our Services
          </p>
          <h2 className="display mt-5 text-[clamp(1.6rem,3.4vw,2.5rem)] text-white">
            What We Offer
          </h2>
          <p className="mt-6 max-w-sm text-pretty text-sm leading-relaxed text-silver sm:text-base">
            From expert advice to specialist work, everything needed to keep a
            W126 on the road — and nothing for any other car.
          </p>
          <a href="#contact" className="btn-outline mt-8">
            Talk to the Workshop
            <ArrowRight className="size-3.5" strokeWidth={2} />
          </a>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.icon] ?? Wrench
            return (
              <li
                key={service.title}
                className="reveal card-hover group/card p-6"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <Icon
                  className="size-7 text-silver transition-colors duration-300 group-hover/card:text-azure-bright"
                  strokeWidth={1.25}
                />
                <h3 className="mt-6 font-sans text-sm font-medium text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-silver">
                  {service.body}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
