import { ArrowRight } from 'lucide-react'
import Figure from './Figure'
import { images, business } from '../data/content'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[86vh] flex-col items-center justify-center overflow-hidden pb-16 pt-28 sm:min-h-[92vh] sm:pt-32"
    >
      <Figure
        src={images.hero}
        alt="Mercedes-Benz W126 S-Class line-up at dusk"
        priority
        fill
        zoom={false}
        tone="flat"
        imgClassName="scale-105"
        overlay=""
      />

      {/* Night-sky grading */}
      <div className="absolute inset-0 bg-ink/65" />
      <div className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-ink via-ink/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink via-ink/80 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_40%,rgba(47,128,237,0.16)_0%,transparent_70%)]" />

      <div className="relative mx-auto flex w-full max-w-[1600px] flex-col items-center px-6 text-center sm:px-10">
        {/* Side kickers, as in the mock */}
        <div className="mb-10 hidden w-full items-start justify-between gap-8 lg:flex">
          <p className="max-w-[13rem] text-left font-sans text-[11px] uppercase leading-relaxed tracking-[0.28em] text-white/90 [text-shadow:0_1px_12px_rgba(5,11,22,0.9)]">
            Preserving the legacy of the Mercedes-Benz W126
          </p>
          <p className="max-w-[13rem] text-right font-sans text-[11px] uppercase leading-relaxed tracking-[0.28em] text-white/90 [text-shadow:0_1px_12px_rgba(5,11,22,0.9)]">
            Classic cars. Real people.{' '}
            <span className="text-azure-bright">Lasting passion.</span>
          </p>
        </div>

        <Logo />

        <p className="mt-8 max-w-xl text-pretty text-sm leading-relaxed text-silver sm:text-base lg:hidden">
          Preserving the legacy of the Mercedes-Benz W126 — classic cars, real
          people, lasting passion.
        </p>

        <a href="#about" className="btn-solid mt-10 px-8 shadow-[0_0_30px_-6px] shadow-azure/70">
          Explore Our Club
          <ArrowRight className="size-3.5" strokeWidth={2} />
        </a>
      </div>

      <span className="sr-only">
        {business.name} — {business.tagline}, {business.region}
      </span>
    </section>
  )
}

/** The hero lockup: crown wordmark with rules, as the mock sets it. */
function Logo() {
  return (
    <div className="flex flex-col items-center">
      <img
        src="/kingers-logo.png"
        alt={business.name}
        width={1400}
        height={225}
        className="h-14 w-auto sm:h-20 lg:h-24"
      />
      <div className="mt-6 flex w-full max-w-md items-center gap-4">
        <span className="h-px flex-1 bg-white/25" />
        <span className="font-sans text-[10px] uppercase tracking-[0.42em] text-white sm:text-[11px]">
          {business.tagline}
        </span>
        <span className="h-px flex-1 bg-white/25" />
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className="h-px w-8 bg-white/20" />
        <span className="font-sans text-[9px] uppercase tracking-[0.42em] text-silver sm:text-[10px]">
          {business.region}
        </span>
        <span className="h-px w-8 bg-white/20" />
      </div>
    </div>
  )
}
