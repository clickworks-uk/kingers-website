import { Users, Wrench, Package, CalendarDays, Star } from 'lucide-react'
import { features } from '../data/content'

const icons = {
  community: Users,
  support: Wrench,
  parts: Package,
  events: CalendarDays,
  benefits: Star,
}

export default function FeatureRow() {
  return (
    <section className="border-y border-steel/60 bg-navy">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <ul className="grid grid-cols-1 divide-y divide-steel/50 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
          {features.map((feature, i) => {
            const Icon = icons[feature.icon] ?? Star
            return (
              <li
                key={feature.title}
                className="reveal flex flex-col items-center px-4 py-10 text-center sm:py-12"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className="flex size-14 items-center justify-center rounded-full border border-azure/50 bg-azure/10 text-azure-bright">
                  <Icon className="size-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 font-sans text-[12px] font-medium uppercase tracking-[0.16em] text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-silver">
                  {feature.body}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
