import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import Logo from './Logo'
import { InstagramMark, YoutubeMark, FacebookMark } from './SocialIcons'

const YEAR = new Date().getFullYear()

const columns = [
  {
    title: 'Builds',
    links: ['K-560 SEC Widebody', 'K-500 SEL Restomod', 'K-420 Track Edition', 'Past Commissions'],
  },
  {
    title: 'Services',
    links: ['Powertrain & Performance', 'Exterior & Aero', 'Interior Atelier', 'Restoration'],
  },
  {
    title: 'Club',
    links: ['Heritage', 'The Workshop', 'Shipping & Logistics', 'Contact'],
  },
]

const socials = [
  { icon: InstagramMark, label: 'Instagram' },
  { icon: YoutubeMark, label: 'YouTube' },
  { icon: FacebookMark, label: 'Facebook' },
]

export default function Footer() {
  const [joined, setJoined] = useState(false)

  return (
    <footer className="border-t border-white/10 bg-carbon">
      <div className="mx-auto max-w-[1800px] px-6 py-16 sm:px-10 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-4 lg:gap-10">
          {/* Newsletter */}
          <div className="reveal lg:pr-10">
            <p className="font-display text-sm font-bold uppercase tracking-[0.22em] text-white">
              Join the Club
            </p>
            <p className="mt-5 max-w-xs text-sm font-light leading-relaxed text-silver">
              Build releases, workshop dispatches and parts drops. No noise.
            </p>

            {joined ? (
              <p className="mt-7 flex items-center gap-3 text-sm font-light text-white">
                <Check className="size-4 text-crimson" strokeWidth={2} />
                You&apos;re on the list.
              </p>
            ) : (
              <form
                className="mt-7 flex max-w-xs"
                onSubmit={(e) => {
                  e.preventDefault()
                  setJoined(true)
                }}
              >
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Email address"
                  aria-label="Email address"
                  className="min-w-0 flex-1 border border-white/15 border-r-0 bg-ink px-4 py-3.5 text-sm font-light text-white placeholder:text-white/25 transition-colors duration-300 focus:border-crimson focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex size-[3.1rem] shrink-0 items-center justify-center border border-white/15 bg-white text-ink transition-colors duration-300 hover:border-crimson hover:bg-crimson hover:text-white"
                >
                  <ArrowRight className="size-4" strokeWidth={2} />
                </button>
              </form>
            )}
          </div>

          {/* Link columns */}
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
                  <li key={link}>
                    <a
                      href="#top"
                      className="text-sm font-light text-silver transition-colors duration-300 hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Base bar */}
        <div className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-8 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <a href="#top" aria-label="Kingers W126 Club — home">
            <Logo className="h-7 opacity-90 transition-opacity duration-300 hover:opacity-100" />
          </a>

          <div className="flex items-center gap-5">
            {socials.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#top"
                aria-label={label}
                className="text-silver transition-colors duration-300 hover:text-crimson"
              >
                <Icon className="size-4.5" strokeWidth={1.5} />
              </a>
            ))}
          </div>

          <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-white/35">
            © {YEAR} Kingers W126 Club — All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
