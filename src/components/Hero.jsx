import { ArrowDown, Phone } from 'lucide-react'
import Figure from './Figure'
import { images, business, navLinks } from '../data/content'

const heroLinks = navLinks.filter((l) => l.href !== '#about')

export default function Hero() {
  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      <Figure
        src={images.hero}
        alt="Mercedes-Benz W126 S-Class in low light"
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

      <div className="relative mx-auto w-full max-w-[1800px] px-6 pb-16 pt-36 sm:px-10 sm:pb-20 lg:pb-28">
        <p className="eyebrow reveal is-visible">
          {business.city} — Mercedes-Benz W126 Specialists
        </p>

        <h1 className="display mt-7 max-w-5xl text-[clamp(2rem,7.4vw,5.75rem)] text-white">
          We Only Deal
          <span className="block text-white/95">With W126</span>
        </h1>

        <div className="mt-8 h-px w-24 bg-crimson sm:mt-10" />

        <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-silver sm:text-lg">
          Workshop, parts and full overhauls for the SE, SEL and SEC. Nothing
          else comes through the door.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:gap-4">
          <a href={business.phoneHref} className="btn-solid">
            <Phone className="size-3.5" strokeWidth={2} />
            {business.phoneDisplay}
          </a>
          <a href="#parts" className="btn-outline">
            Parts Enquiry
          </a>
        </div>
      </div>

      {/* Category row — primary navigation stays visible under the hero */}
      <div className="relative mt-10 w-full border-t border-white/10">
        <ul className="mx-auto grid max-w-[1800px] grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
          {heroLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group flex items-center justify-between bg-ink/70 px-5 py-5 backdrop-blur-sm transition-colors duration-500 hover:bg-crimson sm:px-8 sm:py-7"
              >
                <span className="label text-white">{link.label}</span>
                <ArrowDown
                  className="size-4 text-white/35 transition-all duration-300 group-hover:translate-y-1 group-hover:text-white"
                  strokeWidth={1.5}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
