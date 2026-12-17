import { Phone, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { InstagramMark } from './SocialIcons'
import { business } from '../data/content'

const YEAR = new Date().getFullYear()

const columns = [
  {
    title: 'Workshop',
    links: [
      { label: 'Repairs & Fault-Finding', href: '#services' },
      { label: 'Servicing & MOT', href: '#services' },
      { label: 'Sunroof Repair', href: '#services' },
      { label: 'Full Overhaul', href: '#services' },
    ],
  },
  {
    title: 'Parts',
    links: [
      { label: 'Engines & Electrics', href: '#parts' },
      { label: 'Interiors', href: '#parts' },
      { label: 'Body & Trim', href: '#parts' },
      { label: 'Wheels', href: '#parts' },
    ],
  },
  {
    title: 'Kingers',
    links: [
      { label: 'The Range', href: '#workshop' },
      { label: 'Cars for Sale', href: '#cars' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-carbon">
      <div className="mx-auto max-w-[1800px] px-6 py-16 sm:px-10 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-4 lg:gap-10">
          {/* Talk to us */}
          <div className="reveal lg:pr-10">
            <p className="font-display text-sm font-black uppercase tracking-[0.22em] text-white">
              Talk to Us
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-silver">
              Workshop bookings, parts enquiries and cars for sale — all on the
              phone.
            </p>

            <a
              href={business.phoneHref}
              className="display mt-7 inline-flex items-center gap-3 text-base text-white transition-colors duration-300 hover:text-crimson sm:text-lg"
            >
              <Phone className="size-4" strokeWidth={2} />
              {business.phoneDisplay}
            </a>

            <p className="mt-5 text-sm text-silver">
              {business.city} — by arrangement
            </p>
          </div>

          {columns.map((col, i) => (
            <nav
              key={col.title}
              aria-label={col.title}
              className="reveal"
              style={{ transitionDelay: `${(i + 1) * 70}ms` }}
            >
              <p className="label text-white/40">{col.title}</p>
              <ul className="mt-6 flex flex-col gap-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-silver transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-8 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <a href="#top" aria-label="Kingers W126 — home">
            <Logo className="h-7 opacity-90 transition-opacity duration-300 hover:opacity-100" />
          </a>

          <div className="flex items-center gap-6">
            <a
              href={business.instagramHref}
              target="_blank"
              rel="noreferrer noopener"
              className="label flex items-center gap-2.5 text-silver transition-colors duration-300 hover:text-crimson"
            >
              <InstagramMark className="size-4.5" />
              {business.instagram}
            </a>
            <a
              href={business.clubInstagramHref}
              target="_blank"
              rel="noreferrer noopener"
              className="label hidden items-center gap-1.5 text-silver transition-colors duration-300 hover:text-crimson sm:flex"
            >
              {business.clubInstagram}
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </a>
          </div>

          <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-white/35">
            © {YEAR} {business.name} — {business.city}
          </p>
        </div>
      </div>
    </footer>
  )
}
