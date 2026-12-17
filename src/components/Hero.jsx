import { ArrowDown } from 'lucide-react'
import Figure from './Figure'
import { images } from '../data/content'

export default function Hero() {
  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      {/* Full-bleed backdrop */}
      <Figure
        src={images.hero}
        alt="Blacked-out modified Mercedes-Benz W126 S-Class under low light"
        priority
        fill
        zoom={false}
        imgClassName="scale-105"
        overlay=""
      />
      {/* Grading: crush the top and bottom, keep a lit band through the middle */}
      <div className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-ink via-ink/75 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/25 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(130%_90%_at_50%_45%,transparent_0%,rgba(10,10,10,0.55)_100%)]" />

      {/* Content */}
      <div className="relative mx-auto w-full max-w-[1800px] px-6 pb-16 pt-36 sm:px-10 sm:pb-20 lg:pb-28">
        <p className="eyebrow reveal is-visible">Est. 2009 — Mercedes-Benz W126 Specialists</p>

        <h1 className="display mt-7 max-w-5xl text-[clamp(2.1rem,8.2vw,6.5rem)] text-white">
          Kingers
          <span className="block text-white/95">W126 Club</span>
        </h1>

        <div className="mt-8 h-px w-24 bg-crimson sm:mt-10" />

        <p className="mt-7 max-w-xl text-pretty text-base font-light leading-relaxed text-silver sm:text-lg">
          Bespoke Engineering for the Iconic S-Class Chassis.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:gap-4">
          <a href="#builds" className="btn-solid">
            Explore Builds
          </a>
          <a href="#contact" className="btn-outline">
            Start a Commission
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="relative mx-auto w-full max-w-[1800px] px-6 pb-8 sm:px-10">
        <div className="flex items-center justify-between border-t border-white/10 pt-6">
          <span className="label flex items-center gap-3 text-silver">
            <ArrowDown className="size-3.5 animate-bounce" strokeWidth={1.75} />
            Scroll
          </span>
          <span className="label hidden text-silver sm:block">
            Sindelfingen 1979 — 1991
          </span>
          <span className="label text-silver">Commissions Open</span>
        </div>
      </div>
    </section>
  )
}
