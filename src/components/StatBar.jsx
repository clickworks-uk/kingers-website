import { stats } from '../data/content'

export default function StatBar() {
  return (
    <section className="border-y border-white/10 bg-ink">
      <div className="mx-auto max-w-[1800px] px-6 sm:px-10">
        <dl className="grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="reveal group bg-ink px-5 py-12 text-center transition-colors duration-500 hover:bg-carbon sm:px-8 sm:py-16"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="display block text-[clamp(1rem,2.6vw,2rem)] tracking-[0.03em] text-white transition-colors duration-500 group-hover:text-crimson">
                  {stat.value}
                </span>
                <span className="label mt-4 block text-[10px] text-silver sm:text-[11px]">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
