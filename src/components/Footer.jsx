import { Phone, Mail, MapPin } from 'lucide-react'
import { InstagramMark, YoutubeMark, FacebookMark } from './SocialIcons'
import { navLinks, business } from '../data/content'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-steel/60 bg-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-14 sm:px-10 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Lockup */}
          <div className="reveal flex flex-col items-center text-center lg:col-span-3 lg:items-start lg:text-left">
            <img
              src="/kingers-logo.png"
              alt={business.name}
              width={1400}
              height={225}
              className="h-10 w-auto"
            />
            <p className="mt-4 font-sans text-[10px] uppercase tracking-[0.32em] text-silver">
              {business.tagline}
            </p>
            <p className="mt-2 font-sans text-[9px] uppercase tracking-[0.32em] text-white/35">
              {business.region}
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer" className="reveal lg:col-span-5">
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 lg:justify-start">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-[13px] text-silver transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center justify-center gap-6 lg:justify-start">
              {[
                { Icon: FacebookMark, label: 'Facebook', href: business.clubInstagramHref },
                { Icon: InstagramMark, label: 'Instagram', href: business.instagramHref },
                { Icon: YoutubeMark, label: 'YouTube', href: business.clubInstagramHref },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="text-silver transition-colors duration-300 hover:text-azure-bright"
                >
                  <Icon className="size-4.5" />
                </a>
              ))}
            </div>
          </nav>

          {/* Contact */}
          <ul className="reveal flex flex-col items-center gap-3.5 lg:col-span-4 lg:items-end">
            <li>
              <a
                href={business.phoneHref}
                className="flex items-center gap-3 font-sans text-sm text-silver transition-colors duration-300 hover:text-white"
              >
                <Phone className="size-4 text-azure-bright" strokeWidth={1.5} />
                {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${business.email}`}
                className="flex items-center gap-3 font-sans text-sm text-silver transition-colors duration-300 hover:text-white"
              >
                <Mail className="size-4 text-azure-bright" strokeWidth={1.5} />
                {business.email}
              </a>
            </li>
            <li className="flex items-center gap-3 font-sans text-sm text-silver">
              <MapPin className="size-4 text-azure-bright" strokeWidth={1.5} />
              {business.region}, UK
            </li>
          </ul>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-steel/60 pt-7 sm:flex-row">
          <p className="font-sans text-[11px] text-white/35">
            © {YEAR} {business.name}. All rights reserved.
          </p>
          <p className="font-sans text-[11px] text-white/35">
            Classic Mercedes &nbsp;|&nbsp; Real People &nbsp;|&nbsp; Lasting Passion
          </p>
        </div>
      </div>
    </footer>
  )
}
