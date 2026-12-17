import Figure from './Figure'
import { images, business, navLinks } from '../data/content'

const heroLinks = navLinks.filter((l) => l.href !== '#about')

export default function Hero() {
  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] flex-col overflow-hidden"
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
      <div className="absolute inset-0 bg-ink/35" />
      <div className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-ink via-ink/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_48%,rgba(10,10,10,0.25)_0%,rgba(10,10,10,0.72)_100%)]" />

      {/* Centred billing */}
      <div className="relative flex flex-1 items-center justify-center px-6 pb-16 pt-36 sm:px-10">
        <div className="flex w-full max-w-4xl flex-col items-center text-center">
          <p className="eyebrow reveal is-visible">
            {business.city} — Mercedes-Benz W126 Specialists
          </p>

          <h1 className="display mt-7 text-[clamp(1.9rem,6.4vw,5rem)] text-white">
            We Only Deal With W126
          </h1>

          <div className="mt-8 h-px w-20 bg-crimson" />

          <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-silver sm:text-lg">
            Workshop, parts and full overhauls for the SE, SEL and SEC. Nothing
            else comes through the door.
          </p>

          <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <a href={business.phoneHref} className="btn-solid w-full px-10 sm:w-auto">
              {business.phoneDisplay}
            </a>
            <a href="#parts" className="btn-outline w-full px-10 sm:w-auto">
              Parts Enquiry
            </a>
          </div>
        </div>
      </div>

      {/* Category row, on white beneath the hero */}
      <div className="relative bg-white">
        <ul className="mx-auto grid max-w-[1800px] grid-cols-2 px-6 py-6 sm:px-10 lg:grid-cols-4 lg:py-7">
          {heroLinks.map((link) => (
            <li key={link.href} className="text-center">
              <a
                href={link.href}
                className="label block px-2 py-2.5 text-ink transition-colors duration-300 hover:text-crimson"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mx-auto max-w-[1800px] px-6 sm:px-10">
          <div className="h-px w-full bg-ink/10" />
        </div>
      </div>
    </section>
  )
}
