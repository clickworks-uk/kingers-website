import Figure from './Figure'
import { chassisTimeline, images, business } from '../data/content'

export default function Heritage() {
  return (
    <section id="about" className="group relative bg-carbon">
      {/* Full-bleed banner */}
      <div className="relative">
        <Figure
          src={images.chassis}
          alt="Mercedes-Benz W126 S-Class profile in low light"
          className="h-[48vh] min-h-[22rem] w-full lg:h-[62vh]"
          overlay="bg-gradient-to-t from-carbon via-ink/50 to-ink/40"
          sizes="100vw"
        />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-[1800px] px-6 pb-12 sm:px-10 sm:pb-16">
            <p className="eyebrow reveal">About</p>
            <h2 className="display reveal mt-5 max-w-3xl text-[clamp(1.6rem,4.6vw,3.25rem)] text-balance">
              One Model,
              <span className="block text-silver">Known Inside Out</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="mx-auto max-w-[1800px] px-6 pt-16 sm:px-10 sm:pt-20">
        <div className="reveal grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
              Kingers is a {business.city} workshop run by Manprit, and it deals
              in one car: the Mercedes-Benz W126. Repairs, servicing, interiors,
              colour-coding and full overhauls, alongside a yard of used parts
              from every model in the range.
            </p>
            <p className="mt-6 max-w-2xl text-pretty text-sm leading-relaxed text-silver sm:text-base">
              The workshop and parts operation opened in October 2025, on the
              back of years of W126 work documented car by car on Instagram.
              Customers travel for it and book weeks ahead — because the person
              working on the car has seen the fault before.
            </p>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <p className="label text-white/40">In Their Words</p>
            <blockquote className="display mt-6 text-[clamp(1.1rem,2.2vw,1.6rem)] text-white">
              “We only deal with W126.”
            </blockquote>
            <p className="mt-6 text-sm leading-relaxed text-silver">
              Follow the work at{' '}
              <a
                href={business.instagramHref}
                target="_blank"
                rel="noreferrer noopener"
                className="text-white underline decoration-crimson underline-offset-4 transition-colors duration-300 hover:text-crimson"
              >
                {business.instagram}
              </a>
              .
            </p>
          </div>
        </div>
      </div>

      {/* The chassis itself */}
      <div className="mx-auto max-w-[1800px] px-6 py-16 sm:px-10 sm:py-20 lg:py-24">
        <p className="eyebrow reveal mb-10">The Chassis — 1979 to 1991</p>
        <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {chassisTimeline.map((entry, i) => (
            <div
              key={entry.year}
              className="reveal bg-carbon px-6 py-10 sm:px-8 sm:py-12"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span className="display block text-sm text-crimson">{entry.year}</span>
              <h3 className="display mt-6 text-sm text-white sm:text-base">
                {entry.title}
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-silver">{entry.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
