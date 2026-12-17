import Figure from './Figure'
import { heritage, images } from '../data/content'

export default function Heritage() {
  return (
    <section id="heritage" className="group relative bg-carbon">
      {/* Full-bleed banner */}
      <div className="relative">
        <Figure
          src={images.heritage}
          alt="Classic Mercedes-Benz S-Class detail in low light"
          className="h-[48vh] min-h-[22rem] w-full lg:h-[62vh]"
          overlay="bg-gradient-to-t from-carbon via-ink/50 to-ink/40"
          sizes="100vw"
        />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-[1800px] px-6 pb-12 sm:px-10 sm:pb-16">
            <p className="eyebrow reveal">Heritage</p>
            <h2 className="display reveal mt-5 max-w-3xl text-[clamp(1.6rem,4.6vw,3.25rem)] text-balance">
              Forty Years of the
              <span className="block text-silver">Same Obsession</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="mx-auto max-w-[1800px] px-6 py-20 sm:px-10 sm:py-24 lg:py-28">
        <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {heritage.map((entry, i) => (
            <div
              key={entry.year}
              className="reveal bg-carbon px-6 py-10 sm:px-8 sm:py-12"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span className="display block text-sm text-crimson">{entry.year}</span>
              <h3 className="display mt-6 text-sm text-white sm:text-base">
                {entry.title}
              </h3>
              <p className="mt-5 text-sm font-light leading-relaxed text-silver">
                {entry.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
